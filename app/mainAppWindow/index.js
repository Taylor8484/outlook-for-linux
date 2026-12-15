const {
  shell,
  BrowserWindow,
  app,
  dialog,
  webFrameMain,
  nativeImage,
} = require("electron");
const login = require("../login");
const customCSS = require("../customCSS");
const Menus = require("../menus");
const { SpellCheckProvider } = require("../spellCheckProvider");
const { writeStoredOption } = require("../config/renames");
const { execFile } = require("node:child_process");
const TrayIconChooser = require("../browser/tools/trayIconChooser");
require("../appConfiguration");
const ConnectionManager = require("../connectionManager");
const ssoPasswordPrefill = require("../ssoPasswordPrefill");
const BrowserWindowManager = require("../mainAppWindow/browserWindowManager");
const { isMailtoUri, mailtoToComposeUrl } = require("./mailtoLink");
const os = require("node:os");
const path = require("node:path");
const { installProfileWindowOpenHandler } = require("./profileWindowOpenPolicy");
const { reloadIfSignedOut } = require("./signOutReload");
const { createAuthRecovery } = require("./authRecovery");
const { isSafeExternalUrl, schemeOf } = require("../helpers/externalUrl");
// Host lists and matchers (including the Microsoft Cloud App Security proxy
// handling) live in helpers/teamsHosts.js.
const {
  TEAMS_HOSTS,
  hasAnyDomainSuffix,
  stripMcasSuffix,
  isTeamsContentUrl,
  isAuthLoginUrl,
  isAuthCookieDomain,
} = require("../helpers/teamsHosts");
const { keepMsalEncryptionCookiePersistent } = require("./msalCookiePersistence");
const { openHiddenAuthWindow } = require("./hiddenAuthWindow");
const { createNavigationGuard } = require("../security/navigationGuard");
const {
  inAppLinkWindowOptions,
  isolatedLinkWindowOptions,
  isInAppSignInUrl,
  lockInAppSignInWindow,
} = require("./openerWebPreferences");

let iconChooser;
let intune;
let isControlPressed = false;
// ProfilesManager handle threaded through onAppReady so the Menus
// instance can build the Profiles submenu and react to its events.
let profilesManagerRef = null;
// Counter for tracking about:blank navigation attempts to handle authentication flows.
// The web app sometimes navigates to about:blank during SSO/auth redirects, and we need to
// intercept these and handle them in a hidden window to complete the auth process.
let aboutBlankRequestCount = 0;
let config;
let window = null;
let appConfig = null;
let connectionManager = null;
let menus = null;
let browserWindowManager = null;
let navigationGuard = null;
// Page title of the profile view currently shown over the root window, or
// null while Profile 0 is (see setTitleOverride).
let titleOverride = null;

const isMac = os.platform() === "darwin";

// Install the profile-view window-open policy on a webContents (a profile
// view or one of its descendants). links load into
// `loadTargetWebContents` — the originating profile view — never the root
// window, which is a different profile. See profileWindowOpenPolicy.js for
// which popups open in the app and which links go to the browser.
function bindWindowOpenHandler(targetWebContents, loadTargetWebContents, activate) {
  installProfileWindowOpenHandler(targetWebContents, {
    config,
    loadTargetWebContents,
    activate,
    allowsLoad: (url) => navigationGuard.allowsLoad(url),
    interceptAuthPopup: (url) => interceptProfileAuthPopup(loadTargetWebContents, url),
    // Only sign-in and app popups open in the app; any other link goes to the
    // browser, as it does from the root window.
    isTrustedDestination: (url) => navigationGuard.isTrustedDestination(url),
    openExternal: (url) => openInBrowser({ url }),
  });
}

// A direct Microsoft login popup from a profile whose session recently
// failed (the same correlation as the root window's onNewWindow) recovers
// THAT profile in-app and is denied. `owner` is the profile view the popup
// came from, or one it was opened from. Anything else keeps the policy's
// default.
function interceptProfileAuthPopup(owner, url) {
  if (!isAuthLoginUrl(url)) return false;
  const surface = authRecovery.resolveSurface(owner);
  if (!authRecovery.shouldInterceptPopup(surface)) return false;
  authRecovery.triggerPopupRecovery(surface, "Direct login popup intercepted");
  return true;
}

// Watch an app webContents (the root window or a profile view) for
// main-frame navigations away from the trusted sites (navigationGuard.js).
function bindNavigationGuard(targetWebContents) {
  navigationGuard.attach(targetWebContents);
}

const MAX_BLOCKED_DIALOGS = 5;
const blockedDialogOrigins = new Set();

