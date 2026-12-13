/**
 * IPC Security Validation Module
 *
 * Provides security validation for IPC channels as a compensating control
 * for disabled contextIsolation and sandbox features.
 */

const path = require('node:path');
const { fileURLToPath } = require('node:url');
const { isTrustedUrl } = require('./permissions');

// Allowlist of legitimate IPC channels used by Outlook for Linux
const allowedChannels = new Set([
  // Core application channels
  'config-file-changed',
  'config-changed',
  'get-config',

  // Zoom and display controls
  'get-zoom-level',
  'save-zoom-level',
  // Notifications and user interaction
  'play-notification-sound',
  'show-notification',
  // main -> renderer only (webContents.send to the renderer that created the
  // notification). Not gated by this validator, which wraps ipcMain
  // handle/on/once only; listed so the allowlist stays authoritative. No
  // ipcMain handler exists for either, so these entries grant a renderer nothing.
  'notification-closed',
  'notification-clicked',
  'notification-show-toast',
  'notification-toast-click',
  // Handled per toast on its own webContents.ipc, not ipcMain.
  'notification-toast-ready',
  // Multi-account: a user click on a `web`-method toast, reported by the
  // raising renderer so main can bring that profile forward (sender-resolved).
  'notification-web-clicked',
  'set-badge-count',
  'tray-update',

  // Authentication and forms
  'submitForm',

  // Renderer-side error forwarding (registered in app/browser/preload.js)
  'unhandled-rejection',
  'window-error',

  // Multi-account profile switcher (ADR-020 Phase 1).
  // Handlers are registered only when `multiAccount.enabled === true`;
  // listing them here keeps the allowlist authoritative for the channels
  // the feature uses end-to-end.
  'profile-list',
  'profile-get-active',
  'profile-switch',
  'profile-add',
  'profile-update',
  'profile-remove',

  // Add-profile dialog (Phase 1c.2). Submit forwards the form record to
  // `ProfilesManager.add()`, cancel destroys the dialog.
  'add-profile-submit',
  'add-profile-cancel',

  // WebAuthn / FIDO2 security key support
  'webauthn:create',
  'webauthn:get',
  'webauthn:pin-submit',
  'webauthn:pin-cancel',
  'webauthn:touch-cancel',

  // Shared secure-prompt dialog (smartcard / PKCS#11 client-certificate PIN)
  'secure-prompt:submit',
  'secure-prompt:cancel',

  // Manage-profiles dialog (Phase 1c.2). Inline rename forwards to
  // `ProfilesManager.update()`; remove triggers a native confirmation
  // before calling `ProfilesManager.remove()`. Close dismisses the
  // dialog. State pushes flow main → renderer over `manage-profile-state`
  // (no allowlist needed for that direction).
  'manage-profile-rename',
  // Pin/unpin toggle (Phase 1c.2 shortcuts). Forwards to
  // `ProfilesManager.update(id, { pinned })`; main enforces the max-5 cap
  // (the Ctrl+Alt+1…5 shortcut slots) and rejects past it.
  'manage-profile-pin',
  // Per-profile notification/sound toggles (Phase 2). Forwards to
  // `ProfilesManager.update(id, { disableNotifications, muted })`.
  'manage-profile-notifications',
  'manage-profile-remove',
  'manage-profile-close',

  // Bottom-left switcher pill (Phase 1c.2). The pill reuses the
  // `profile-list` / `profile-get-active` / `profile-switch` channels above
  // for its data; these are the pill-specific additions. open-add/open-manage
  // open the existing dialogs (handled in `Menus`); set-expanded grows the view
  // to full-window while the dropdown is open (handled in `ProfileViewManager`).
  // State flows main → renderer over `profile-switcher-state` (send direction,
  // not gated; listed for an authoritative allowlist per AGENTS.md). All are
  // registered only when `multiAccount.enabled === true`.
  'profile-switcher-open-add',
  'profile-switcher-open-manage',
  'profile-switcher-set-expanded',
  'profile-switcher-state',
  // main → renderer: per-profile unread counts for the pill's dot and row
  // badges (ADR-020 Phase 2). Own channel so badge ticks never re-read the
  // settings store the full state push needs.
  'profile-switcher-unread',

  // Per-profile notification flags (ADR-020 Phase 2). An app renderer pulls
  // its own profile's { disableNotifications, muted } (resolved from the
  // sender); main pushes `profile-notification-flags` (send direction,
  // listed for completeness) when that profile is updated.
  'profile-get-notification-flags',
  'profile-notification-flags',

  // Aggregate tray badge (ADR-020 Phase 2). The renderer's reply to main's
  // render-aggregate-badge request: the summed unread count composited onto
  // the tray icon by trayIconRenderer's canvas path. Matched by requestId
  // and sender identity in main; registered only when multi-account is on.
  'aggregate-badge-rendered',
  // main → renderer only (webContents.send); not gated by this validator,
  // listed so the allowlist stays authoritative per AGENTS.md.
  'render-aggregate-badge'
]);

const DANGEROUS_PROPS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_SANITIZE_DEPTH = 10;

/**
 * Recursively sanitizes an object to remove prototype pollution vectors.
 * @param {any} obj - The object to sanitize
 * @param {number} depth - Current recursion depth (prevents stack overflow on circular refs)
 */
