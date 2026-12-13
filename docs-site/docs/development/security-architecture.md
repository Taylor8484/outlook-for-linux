# Security Architecture & Considerations

This document outlines the security architecture, design decisions, and compensating controls implemented in Outlook for Linux, particularly around the preload/DOM access requirements and the resulting security trade-offs. The reasoning behind the renderer-side controls is recorded in [ADR-035](adr/035-renderer-trust-boundary.md).

## Security Context

### The DOM Access Requirement

Outlook for Linux runs browser tools inside the Outlook web app's page to integrate it with the desktop:

- **Unread Count and Tray Badge**: Read the page title / DOM to derive the unread count shown on the tray icon
- **Notifications**: Bridge web notifications to native notifications or the custom toast
- **Authentication Enhancements**: WebAuthn/FIDO2 interception and opt-in SSO pre-fill on Microsoft sign-in pages
- **Keyboard Shortcuts and Zoom**: In-page shortcut handling and zoom control

### Security vs. Functionality Trade-off

The application faces a fundamental security vs. functionality trade-off:

**Option A: Maximum Security**
- Enable Electron `contextIsolation` and `sandbox` on the main window
- ❌ Breaks the in-page browser tools that the integrations depend on

**Option B: Balanced Security** (Current Approach)
- Disable `contextIsolation` and `sandbox` for the main window only
- ✅ Keep in-page integrations working
- ✅ Implement compensating controls
- ✅ Keep every app-owned secondary window fully hardened
- ✅ Recommend system-level sandboxing

## Current Security Implementation

### Electron Security Configuration

```javascript
// app/mainAppWindow/browserWindowManager.js
webPreferences: {
  contextIsolation: false,  // Required for in-page browser tools
  nodeIntegration: false,   // Secure: preload scripts don't need this
  sandbox: false,           // Required for system API access
}
```

**Key Security Decision**: `nodeIntegration` remains `false`, so page script has no `require`. The preload itself is not sandboxed and shares the page's JavaScript world, which is why the controls below exist; they compensate for a missing boundary rather than restore it ([ADR-035](adr/035-renderer-trust-boundary.md)). Profile views use the same settings.

### Compensating Security Controls

#### 1. IPC Channel Validation

**Implementation**: `app/security/ipcValidator.js` and `app/security/ipcSecurity.js`