// Tell the user which site the navigation lock stopped, once per origin and at
// most five times per session. The origin is shown on screen only, never logged.
// Not awaited: the navigation was already cancelled, and a dialog the user
// leaves open must not hold anything up.
function showBlockedNavigationDialog(origin) {
  if (blockedDialogOrigins.has(origin) || blockedDialogOrigins.size >= MAX_BLOCKED_DIALOGS) return;
  blockedDialogOrigins.add(origin);
  if (!window || window.isDestroyed()) return;
  try {
    dialog
      .showMessageBox(window, {
        type: "info",
        title: "Navigation blocked",
        message: "The Outlook window tried to open a site that is not trusted, and the navigation was blocked.",
        detail:
          `${origin}\n\nIf this is your sign-in site, add it to urlHandling.navigationLock.extraOrigins ` +
          "in config.json and restart the app.",
        buttons: ["OK"],
      })
      .catch(() => {});
  } catch {
    console.warn("[NAV_LOCK] Could not show the blocked navigation dialog");
  }
}

// Azure AD / MSAL / SharePoint auth cookie names
const AUTH_COOKIE_NAMES = new Set([
  'ESTSAUTH',
  'ESTSAUTHPERSISTENT',
  'ESTSAUTHLIGHT',
  'SignInStateCookie',
  'AADSSO',
  'buid',
  'fpc',
  'x-ms-gateway-slice',
  'stsservicecookie',
  'CCState',
  'FedAuth',
  'rtFa',
  'msal.cache.encryption',
]);

// Auth cookies preserved during force-clean recovery so the Microsoft
// account chooser stays prefilled after session expiry (issue #2364).
const PRESERVE_ON_RECOVERY = new Set(['ESTSAUTHPERSISTENT']);


/**
 * Checks session cookies for Microsoft auth domains and removes expired
 * or removable auth cookies. When forceCleanAll is true, removes all auth
 * cookies except those in PRESERVE_ON_RECOVERY (e.g. ESTSAUTHPERSISTENT)
 * so the next interactive login can still show the remembered-account banner.
 * @returns {{ cleaned: number, total: number, expired: number }}
 */
async function cleanExpiredAuthCookies(windowSession, forceCleanAll = false) {
  try {
    const allCookies = await windowSession.cookies.get({});
    const nowSeconds = Date.now() / 1000;

    const authCookies = allCookies.filter(cookie => {
      return isAuthCookieDomain(cookie.domain) && AUTH_COOKIE_NAMES.has(cookie.name);
    });

    const expired = authCookies.filter(c => c.expirationDate && c.expirationDate < nowSeconds);
    const cookiesToRemove = forceCleanAll
      ? authCookies.filter(c => !PRESERVE_ON_RECOVERY.has(c.name))
      : expired;

    if (cookiesToRemove.length === 0) {
      console.debug('[AUTH_RECOVERY] Cookie check:', { total: authCookies.length, expired: expired.length });
      return { cleaned: 0, total: authCookies.length, expired: expired.length };
    }

    console.info('[AUTH_RECOVERY] Cleaning auth cookies:', {
      mode: forceCleanAll ? 'force-all' : 'expired-only',
      removing: cookiesToRemove.length,
      total: authCookies.length,
    });

    const results = await Promise.all(cookiesToRemove.map(async (cookie) => {
      try {
        const protocol = cookie.secure ? 'https' : 'http';
        const domain = cookie.domain.startsWith('.') ? cookie.domain.substring(1) : cookie.domain;
        const url = `${protocol}://${domain}${cookie.path || '/'}`;
        await windowSession.cookies.remove(url, cookie.name);
        return true;
      } catch (err) {
        console.warn('[AUTH_RECOVERY] Failed to remove cookie:', { name: cookie.name, error: err.message });
        return false;
      }
    }));
    const removedCount = results.filter(Boolean).length;

    console.info(`[AUTH_RECOVERY] Cleaned ${removedCount}/${cookiesToRemove.length} auth cookies`);
    return { cleaned: removedCount, total: authCookies.length, expired: expired.length };
  } catch (error) {
    console.error('[AUTH_RECOVERY] Cookie check failed:', error.message);
    return { cleaned: 0, total: 0, expired: 0 };
  }
}

// In-app auth recovery (#2622, opt-in): detection, per-surface state and the
// clear-and-reload live in authRecovery.js. Without multi-account the only
// surface is the root window; with it, each profile view is its own surface
// and recovery only ever acts on the one whose session failed (ADR-020).

const authRecovery = createAuthRecovery({
  getConfig: () => config,
  getSettingsStore: () => appConfig?.settingsStore,
  getRootWebContents: () => window?.webContents ?? null,
  cleanAuthCookies: cleanExpiredAuthCookies,
  showMessageBox: (options) => dialog.showMessageBox(window, options),
  // Outlook for Linux has no call handling, so no surface is ever mid-call.
  getActiveCallSenderIds: () => [],
});