function sanitizePayload(obj, depth = 0) {
  if (!obj || typeof obj !== 'object' || depth > MAX_SANITIZE_DEPTH) {
    return;
  }

  for (const prop of DANGEROUS_PROPS) {
    if (Object.hasOwn(obj, prop)) {
      delete obj[prop];
    }
  }

  for (const key of Object.keys(obj)) {
    if (obj[key] && typeof obj[key] === 'object') {
      sanitizePayload(obj[key], depth + 1);
    }
  }
}

/**
 * Validates an IPC channel request
 * @param {string} channel - The IPC channel name
 * @param {any} payload - The payload being sent
 * @returns {boolean} - True if request is valid, false if blocked
 */
function validateIpcChannel(channel, payload = null) {
  // Check channel allowlist
  if (!allowedChannels.has(channel)) {
    console.warn(`[IPC Security] Blocked unauthorized channel: ${channel}`);
    return false;
  }

  // Recursive payload sanitization to prevent prototype pollution
  sanitizePayload(payload);

  return true;
}

// Every allowlisted channel falls in exactly one of three classes, decided from
// the frame that sent the message (isSenderAllowed):
//   1. appPageOnlyChannels: only the app's own local pages.
//   2. anySenderChannels: any page, an explicit short list.
//   3. everything else: the app's local pages and trusted web pages (Outlook,
//      the Microsoft sign-in hosts, the configured URL and the profile URLs).
// The preload runs on every page the Outlook window shows, including federated
// sign-in pages whose hosts cannot be known in advance, so a channel that
// should not answer such a page must stay out of class 2 (ADR-035).

// Class 1. Channels only local app pages may use, never a web page in the
// Outlook window. The profile switcher and the profile dialogs
// (app/profileSwitcher, app/profileDialogs): adding a profile would let a page
// persist a URL that loads with the preload on every start and is trusted for
// device permissions (GHSA-58j7-22f8-6xqp). The last group is sent only by the
// app's own dialogs, prompts and toasts (security-key PIN and touch prompts,
// the secure prompt, the HTTP login form, the notification toasts and the
// profile switcher pill); neither an Outlook page nor the preload sends any of
// them.
const appPageOnlyChannels = new Set([
  'profile-list',
  'profile-get-active',
  'profile-switch',
  'profile-add',
  'profile-update',
  'profile-remove',
  'add-profile-submit',
  'add-profile-cancel',
  'manage-profile-rename',
  'manage-profile-pin',
  'manage-profile-notifications',
  'manage-profile-remove',
  'manage-profile-close',
  'webauthn:pin-submit',
  'webauthn:pin-cancel',
  'webauthn:touch-cancel',
  'secure-prompt:submit',
  'secure-prompt:cancel',
  'submitForm',
  'notification-toast-click',
  'profile-switcher-open-add',
  'profile-switcher-open-manage',
  'profile-switcher-set-expanded',
]);

// Class 2. Channels any page may use. A test pins this exact list, so adding to
// it is a deliberate act.
const anySenderChannels = new Set([
  // The preload cannot initialise without it on any page, including a federated
  // sign-in page that needs the WebAuthn override. Credential-free by
  // construction (toRendererConfig), though it answers any page.
  'get-config',
  // Read-only number. Keeps the user's zoom on sign-in pages, which is an
  // accessibility matter.
  'get-zoom-level',
  // app/webauthn/index.js enforces its own origin allowlist, which includes
  // user-configured identity provider origins that the general rule does not know.
  'webauthn:create',
  'webauthn:get',
]);

const APP_ROOT = path.join(__dirname, '..');

// Class 3 without any configured origin: Outlook, the Microsoft sign-in hosts and
// the app's own local pages. The default when installIpcSecurity is given no
// predicate.
const NO_CONFIGURED_ORIGINS = new Set();
const isStaticallyTrustedPage = (url) => isTrustedUrl(url, NO_CONFIGURED_ORIGINS);

function isAppPageUrl(url) {
  if (!url.startsWith('file:')) return false;
  try {
    return fileURLToPath(url).startsWith(APP_ROOT + path.sep);
  } catch {
    return false;
  }
}

/**
 * Check that the frame sending an IPC message may use the channel (see the
 * three classes above).
 *
 * @param {string} channel
 * @param {{ senderFrame?: { url?: string } | null } | undefined} event
 * @param {(url: string) => boolean} [isTrustedPage] - the class 3 rule; the
 *   default is the static one, so a caller that passes nothing is never more
 *   permissive
 * @returns {boolean}
 */
function isSenderAllowed(channel, event, isTrustedPage = isStaticallyTrustedPage) {
  // A call with no event at all is an in-process `ipcMain.emit` (the config
  // watcher emits `config-file-changed` that way). A renderer message always
  // carries an event, so a page cannot forge this.
  if (event === undefined) return true;
  if (anySenderChannels.has(channel)) return true;
  // senderFrame is a getter that throws once the frame is disposed, so it is
  // read inside the try: a gone frame is simply refused.
  try {
    const url = event?.senderFrame?.url;
    if (typeof url !== 'string') return false;
    if (appPageOnlyChannels.has(channel)) return isAppPageUrl(url);
    return isTrustedPage(url) === true;
  } catch {
    return false;
  }
}

module.exports = {
  validateIpcChannel,
  isSenderAllowed,
  allowedChannels,
  appPageOnlyChannels,
  anySenderChannels,
};