**Features**:
- **Channel Allowlisting**: Only legitimate IPC channels are permitted
- **Payload Sanitization**: Removes the `__proto__`, `constructor` and `prototype` properties from the first argument of each message, recursing up to 10 levels deep; anything nested deeper, and any further arguments, are passed through as sent, so handlers still validate what they use
- **Request Validation**: Every `ipcMain.handle`, `on` and `once` registration is wrapped, so the allowlist and sender checks run before the handler
- **Sender Check on Every Channel**: `isSenderAllowed` reads the frame that sent each message (`event.senderFrame`, never `event.sender.getURL()`, which can already name the next page) and puts every allowlisted channel in one of three classes. `appPageOnlyChannels` (the profile channels and the app's own dialogs, prompts and toasts) answer only a frame showing a file inside the app directory, so page script cannot switch profiles or answer a PIN prompt on its own. `anySenderChannels` is a short list pinned by a test, each entry with its reason in the code: `get-config`, `get-zoom-level`, `webauthn:create` and `webauthn:get`. Every other channel answers the app's own pages and trusted web pages, meaning Outlook, the Microsoft sign-in hosts, the configured URL and the `https` profile URLs (the predicate the permission handlers use, shared through `app/security/trustedPages.js`). A page on any other site, such as a federated sign-in page the window has been navigated to, is refused. A call with no event at all is an in-process `ipcMain.emit` and stays allowed
- **Quiet Refusals**: sign-in pages still run the preload's tools, so refusals are routine; the first one per channel is logged at `warn` with the channel and the sender's scheme only, and the rest are counted without logging
- **No Raw `ipcRenderer` in the Page**: With `contextIsolation: false`, anything `electronAPI` returns is usable by page script, so its listener helpers return nothing and strip Electron's IPC event (whose `sender` is the raw `ipcRenderer`) before calling back
- **Listener Errors Contained**: an exception or rejected promise from an `ipcMain.on` or `once` listener is logged and dropped by the wrapper in `app/security/ipcSecurity.js`, so a message with an unexpected shape cannot reach the process-wide error handlers that exit the app

```javascript
function validateIpcChannel(channel, payload = null) {
  if (!allowedChannels.has(channel)) {
    console.warn(`[IPC Security] Blocked unauthorized channel: ${channel}`);
    return false;
  }
  sanitizePayload(payload); // Recursive sanitization
  return true;
}
```

#### 2. Origin Allowlists for Sensitive Features

Features that act on credentials only run against known sign-in origins:

- **WebAuthn / FIDO2** (`app/webauthn/`): requests are validated against the Microsoft login allowlist (`login.microsoftonline.com`, `login.microsoft.com`, `login.live.com`), extendable via `auth.webauthn.extraOrigins`
- **SSO password pre-fill** (`app/ssoPasswordPrefill/`): only runs on Microsoft/federated login hosts, extendable via `auth.webLogin.extraHosts`

**Protection**: Prevents an arbitrary page loaded in the window from triggering credential flows.

#### 3. Hardened Secondary Windows

App-owned windows that do not need access to the Outlook page run with full isolation (`contextIsolation: true`, `sandbox: true` where supported, `nodeIntegration: false`):

- Secure prompts for PINs and passwords (`app/_shared/securePrompt.js`, WebAuthn PIN dialog)
- Profile dialogs (`app/_shared/createDialogWindow.js`)
- Custom notification toasts (`app/notificationSystem/`)

Secrets such as smartcard or security-key PINs are collected in these windows and never enter the Outlook renderer ([ADR-021](adr/021-webauthn-fido2-linux.md), [ADR-024](adr/024-smartcard-pkcs11-pin-dialog.md)).

#### 4. Process Error Handlers

**Implementation**: `app/index.js` (top-level)

**Features**:
- **`uncaughtException` handler**: Logs error details and exits with code 1 (process state unknown after uncaught exception)
- **`unhandledRejection` handler**: Logs rejection details; network errors are ignored, anything else exits with code 1, so every promise-returning Electron call (for example `shell.openExternal`) must be caught
- **Startup try/catch**: `handleAppReady()` wrapped with error logging and graceful `app.quit()` on failure

**Protection**: Prevents silent process termination and provides diagnostic output for crash reports.

#### 5. Input Sanitization for External Commands

**Implementation**: `app/mainAppWindow/browserWindowManager.js`

**Features**:
- **`sanitizeCommandArg()`**: Validates string type, limits length to 500 characters, strips control characters before values are passed to `spawn()`

**Protection**: Defense-in-depth against edge cases in user-configured commands receiving untrusted data from the web app.

#### 6. Log Sanitization

**Implementation**: `app/utils/logSanitizer.js`, hooked into electron-log by `app/config/logger.js`

Tokens, passwords, emails, IP addresses, URL query parameters and user paths are redacted from all log output ([ADR-013](adr/013-pii-log-sanitization.md)).

#### 7. Webview Attach Blocked

**Implementation**: `app/security/webviewGuard.js`, `webviewTag: false` in `app/mainAppWindow/browserWindowManager.js` and `profileViewManager.js`

**Features**:
- **`webviewTag: false`**: Nothing in the app or in Outlook on the web uses `<webview>`, so the tag is off in the root window and every profile view
- **App-wide `will-attach-webview` refusal**: Covers any webContents created later, including popups, since a guest can request its own preload with `sandbox=no` and that preload would run with full Node.js

**Protection**: Keeps page script from turning a file on disk into code running with Node.js, which preserves the `nodeIntegration: false` boundary above.

#### 8. Preload Trust Boundary

**Implementation**: `app/browser/preload.js`, the browser tools under `app/browser/tools/`, `app/config/rendererConfig.js`; enforced by `tests/unit/preloadIpcLeak.test.js` and `tests/unit/preloadModules.test.js`

**Features**:
- **Init once, on the browser's event**: the `DOMContentLoaded` handler ignores synthetic events (`event.isTrusted`) and re-dispatches (module-level flag), so page script cannot make the preload hand out `ipcRenderer` a second time through patched built-ins
- **Indexed module loop**: the module list is walked by index over own properties, with every entry setting its own `ipc` flag, because `for...of`, `Set.has` and `Object.prototype` lookups are all patchable from the page
- **`ipcRenderer` in private fields under strict mode**: tools flagged `ipc: true` still receive the full `ipcRenderer` at init and keep it in `#private` fields; strict mode stops `EventEmitter`'s `this` (the raw `ipcRenderer`) from reaching sloppy-mode frames via V8's `CallSite.getThis`
- **No generic `electronAPI.send`**: the page gets named methods bound to fixed channels; the profile channels are pinned to the app page, and profile URLs must be `https`
- **Credential-free renderer config**: `get-config` returns `toRendererConfig(config)`, without basic-auth or client-certificate secrets

**Protection**: These rules are what keep script in the Outlook window from recovering `ipcRenderer`, so it stays bounded to the named `electronAPI` methods with the preload's argument shaping, and it cannot read credentials (GHSA-58j7-22f8-6xqp). The world is still shared, so a preload change that breaks one of the rules can reopen a path; the two tests above exist to catch that.

#### 9. Session Permission Handlers

**Implementation**: `app/security/permissions.js`, installed on the default session and every profile partition

**Features**:
- **Trusted requesters get full access to device permissions**: the Outlook hosts (including `outlook.office365.us`), the Microsoft sign-in hosts, the configured URL, `https` profile URLs and the app's own `file:` pages
- **External links are limited by scheme**: a trusted requester, and a link opened in a new window, may hand only `https`, `http`, `mailto`, `tel`, `sip`, `msteams` and `web+msteams` URLs to the operating system (the Teams schemes let a meeting link in a mail open the system's Teams client) (`app/helpers/externalUrl.js`); other schemes are refused and logged by scheme only
- **Embedded frames keep only policy-gated permissions**: a cross-origin frame inside a trusted page (Whiteboard, Loop, SharePoint) may use media, display capture, clipboard and fullscreen, which Chromium already gates per frame with Permissions Policy, and nothing else
- **Other pages may only open mail and phone links**: any other permission from a popup, an in-app link or a page navigated to is denied
- **Denials logged once** per permission and origin, without the URL path

**Protection**: Without these handlers Electron grants every request, so a page opened in an app window could use the microphone or camera without a prompt (GHSA-58j7-22f8-6xqp, item 3).

#### 10. Navigation Lock

**Implementation**: `app/security/navigationGuard.js`, installed on the Outlook window and on every multi-account profile view

**Features**:
- **Main-frame only**: it listens to `will-navigate` and `will-redirect` and ignores sub-frames. A server redirect inside a load the app started itself is covered by `will-redirect`
- **Loads the app starts**: `webContents.loadURL` raises no `will-navigate`. The only links the app loads on request are Outlook URLs passed on the command line or by a second instance, which `processArgs` already restricts to the Outlook hosts the guard trusts, and `mailto:` compose windows built on the configured Outlook URL. Every other load uses a configured URL. The guard's `allowsLoad` check is kept for the upstream deep-link paths this fork does not have
- **Documents only**: a link the operating system opens (`mailto:`, `tel:`, `msteams:` and the like) fires `will-navigate` too but never puts a page in the window, so the guard ignores it and the `openExternal` permission above still decides
- **Trusted destinations**: the same trusted-page predicate as the IPC sender check, plus the origins in `urlHandling.navigationLock.extraOrigins` and `auth.webauthn.extraOrigins`, any page `auth.webLogin.extraHosts` accepts, `about:blank`, and a `blob:` URL whose inner origin is trusted. Anything unparseable is untrusted
- **Observe by default**: with `urlHandling.navigationLock.enabled` off (the default) nothing is blocked. The first navigation to each untrusted origin in a session is logged once at `info` with its scheme and whether it was a navigation, a redirect or a load, and a hint names the option once
- **Block when enabled**: the navigation is cancelled, a `warn` is logged without the origin, and a non-blocking dialog names the origin on screen, once per origin and at most five per session, with how to allow it (add it to `urlHandling.navigationLock.extraOrigins` in `config.json` and restart)

**Protection**: The preload stays attached to whatever page the window shows, so a page the window has been sent to would otherwise keep the IPC reach the preload gives it. With the lock on, the window cannot leave the sites the user trusts. A cancelled redirect rejects the `loadURL()` that started it with `ERR_FAILED`, so every `loadURL` on these webContents handles its rejection: the process-wide `unhandledRejection` handler exits the app on anything it cannot classify.

**Limits**: the lock is off by default because a federated tenant's sign-in site cannot be known in advance, and blocking it would stop the user signing in until they add it. With the lock on, a redirect to an unlisted site inside the app's own first load leaves the window empty, and it is retried as a failed load, until the origin is added and the app restarted. Popups from these windows are outside it: they get no preload, a sandbox and context isolation. Same-document navigations (`history.pushState`) fire neither event and do not change the page's origin.

## Recommended User-Level Security

### System-Level Sandboxing

Instead of relying solely on Electron security features, users can adopt **system-level sandboxing**:

#### Available Options

| Package | Confinement | What it still grants |
|---------|-------------|----------------------|
| Snap | Strict confinement | The home directory, removable media, camera, audio recording and the network, through the declared interfaces |
| deb, rpm, AppImage, tarball | None | Everything the user account can reach |
| macOS and Windows builds | None from this project | Everything the user account can reach |

**AppArmor/SELinux**
- Available by default on most Linux distributions
- Kernel-level security enforcement
- Fine-grained access control policies

**Manual Sandboxing Tools**
- `firejail`: User-space sandboxing
- `bubblewrap`: Container-based isolation

#### Why System-Level > Application-Level

1. **Preserves Functionality**: In-page integrations remain intact
2. **Better Security**: OS-level controls are more robust than the Electron sandbox
3. **User Choice**: Flexible security levels based on individual needs
4. **Future-Proof**: Works regardless of changes to the Outlook web app
5. **Defense in Depth**: Additional security layer independent of the application

## Configuration Is Trusted

Configuration decides which commands run and which servers are trusted, so anyone who can change it can act as the user. It is read from the user's `config.json`, the system-wide `/etc/outlook-for-linux/config.json` (defaults that the user file overrides), environment variables named after options, command-line flags, and `electronCLIFlags`, which passes arbitrary switches to Chromium. None of these is a policy-enforcement mechanism: a system-wide file sets defaults, it cannot lock a setting. Configured commands (`auth.basic.passwordCommand`, `auth.webLogin.passwordCommand`, `urlHandling.defaultHandler`) run with the user's permissions.

## Session and Credential Storage

Outlook for Linux does not extract or store authentication tokens itself. Cookies, local storage and IndexedDB belong to the Electron session partition (`persist:outlook-4-linux`, plus one partition per profile when multi-account is enabled) and are managed by Chromium. "Quit (Clear Storage)" and `storage.clearData` clear every profile partition.

Outlook's sign-in library (MSAL) encrypts some of its token entries in `localStorage` with a key held in the `msal.cache.encryption` cookie, which the application keeps across restarts (`app/mainAppWindow/msalCookiePersistence.js`). Packaged builds also enable Electron's cookie encryption, which protects the cookie store with a key from the operating system's keyring where one is available. The entries and the means to decrypt them all belong to the same user account, so this guards against casual reading of the files, not against a process running as the user.

## Future Security Enhancements

### Long-term Security Goals

1. **Progressive Hardening**: Restore Electron security features where the in-page integrations allow it
2. **Zero-Trust Architecture**: Assume all external inputs are malicious
3. **Automated Security Testing**: Integration of security tests in CI/CD

## Risk Assessment

### Residual Risk

**Effective Security Controls**:
- ✅ **Microsoft's Infrastructure Security**: Outlook on the web runs on Microsoft's secured infrastructure with their security controls
- ✅ **Node.js Access Prevented**: `nodeIntegration: false` maintains a critical security boundary
- ✅ **IPC Validation**: Channel allowlisting, sender-frame pinning for privileged channels, and payload sanitization
- ✅ **Session Permissions**: device and other permissions are granted only to trusted pages
- ✅ **Hardened Secret Input**: PINs and passwords never enter the web app renderer
- ✅ **PII-Safe Logging**: Sensitive values redacted before logs are written

**Technical Trade-offs** (Mitigated by Above):
- ⚠️ Electron context isolation disabled on the main window for in-page integrations
- ⚠️ Electron sandbox disabled on the main window for system integration features

What remains open: a top-level navigation away from Outlook keeps the preload attached to the new page unless the navigation lock (`urlHandling.navigationLock.enabled`) is on, which is off by default; the controls depend on rules every browser tool must keep following; and everything depends on Outlook on the web staying free of script injection, which this project does not control. Upstream closed three advisories in this area in 2026 (GHSA-3vg9-cwq9-p773, GHSA-6xpg-fhf9-chcr, GHSA-58j7-22f8-6xqp); their fixes are merged here.

**Assessment**: The combination of Microsoft's web app security controls, compensating measures, and optional OS-level sandboxing leaves a moderate residual risk, accepted because enabling context isolation would remove the in-page integrations.

### Continued Security Best Practices

**For Users**:
- Download releases only from [GitHub Releases](https://github.com/Taylor8484/outlook-for-linux/releases)
- Keep the application updated (AppImage builds update in-app)
- Follow your distribution's security recommendations

**For Developers**:
- Monitor Outlook web app changes that could affect the in-page integrations
- Maintain IPC channel validation and origin allowlists
- Follow the renderer rules in [ADR-035](adr/035-renderer-trust-boundary.md) for every new browser tool: strict mode, `ipcRenderer` in a private field, no Electron objects returned to the page, sender checks on new privileged channels
- Validate arguments in the main process, not only in the preload

- Keep dependencies updated and monitor security advisories

## Security Contact & Reporting

**Security Issues**: Report via [GitHub Security Advisories](https://github.com/Taylor8484/outlook-for-linux/security/advisories)
**Security Questions**: [GitHub Issues](https://github.com/Taylor8484/outlook-for-linux/issues)
**Emergency Contact**: Project maintainer via GitHub