// The root window's login popups (onBeforeRequestHandler, onNewWindow) run
// on its session, so they correlate with and recover the root window only.
// Profile views have their own in bindWindowOpenHandler.
function shouldInterceptAuthPopup() {
  return authRecovery.shouldInterceptPopup(authRecovery.ROOT_SURFACE);
}

function triggerPopupRecovery(context) {
  authRecovery.triggerPopupRecovery(authRecovery.ROOT_SURFACE, context);
}

exports.onAppReady = async function onAppReady(configGroup, profilesManager = null, isTrustedPage = () => false) {
  appConfig = configGroup;
  config = configGroup.startupConfig;
  navigationGuard = createNavigationGuard({
    config,
    isTrustedPage,
    onBlocked: showBlockedNavigationDialog,
  });
  profilesManagerRef = profilesManager;

  const intuneEnabled = config.auth?.intune?.enabled;
  const intuneUser = config.auth?.intune?.user ?? "";
  if (intuneEnabled) {
    intune = require("../intune");
    await intune.initSso(intuneUser);
  }

  if (config.trayIconEnabled) {
    iconChooser = new TrayIconChooser(config);

    if (isMac) {
      console.info("Setting Dock icon for macOS");

      // macOS requires >=128x128 for the dock; use the 256x256 asset by default.
      const DEFAULT_MACOS_DOCK_ICON = "assets/icons/icon-256x256.png";
      const dockIconPath = config.appIcon && config.appIcon.trim() !== ""
        ? config.appIcon
        : path.join(config.appPath, DEFAULT_MACOS_DOCK_ICON);

      const icon = nativeImage.createFromPath(dockIconPath);
      const iconSize = icon.getSize();

      if (iconSize.width < 128) {
        console.warn(
          `Unable to set dock icon for macOS, icon size is less than 128x128, current size ${iconSize.width}x${iconSize.height}. Using resized icon.`
        );
        const resizedIcon = icon.resize({ width: 128, height: 128 });
        app.dock.setIcon(resizedIcon);
      } else {
        app.dock.setIcon(icon);
      }
    }
  }

  browserWindowManager = new BrowserWindowManager({
    config: config,
    iconChooser: iconChooser,
    // Lets the startup clear reach every profile partition (#2866).
    profilesManager: profilesManagerRef,
  });

  window = await browserWindowManager.createWindow();

  connectionManager = new ConnectionManager();

  if (iconChooser) {
    menus = new Menus(window, configGroup, iconChooser.getFile(), connectionManager, profilesManagerRef);
    menus.onSpellCheckerLanguageChanged = onSpellCheckerLanguageChanged;
  }

  addEventHandlers();

  // Keep the msal.cache.encryption cookie
  // Run before loading Outlook so the cookie gets caught right at the start
  keepMsalEncryptionCookiePersistent(window.webContents.session, config);

  // Clean expired auth cookies before loading Outlook to prevent the
  // "We need you to sign in again" stale banner (#2296)
  await cleanExpiredAuthCookies(window.webContents.session);

  // Restore the last persisted auth-failure signal so login-popup
  // correlation survives app restarts (the broken session does).
  authRecovery.restoreFailureSignal();

  // Monitor renderer auth-failure signals. When the web app can't refresh
  // tokens silently (e.g., after overnight idle), MSAL logs
  // InteractionRequired. We detect this, clear stale auth state, and reload
  // to force a clean interactive login (authRecovery.js).
  // Page reload (including renderer crash recovery) drops any queued
  // recovery for the root window; each profile view does the same for
  // itself (authRecovery.addProfileView).
  window.webContents.on('did-navigate', () => {
    authRecovery.onNavigated(authRecovery.ROOT_SURFACE);
  });
  window.webContents.on('console-message', (event) => {
    authRecovery.onSurfaceMessage(authRecovery.ROOT_SURFACE, event.message, event.sourceId);
  });

  login.handleLoginDialogTry(
    window,
    config.ssoBasicAuthUser,
    config.ssoBasicAuthPasswordCommand,
    config.auth?.basic?.hosts,
  );

  const url = processArgs(process.argv);
  connectionManager.start(url, {
    window: window,
    config: config,
  });

  // A mailto: link that launched the app opens a compose window next to the
  // mailbox rather than replacing it.
  const composeUrl = findComposeUrl(process.argv);
  if (composeUrl) {
    openComposeWindow(composeUrl);
  }

  applyAppConfiguration(config, window);
};

function onSpellCheckerLanguageChanged(languages) {
  writeStoredOption(appConfig.legacyConfigStore, "spellCheckerLanguages", languages);
}

let allowFurtherRequests = true;

// Feed forwarded renderer window errors into auth-failure detection. Worker
// uncaught errors (e.g. "Uncaught Error: UPR:") arrive via the window-error
// IPC channel rather than console-message, so app/index.js calls this from
// that handler. `filename` is the originating script URL. `sender` is the
// IPC sender's webContents: with multi-account it decides which profile the
// signal belongs to, and a signal no profile owns is dropped.
exports.notifyRendererError = function (message, filename, sender) {
  authRecovery.onRendererError(message, filename, sender);
};

/**
 * Multi-account: attributes auth-recovery signals to profiles from here on.
 * Called once the ProfileViewManager exists, before it creates any view.
 *
 * @param {{resolveProfileId: Function, getStartUrl: Function, getProfileName: Function}} hooks
 */
exports.setAuthRecoveryProfiles = authRecovery.setProfiles;

/**
 * Multi-account: ProfileViewManager calls this for every profile view it
 * creates. Wires the view into auth recovery and returns the cleaning of its
 * session's expired auth cookies (never rejects; nothing waits for it).
 *
 * @param {Electron.WebContents} webContents
 * @param {string} profileId
 * @returns {Promise<object>}
 */
exports.onProfileViewCreated = function (webContents, profileId) {
  return authRecovery.addProfileView(profileId, webContents);
};

exports.show = function () {
  window.show();
};

// Restore if minimised, show if hidden to tray, then focus. Used by the
// notification click handler when notifications.electron.clickAction is
// "restore" (issue #2647).
exports.restoreWindow = restoreWindow;

// The tray is created inside Menus during onAppReady; Phase 2's unread
// aggregator attaches to it afterwards. Null when trayIconEnabled is off.
exports.getTray = function () {
  return menus?.tray ?? null;
};

exports.getWindow = function () {
  return window;
};

exports.bindWindowOpenHandler = bindWindowOpenHandler;
exports.bindNavigationGuard = bindNavigationGuard;
exports.setTitleOverride = setTitleOverride;

exports.onAppSecondInstance = function onAppSecondInstance(event, args) {
  console.debug("second-instance started");
  if (window && !window.isDestroyed()) {
    event.preventDefault();
    const url = processArgs(args);
    if (url && allowFurtherRequests) {
      allowFurtherRequests = false;
      setTimeout(() => {
        allowFurtherRequests = true;
      }, 5000);
      // `loadURL` rejects with ERR_ABORTED whenever the web app redirects the
      // navigation it started, and the main process exits on
      // unhandledRejection. The error is dropped rather than logged because
      // the URL can identify a message or folder.
      window.loadURL(url, { userAgent: config.chromeUserAgent }).catch(() => {
        console.debug("[ARGS] navigation failed");
      });
    }

    restoreWindow();

    const composeUrl = findComposeUrl(args);
    if (composeUrl) {
      openComposeWindow(composeUrl);
    }
  }
};

function applyAppConfiguration(config, window) {
  applySpellCheckerConfiguration(config.spellCheckerLanguages, window);

  const certPath = config.clientCertPath;
  if (certPath) {
    app.importCertificate(
      {
        certificate: certPath,
        password: config.clientCertPassword || "",
      },
      (result) => {
        console.info(
          `[CERT] Client certificate loaded, result: ${result}`
        );
      }
    );
  }
  window.webContents.setUserAgent(config.chromeUserAgent);

  if (!config.minimized) {
    window.show();
  } else {
    window.hide();
  }

  if (config.webDebug) {
    window.openDevTools();
  }
}

function applySpellCheckerConfiguration(languages, window) {
  const spellCheckProvider = new SpellCheckProvider(window);
  if (
    spellCheckProvider.setLanguages(languages).length === 0 &&
    languages.length > 0
  ) {
    // If failed to set user supplied languages, fallback to system locale.
    const systemList = [app.getLocale()];
    if (app.getLocale() !== app.getSystemLocale()) {
      systemList.push(app.getSystemLocale());
    }
    spellCheckProvider.setLanguages(systemList);
  }
}

function onDidFinishLoad() {
  console.debug("did-finish-load");

  // Skip script injection on Chrome error pages (e.g. chrome-error://chromewebdata/)
  // which appear when navigation fails due to network errors like ERR_NAME_NOT_RESOLVED.
  // Injecting scripts into these pages causes crashes because APIs like
  // navigator.mediaDevices are unavailable.
  const currentUrl = window.webContents.getURL();
  if (!currentUrl.startsWith("https://")) {
    console.debug(`[CONNECTION] Skipping script injection on non-app page: ${currentUrl.split("?")[0]}`);
    return;
  }

  if (reloadIfSignedOut(window.webContents, config.url, config.chromeUserAgent)) {
    return;
  }

  customCSS.onDidFinishLoad(window.webContents, config);
}

function onDidFrameFinishLoad(
  event,
  isMainFrame,
  frameProcessId,
  frameRoutingId
) {
  console.debug("did-frame-finish-load", event, isMainFrame);

  if (isMainFrame) {
    return; // The main frame gets its custom CSS in onDidFinishLoad
  }

  const wf = webFrameMain.fromId(frameProcessId, frameRoutingId);
  customCSS.onDidFrameFinishLoad(wf, config);
}

function restoreWindow() {
  if (window.isMinimized()) {
    window.restore();
  } else if (!window.isVisible()) {
    window.show();
  }

  window.focus();
  // A second instance has no user activation, so window.focus() alone can be
  // refused as focus stealing; app.focus() raises the first visible window on
  // X11 (Wayland may only flash the icon, which is the platform's call).
  app.focus();
}

/**
 * Returns the first command line argument that is an https URL on an Outlook
 * web app host, so `outlook-for-linux https://outlook.office.com/mail/...`
 * opens that page in the running window.
 *
 * @param {string[]} args - Command line arguments to process
 * @returns {string|null} URL to navigate to, or null if none was found
 */
function processArgs(args) {
  for (const arg of args) {
    if (isOutlookAppUrl(arg)) {
      console.debug("[ARGS] Outlook URL argument received");
      return arg;
    }
  }
  return null;
}

/**
 * Returns the Outlook compose deep link for the first mailto: argument, or
 * null when there is none. Desktop environments pass a clicked mailto: link as
 * an argument because the Linux packages declare x-scheme-handler/mailto.
 *
 * @param {string[]} args - Command line arguments to process
 * @returns {string|null} Compose URL, or null if no mailto: argument was found
 */
function findComposeUrl(args) {
  for (const arg of args) {
    if (isMailtoUri(arg)) {
      // The address, subject and body are user data: log only that one arrived.
      console.debug("[MAILTO] mailto: argument received");
      return mailtoToComposeUrl(arg, config.url);
    }
  }
  return null;
}

/**
 * Opens an Outlook compose deep link in its own window on the main session
 * partition, so the user is already signed in. Outlook closes a deep-link
 * compose page itself after sending, which must not take the mailbox window
 * with it. The page needs no wrapper integration, so the window keeps
 * Electron's hardened defaults, and links it opens go to the default browser.
 *
 * @param {string} url - Compose URL from mailtoToComposeUrl
 */
function openComposeWindow(url) {
  const composeWindow = new BrowserWindow({
    width: 960,
    height: 760,
    title: "New message - Outlook for Linux",
    autoHideMenuBar: true,
    icon: iconChooser ? nativeImage.createFromPath(iconChooser.getFile()) : undefined,
    webPreferences: {
      partition: config.partition,
      spellcheck: true,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  composeWindow.webContents.setWindowOpenHandler((details) => {
    openInBrowser(details);
    return { action: "deny" };
  });

  composeWindow.loadURL(url, { userAgent: config.chromeUserAgent }).catch(() => {
    console.debug("[MAILTO] compose navigation failed");
  });
}

// Microsoft telemetry / beacon hosts that are not required for Outlook to
// function. Blocking these at webRequest cancels both the network traffic
// and the downstream sub-frame failure logs they would otherwise produce
// in restricted-network environments. Kept deliberately narrow: anything
// Outlook needs to function (outlook.office.com, *.office.net,
// login.microsoftonline.com, *.trafficmanager.net) is excluded. Start
// with this initial set and expand as new hosts are confirmed safe to
// drop; any new entry must also satisfy `MS_TELEMETRY_FAST_PATH` below
// or the fast-path string must be updated.
const MS_TELEMETRY_HOSTS = [
  'events.data.microsoft.com',
  'browser.events.data.msn.com',
];

// Substring guard cheap-checked before the URL parse below. Every entry
// in `MS_TELEMETRY_HOSTS` must contain this substring so the fast path
// never produces a false negative.
const MS_TELEMETRY_FAST_PATH = 'events.data.';

function isMicrosoftTelemetryHost(url) {
  // Fast path: avoid `new URL(...)` on every HTTPS request. The handler
  // fires for every request matched by `{ urls: ["https://*/*"] }`, so
  // skipping the parse for the overwhelmingly common non-telemetry case
  // is measurable on busy sessions.
  if (!url?.includes(MS_TELEMETRY_FAST_PATH)) return false;
  try {
    const hostname = new URL(url).hostname;
    return MS_TELEMETRY_HOSTS.some(
      (h) => hostname === h || hostname.endsWith('.' + h)
    );
  } catch {
    return false;
  }
}

function onBeforeRequestHandler(details, callback) {
  if (isMicrosoftTelemetryHost(details.url)) {
    callback({ cancel: true });
    return;
  }

  if (aboutBlankRequestCount < 1) {
    callback({});
  } else if (details.resourceType === "mainFrame") {
    // A top-level navigation is never the about:blank popup's own request, so
    // it must not be diverted into the hidden child window below. Diverting it
    // cancels the navigation (ERR_BLOCKED_BY_CLIENT) and leaves a blank page,
    // e.g. the guest / number-matching MFA sign-in where the main frame
    // navigates to the authorize URL right after an about:blank popup bumped
    // the counter (#2591). A new top-level navigation also makes any pending
    // interceptions stale, so reset the counter to 0 rather than decrementing
    // it: that way a leftover count cannot divert the new page's sub-resources.
    aboutBlankRequestCount = 0;
    callback({});
  } else if (isAuthLoginUrl(details.url) && shouldInterceptAuthPopup()) {
    // The hidden-window handling below exists for SILENT token refresh. An
    // interactive login can never complete in a window that is hidden and
    // destroyed on ready-to-show — which is why clicking the stale "sign in
    // again" banner appears to do nothing: the click opens an about:blank
    // popup whose login navigation lands here and dies invisibly (it never
    // reaches the isAuthLoginUrl check in onNewWindow, because the URL is
    // still about:blank at window-open time). When the navigation correlates
    // with a broken session (see shouldInterceptAuthPopup), run in-app
    // recovery instead. Reset the counter: recovery reloads the page, so any
    // pending interceptions are stale (#2591 rationale).
    aboutBlankRequestCount = 0;
    triggerPopupRecovery('Login navigation from about:blank popup intercepted');
    callback({ cancel: true });
  } else {
    // Open request in hidden child window for authentication
    openHiddenAuthWindow(
      () => new BrowserWindow({ parent: window, show: false }),
      details.url
    );

    aboutBlankRequestCount -= 1;
    callback({ cancel: true });
  }
}

/**
 * Whether a URL is an https page on an Outlook web app host (TEAMS_HOSTS in
 * helpers/teamsHosts.js), exactly or as a subdomain, MCAS suffix stripped.
 * Only these are accepted as URL arguments.
 */
function isOutlookAppUrl(url) {
  if (typeof url !== 'string' || !url.startsWith('https://')) return false;
  try {
    return hasAnyDomainSuffix(stripMcasSuffix(new URL(url).hostname), TEAMS_HOSTS);
  } catch {
    return false;
  }
}

/**
 * Strips report-only CSP headers for non-Outlook domains (#2326).
 *
 * With contextIsolation disabled the shared V8 context erroneously
 * enforces report-only policies as blocking, breaking SSO flows
 * that rely on dynamic code or nonce-less scripts (e.g. Symantec VIP).
 * Report-only headers are safe to strip since they should never block.
 */
function stripCspForAuthPages(responseHeaders, url) {
  if (isTeamsContentUrl(url)) return;

  for (const key of Object.keys(responseHeaders)) {
    if (key.toLowerCase() === 'content-security-policy-report-only') {
      // The host is not logged: it can name a tenant's identity provider.
      console.debug('[CSP] Stripping report-only header from a non-Outlook page');
      delete responseHeaders[key];
    }
  }
}

function onHeadersReceivedHandler(details, callback) {
  stripCspForAuthPages(details.responseHeaders, details.url);

  callback({
    responseHeaders: details.responseHeaders,
  });
}

function onBeforeSendHeadersHandler(detail, callback) {
  if (intune?.isSsoUrl(detail.url)) {
    intune.addSsoCookie(detail, callback);
  } else {
    callback({
      requestHeaders: detail.requestHeaders,
    });
  }
}

function onNewWindow(details) {
  // Breadcrumb for diagnosing which shape of popup the "sign in again"
  // banner opens (about:blank-then-navigate vs a direct login URL) — the two
  // take different paths below and only the direct form can be intercepted
  // for recovery. Auth-related popups only, origin only: no path, query, or
  // user-specific data is logged.
  if (details.url.startsWith("about:blank") || isAuthLoginUrl(details.url)) {
    let origin = "about:blank";
    if (!details.url.startsWith("about:blank")) {
      try {
        origin = new URL(details.url).origin;
      } catch {
        origin = "unparseable";
      }
    }
    console.info('[WINDOW_OPEN] Auth-related popup', { origin });
  }

  if (
    details.url === "about:blank" ||
    details.url === "about:blank#blocked"
  ) {
    aboutBlankRequestCount += 1;
    return { action: "deny" };
  } else if (isAuthLoginUrl(details.url) && shouldInterceptAuthPopup()) {
    // The web app is opening a direct-URL Microsoft login popup from a session
    // that recently emitted auth-failure signals (see
    // shouldInterceptAuthPopup). Opening login.microsoftonline.com in an
    // external browser completes auth there but Electron never receives the
    // result, so trigger in-app recovery instead: clear stale auth state and
    // reload Outlook for a fresh interactive sign-in within the app. (The
    // stale-banner popup is usually about:blank-shaped and is handled in
    // onBeforeRequestHandler; this branch covers the direct-URL form.)
    // Login popups without a correlated failure signal (initial sign-in,
    // consent and step-up prompts, adding an account) keep the original
    // open-externally behaviour via secureOpenLink below.
    triggerPopupRecovery('Direct login popup intercepted');
    return { action: "deny" };
  }

  return secureOpenLink(details);
}

// A custom app.title replaces the trailing "Outlook" in the window title
// (Outlook titles its pages "Mail - <name> - Outlook"), or is appended when
// the page omits it, so multiple instances can be told apart in taskbars and
// Alt+Tab (#3035). The default leaves the page title untouched.
function formatWindowTitle(title) {
  const defaultTitle = "Microsoft Outlook";
  const pageSuffix = "Outlook";
  if (!config.appTitle || config.appTitle === defaultTitle) return title;
  return title.endsWith(pageSuffix)
    ? title.slice(0, -pageSuffix.length) + config.appTitle
    : `${title} - ${config.appTitle}`;
}

function onPageTitleUpdated(event, title) {
  window.webContents.send("page-title", title);
  // While another profile's view is shown its title owns the window, so
  // Profile 0's background updates must not replace it (#3068).
  if (titleOverride !== null) {
    event.preventDefault();
    return;
  }
  // The default app.title leaves Electron mirroring document.title.
  const windowTitle = formatWindowTitle(title);
  if (windowTitle !== title) {
    event.preventDefault();
    window.setTitle(windowTitle);
  }
}

// Multi-account: ProfileViewManager passes the active profile view's page
// title, or null when Profile 0 (the root webContents) is shown again. A
// null while Profile 0 already owns the title leaves it alone.
function setTitleOverride(title) {
  if (title === null && titleOverride === null) return;
  titleOverride = title;
  if (!window || window.isDestroyed()) return;
  window.setTitle(formatWindowTitle(title ?? window.webContents.getTitle()));
}

function onWindowClosed() {
  console.debug("window closed");

  window = null;
  app.quit();
}

function addEventHandlers() {
  // After resuming from sleep, check if auth cookies expired during suspend.
  // Electron on Linux lacks OS-level auth brokers (WAM/Keychain) that browsers
  // use to transparently refresh tokens, so we handle expiry ourselves.
  const { powerMonitor } = require("electron");
  // Every live session: the root window's and, with multi-account, each
  // profile view's.
  powerMonitor.on("resume", async () => {
    console.debug('[AUTH_RECOVERY] System resumed, checking auth cookies');
    await authRecovery.cleanAfterResume();
  });

  window.on("page-title-updated", onPageTitleUpdated);
  window.webContents.setWindowOpenHandler(onNewWindow);
  bindNavigationGuard(window.webContents);
  // Keep in-app sign-in popups on their sign-in hosts (openerWebPreferences.js).
  window.webContents.on("did-create-window", (child, details) => {
    if (isInAppSignInUrl(details.url)) {
      lockInAppSignInWindow(child.webContents);
    }
  });
  window.webContents.session.webRequest.onBeforeRequest(
    { urls: ["https://*/*"] },
    onBeforeRequestHandler
  );
  window.webContents.session.webRequest.onHeadersReceived(
    { urls: ["https://*/*"] },
    onHeadersReceivedHandler
  );
  window.webContents.session.webRequest.onBeforeSendHeaders(
    getWebRequestFilterFromURL(),
    onBeforeSendHeadersHandler
  );
  window.webContents.on("did-finish-load", onDidFinishLoad);
  window.webContents.on("did-frame-finish-load", onDidFrameFinishLoad);
  window.on("closed", onWindowClosed);
  window.webContents.addListener("before-input-event", onBeforeInput);

  // Pre-fill/advance the Microsoft/federated web login page (no-op unless one
  // of auth.webLogin.user / auth.webLogin.passwordCommand / auth.webLogin.verifyMethod is set).
  ssoPasswordPrefill.attach(window, config);
}

function getWebRequestFilterFromURL() {
  const filter = { urls: ["https://*/*"] };
  if (intune) {
    intune.setupUrlFilter(filter);
  }

  return filter;
}

function onBeforeInput(event, input) {
  isControlPressed = input.control;

  if (input.type !== "keyDown") {
    return;
  }
  const history = window?.webContents?.navigationHistory;
  if (!history) {
    return;
  }

  // Keyboard history navigation. Keys are platform-specific: on macOS,
  // Option(Alt)+Left/Right is the system word-navigation shortcut inside text
  // fields, so stealing it would break message editing — macOS uses the
  // standard Cmd+[ / Cmd+] instead, while other platforms use the
  // browser-standard Alt+Left / Alt+Right.
  const isMac = process.platform === "darwin";
  const modifierActive = isMac
    ? input.meta && !input.control && !input.alt && !input.shift
    : input.alt && !input.control && !input.meta && !input.shift;
  if (!modifierActive) {
    return;
  }

  const backKey = isMac ? "[" : "ArrowLeft";
  const forwardKey = isMac ? "]" : "ArrowRight";
  if (input.key === backKey && history.canGoBack()) {
    event.preventDefault();
    history.goBack();
  } else if (input.key === forwardKey && history.canGoForward()) {
    event.preventDefault();
    history.goForward();
  }
}

function secureOpenLink(details) {
  console.debug('[LINK] Requesting to open external link');
  const action = getLinkAction();

  if (action === 0) {
    openInBrowser(details);
  }

  // Only sign-in pages and trusted sites share the Teams session, which holds
  // the Microsoft sign-in cookies. Any other page the user lets in would run
  // with them, so it opens in a window on its own in-memory partition.
  if (action === 1 && !sharesTeamsSession(details.url)) {
    openIsolatedLink(details.url);
    return { action: "deny" };
  }

  const returnValue =
    action === 1
      ? {
          action: "allow",
          overrideBrowserWindowOptions: inAppLinkWindowOptions(window, details.url),
        }
      : { action: "deny" };

  if (action === 1) {
    void removePopupWindowMenu();
  }

  return returnValue;
}

// Sign-in hosts, Teams itself and the sites the user trusted through
// urlHandling.navigationLock.extraOrigins (or the other trusted-site options),
// which is where a federated identity provider outside Microsoft belongs.
function sharesTeamsSession(url) {
  return isInAppSignInUrl(url) || navigationGuard.isTrustedDestination(url);
}

function openIsolatedLink(url) {
  const scheme = schemeOf(url);
  if (scheme !== "https:" && scheme !== "http:") {
    console.warn("[LINK] Refused to open a link with an unsupported scheme in the app", {
      scheme: scheme ?? "unparseable",
    });
    return;
  }
  console.info("[LINK] Opening an in-app link in an isolated session");
  const linkWindow = new BrowserWindow(isolatedLinkWindowOptions(window));
  linkWindow.removeMenu();
  linkWindow.loadURL(url).catch((error) => {
    console.error("[LINK] Isolated link window failed to load", { code: error.code ?? "unknown" });
  });
}

function openInBrowser(details) {
  // The page chooses this URL, and the OS runs whatever is registered for its
  // scheme, so only the schemes in helpers/externalUrl.js leave the app.
  const scheme = schemeOf(details.url) ?? "unparseable";
  if (!isSafeExternalUrl(details.url)) {
    console.warn("[LINK] Refused to open a link with an unsupported scheme", { scheme });
    return;
  }
  if (config.defaultURLHandler.trim() === "") {
    // A scheme with no handling app rejects; uncaught, that reaches the
    // process-wide unhandledRejection handler and exits the app.
    // Only the scheme is logged: the OS error message can echo the URL.
    shell.openExternal(details.url).catch(() => {
      console.error("[LINK] Could not open link externally", { scheme });
    });
  } else {
    execFile(
      config.defaultURLHandler.trim(),
      [details.url],
      openInBrowserErrorHandler
    );
  }
}

// execFile puts the whole command line, link included, in error.message, so
// only the exit code (or a code such as ENOENT) is logged.
function openInBrowserErrorHandler(error) {
  if (error) {
    console.error("[LINK] The configured URL handler failed", { code: error.code ?? "unknown" });
  }
}

function getLinkAction() {
  const action = isControlPressed
    ? dialog.showMessageBoxSync(window, {
        type: "warning",
        buttons: ["Allow", "Deny"],
        title: "Open URL",
        normalizeAccessKeys: true,
        defaultId: 1,
        cancelId: 1,
        message:
          "This will open the URL in the application context. If this is for SSO, click Allow otherwise Deny.",
      }) + 1
    : 0;

  isControlPressed = false;
  return action;
}

async function removePopupWindowMenu() {
  for (let i = 1; i <= 200; i++) {
    await sleep(10);
    const childWindows = window.getChildWindows();
    if (childWindows.length) {
      childWindows[0].removeMenu();
      break;
    }
  }
}

async function sleep(ms) {
  return await new Promise((r) => setTimeout(r, ms));
}
