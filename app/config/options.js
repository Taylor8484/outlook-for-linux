// Configuration option definitions for Outlook for Linux.
//
// This is the single source of truth for the wrapper's config schema. It is
// consumed at runtime by the yargs parser in ./index.js, and by the docs/schema
// generator in scripts/generateConfigDocs.js. Each entry carries a `default`,
// a `describe` string, and a `type`. Keep it a plain data module with no
// imports so the generator can require it outside Electron.
//
// Two additional metadata dimensions are carried on each entry:
//
// - `applyMode`: how a change to the option takes effect. "live" means the
//   change is applied immediately at runtime via the config-changed delta
//   (see app/menus/index.js); "restart" means the value is read at boot and
//   requires an app relaunch. New options default to "restart" — promote to
//   "live" only when a verified runtime re-read path exists.
// - `fields` (object-typed options only): nested-leaf metadata. A flat map
//   from the leaf's dot-path relative to the option (e.g. "thumbnail.enabled")
//   to `{ type, describe }` (plus `choices` where the leaf has a fixed value
//   set). Leaf defaults are not duplicated here — the generator derives them
//   by resolving each dot-path against the option's `default` object.
//
// After changing an option here, run `npm run generate-config-docs` and commit
// the regenerated docs-site/docs/configuration-generated.md and
// docs-site/static/config-schema.json (CI enforces they stay in sync).

module.exports = {
      appIcon: {
        default: "",
        describe:
          "Custom app icon (PNG) for the tray, the window icon on Windows and Linux, and the dock on macOS. Also settable from the App Icon menu, which on Linux can also copy it into the user icon theme (~/.local/share/icons) so the taskbar and launcher follow; those files outlive the package and are not written under Snap",
        type: "string",
        applyMode: "live",
        deprecated: "use tray.icon instead",
      },
      appIconType: {
        default: "default",
        describe: "Type of tray icon to be used",
        type: "string",
        choices: ["default", "light", "dark"],
        applyMode: "restart",
        deprecated: "use tray.iconType instead",
      },
      appTitle: {
        default: "Microsoft Outlook",
        describe: "A text to be suffixed with page title",
        type: "string",
        applyMode: "restart",
        deprecated: "use app.title instead",
      },
      alwaysOnTop: {
        default: true,
        describe: "Keep the pop-out window always on top of other windows.",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use window.alwaysOnTop instead",
      },
      authServerWhitelist: {
        default: "*",
        describe: "Set auth-server-whitelist value",
        type: "string",
        applyMode: "restart",
        deprecated: "use auth.serverWhitelist instead",
      },
      chromeUserAgent: {
        default: `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${process.versions.chrome} Safari/537.36`,
        describe: "Google Chrome User Agent",
        type: "string",
        applyMode: "restart",
        deprecated: "use platform.chromeUserAgent instead",
      },
      customCACertsFingerprints: {
        default: [],
        describe:
          "Array of custom CA Certs Fingerprints to allow SSL unrecognized signer or self signed certificate",
        type: "array",
        applyMode: "restart",
        deprecated: "use auth.customCACertificateFingerprints instead",
      },
      customCSSLocation: {
        default: "",
        describe: "custom CSS styles file location",
        type: "string",
        applyMode: "restart",
        deprecated: "use appearance.cssLocation instead",
      },
      class: {
        default: null,
        describe: "A custom value for the WM_CLASS property",
        type: "string",
        applyMode: "restart",
        deprecated: "use window.class instead",
      },
      cacheManagement: {
        default: {
          enabled: false,
          maxCacheSizeMB: 600,
          cacheCheckIntervalMs: 3600000,
        },
        describe:
          "Cache management configuration to prevent daily logout issues",
        type: "object",
        fields: {
          "enabled": {
            type: "boolean",
            describe:
              "Enable automatic cache management to prevent daily logout issues.",
          },
          "maxCacheSizeMB": {
            type: "number",
            describe: "Maximum cache size in MB before cleanup runs.",
          },
          "cacheCheckIntervalMs": {
            type: "number",
            describe: "How often the cache size is checked, in milliseconds.",
          },
        },
        applyMode: "restart",
      },
      clearStorageData: {
        default: null,
        describe:
          "Flag to clear storage data. Expects an object of the type https://www.electronjs.org/docs/latest/api/session#sesclearstoragedataoptions",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use storage.clearData instead",
      },
      clientCertPath: {
        default: "",
        describe:
          "Custom Client Certs for corporate authentication (certificate must be in pkcs12 format)",
        type: "string",
        applyMode: "restart",
        deprecated: "use auth.clientCertificate.path instead",
      },
      clientCertPassword: {
        default: "",
        describe:
          "Custom Client Certs password for corporate authentication (certificate must be in pkcs12 format)",
        type: "string",
        applyMode: "restart",
        deprecated: "use auth.clientCertificate.password instead",
      },
      closeAppOnCross: {
        default: false,
        describe: "Close the app when clicking the close (X) cross",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use window.closeOnCross instead",
      },
      defaultNotificationUrgency: {
        default: "normal",
        describe: "Default urgency for new notifications (low/normal/critical)",
        type: "string",
        choices: ["low", "normal", "critical"],
        applyMode: "live",
        deprecated: "use notifications.urgency instead",
      },
      defaultURLHandler: {
        default: "",
        describe: "Default application to be used to open the HTTP URLs",
        type: "string",
        applyMode: "restart",
        deprecated: "use urlHandling.defaultHandler instead",
      },
      disableGpu: {
        default: false,
        describe:
          "A flag to disable GPU and hardware acceleration (can be useful if the window remains blank)",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use performance.disableGpu instead",
      },
      download: {
        default: {
          enabled: false,
          notifyOnDownloadComplete: true,
          showProgressBar: true,
          showTitlePrefix: true,
          saveDirectory: "",
          alwaysAskWhereToSave: false,
          openWhenDone: false,
        },
        describe:
          "Download manager configuration. enabled: master switch for the entire feature, defaults to false while the feature is in early development — set true to opt in. notifyOnDownloadComplete: show a system notification when a file download finishes (click opens the containing folder). showProgressBar: drive the taskbar progress bar and KDE JobView / Unity LauncherEntry signals while downloads are in flight. showTitlePrefix: also prefix the window title with [N%] as a portable fallback for environments where the other progress signals aren't rendered; set to false to keep the title untouched when KDE / Ubuntu already show progress elsewhere. saveDirectory: absolute path to always save allowed downloads into without prompting (empty string uses the OS default download directory). alwaysAskWhereToSave: show the native Save As dialog for every download (takes precedence over saveDirectory). openWhenDone: open each completed download in the OS default handler; only documents and media (PDF, text, modern Office and OpenDocument files, images, audio, video) are opened, other file types stay in the download folder. When a download is interrupted by a Microsoft 365 / SharePoint / tenant policy the failure notification explains the likely cause and clicking it opens the file's link in your browser. All sub-flags only take effect when enabled is true.",
        type: "object",
        fields: {
          "enabled": {
            type: "boolean",
            describe:
              "Master switch for the download feedback feature; sub-flags only take effect when this is true.",
          },
          "notifyOnDownloadComplete": {
            type: "boolean",
            describe:
              "Show a system notification when a file download finishes (click opens the containing folder).",
          },
          "showProgressBar": {
            type: "boolean",
            describe:
              "Drive the taskbar progress bar and KDE JobView / Unity LauncherEntry signals while downloads are in flight.",
          },
          "showTitlePrefix": {
            type: "boolean",
            describe:
              "Prefix the main window title with download progress as a portable fallback where other progress signals are not rendered.",
          },
          // saveDirectory / alwaysAskWhereToSave / openWhenDone are documented
          // in the option's `describe` above rather than as per-leaf entries —
          // their boolean shape duplicates the media.fields block and trips
          // SonarCloud's copy-paste detector on new code.
        },
        applyMode: "restart",
      },
      disableNotifications: {
        default: false,
        describe: "A flag to disable all notifications",
        type: "boolean",
        applyMode: "live",
        deprecated: "use notifications.enabled instead",
      },
      disableNotificationSound: {
        default: false,
        describe: "Disable notification sound",
        type: "boolean",
        applyMode: "live",
        deprecated: "use notifications.sound.enabled instead",
      },
      disableNotificationWindowFlash: {
        default: false,
        describe:
          "A flag indicates whether to disable window flashing when there is a notification",
        type: "boolean",
        applyMode: "live",
        deprecated: "use notifications.windowFlash instead",
      },
      notifications: {
        default: {
          timeoutType: "default",
          electron: {
            clickAction: "show",
          },
          // Inverted renames (ADR-025): each default is the negation of its
          // flat disable* default, so an untouched config behaves the same.
          enabled: true,
          sound: {
            enabled: true,
          },
          windowFlash: true,
          badgeCountEnabled: true,
          method: "web",
          urgency: "normal",
        },
        describe:
          "Notification behaviour. timeoutType: how long notifications stay in the system notification center (Linux/Windows only). Choices: `default` (auto-clear per system policy) or `never` (persist until the user dismisses, useful on GNOME and other desktops that auto-remove notifications). Mirrors Electron's Notification timeoutType. May not be honoured by every notification daemon. electron.clickAction: what clicking a notification does when notificationMethod is `electron`. Choices: `show` (reveal the window and let Outlook open the item the notification came from, the default), `restore` (also un-minimise and focus, which helps on GNOME where a plain show does not raise the window) or `none` (do nothing, and do not open the item either). enabled, sound, windowFlash, badgeCountEnabled, method and urgency replace the deprecated disableNotifications, disableNotificationSound, disableNotificationWindowFlash, disableBadgeCount, notificationMethod and defaultNotificationUrgency options; the disable* booleans are inverted, so `disableNotifications: true` becomes `enabled: false`.",
        type: "object",
        fields: {
          "timeoutType": {
            type: "string",
            describe:
              "How long notifications stay in the system notification center (Linux/Windows only); may not be honoured by every notification daemon.",
            choices: ["default", "never"],
          },
          "electron.clickAction": {
            type: "string",
            describe:
              "What clicking an Electron notification does (notificationMethod `electron` only): `show` reveals the window and lets Outlook open the item the notification came from (default), `restore` also un-minimises and focuses it (helps on GNOME), `none` does nothing at all.",
            choices: ["show", "restore", "none"],
          },
          "enabled": {
            type: "boolean",
            describe: "Show notifications; set false to disable all notifications",
          },
          "sound.enabled": {
            type: "boolean",
            describe: "Play the notification sound",
          },
          "windowFlash": {
            type: "boolean",
            describe: "Flash the window when there is a notification",
          },
          "badgeCountEnabled": {
            type: "boolean",
            describe: "Show the badge counter on the taskbar/dock icon",
          },
          "method": {
            type: "string",
            describe: "Notification method to be used by the application (web/electron/custom)",
            choices: ["web", "electron", "custom"],
          },
          "urgency": {
            type: "string",
            describe: "Default urgency for new notifications (low/normal/critical)",
            choices: ["low", "normal", "critical"],
          },
        },
        applyMode: "restart",
      },
      disableBadgeCount: {
        default: false,
        describe:
          "A flag indicates whether to disable the badge counter on the taskbar/dock icon",
        type: "boolean",
        applyMode: "live",
        deprecated: "use notifications.badgeCountEnabled instead",
      },
      disableGlobalShortcuts: {
        default: [],
        describe:
          "Array of global shortcuts to disable while the app is in focus. See https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators for available accelerators to use",
        type: "array",
        applyMode: "restart",
        deprecated: "use shortcuts.disableWhileFocused instead",
      },
      globalShortcuts: {
        default: [],
        describe:
          "Global keyboard shortcuts that work system-wide. Disabled by default (opt-in). See configuration docs for details and limitations",
        type: "array",
        applyMode: "restart",
        deprecated: "use shortcuts.global instead",
      },
      electronCLIFlags: {
        default: [],
        describe: "Electron CLI flags",
        type: "array",
        applyMode: "restart",
        deprecated: "use performance.electronCLIFlags instead",
      },
      emulateWinChromiumPlatform: {
        default: false,
        describe:
          "Use windows platform information in chromium. This is helpful if MFA app does not support Linux.",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use platform.emulateWindowsChromium instead",
      },
      frame: {
        default: true,
        describe: "Specify false to create a Frameless Window. Default is true",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use window.frame instead",
      },
      logConfig: {
        default: {
          transports: {
            console: {
              level: "info",
            },
            file: {
              level: false,
            },
            ipc: {
              level: false,
            },
          },
        },
        describe:
          "Electron-log configuration. See logger.js for configurable values. To disable it provide a Falsy value.",
        type: "object",
        fields: {
          "transports.console.level": {
            type: "string|boolean",
            describe:
              "electron-log level for the console transport (error/warn/info/verbose/debug/silly); set to false to disable console logging.",
          },
          "transports.file.level": {
            type: "string|boolean",
            describe:
              "electron-log level for the file transport (error/warn/info/verbose/debug/silly); false (the default) disables file logging.",
          },
          "transports.ipc.level": {
            type: "string|boolean",
            describe:
              "electron-log level for the IPC transport (error/warn/info/verbose/debug/silly); false (the default) disables forwarding main-process logs to renderer DevTools.",
          },
        },
        applyMode: "restart",
      },
      menubar: {
        default: "auto",
        describe: "A value controls the menu bar behaviour",
        type: "string",
        choices: ["auto", "visible", "hidden"],
        applyMode: "restart",
        deprecated: "use window.menubar instead",
      },
      minimized: {
        default: false,
        describe: "Start the application minimized",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use window.minimized instead",
      },
      minimizeOnClose: {
        default: false,
        describe:
          "Minimize the window when clicking the close (X) cross instead of hiding it to the tray (ignored when closeAppOnCross is true)",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use window.minimizeOnClose instead",
      },
      notificationMethod: {
        default: "web",
        describe:
          "Notification method to be used by the application (web/electron/custom)",
        type: "string",
        choices: ["web", "electron", "custom"],
        applyMode: "restart",
        deprecated: "use notifications.method instead",
      },
      customNotification: {
        default: {
          toastDuration: 5000,
          width: 360,
          height: 110,
          position: "bottomRight",
          margin: 0,
          backgroundColor: "#2D2D2D",
          hoverBackgroundColor: "#3A3A3A",
          titleColor: "#FFFFFF",
          textColor: "#D1D1D1",
          titleFontSize: 14,
          bodyFontSize: 13,
        },
        describe:
          "Custom in-app notification system configuration",
        type: "object",
        fields: {
          "toastDuration": {
            type: "number",
            describe:
              "Time in milliseconds before a custom toast notification auto-dismisses.",
          },
          "width": {
            type: "number",
            describe: "Toast width in pixels (200 to 1000).",
          },
          "height": {
            type: "number",
            describe:
              "Toast height in pixels (80 to 600). A taller toast shows more lines of the message.",
          },
          "position": {
            type: "string",
            choices: ["bottomRight", "topRight", "bottomLeft", "topLeft"],
            describe: "Screen corner the toast appears in.",
          },
          "margin": {
            type: "number",
            describe:
              "Gap in pixels between the toast and the screen edges (0 to 500). Raise it if the toast covers a panel or dock.",
          },
          "backgroundColor": {
            type: "string",
            describe: "Toast background, any CSS colour (e.g. \"#5B5FC7\").",
          },
          "hoverBackgroundColor": {
            type: "string",
            describe: "Toast background while the pointer is over it, any CSS colour.",
          },
          "titleColor": {
            type: "string",
            describe: "Title text colour, any CSS colour.",
          },
          "textColor": {
            type: "string",
            describe: "Message text colour, any CSS colour.",
          },
          "titleFontSize": {
            type: "number",
            describe: "Title font size in pixels (8 to 40).",
          },
          "bodyFontSize": {
            type: "number",
            describe: "Message font size in pixels (8 to 40).",
          },
        },
        applyMode: "restart",
      },
      partition: {
        default: "persist:outlook-4-linux",
        describe: "BrowserWindow webpreferences partition",
        type: "string",
        applyMode: "restart",
        deprecated: "use app.partition instead",
      },
      proxyServer: {
        default: null,
        describe: "Proxy Server with format address:port",
        type: "string",
        applyMode: "restart",
        deprecated: "use network.proxyServer instead",
      },
      network: {
        default: {
          disableQuic: true,
          proxyServer: null,
        },
        describe:
          "Network configuration. " +
          "disableQuic: Append Chromium's --disable-quic switch at startup. Defaults to true to work around issue #2518 " +
          "(concurrent SharePoint downloads abort with ERR_QUIC_PROTOCOL_ERROR on the shared QUIC session). Set to false " +
          "to re-enable QUIC if a future Chromium release fixes the underlying transport bug. " +
          "proxyServer: proxy server with format address:port, replacing the deprecated proxyServer option.",
        type: "object",
        fields: {
          "disableQuic": {
            type: "boolean",
            describe:
              "Append Chromium's --disable-quic switch at startup to work around QUIC protocol errors (issue #2518).",
          },
          "proxyServer": {
            type: "string",
            describe: "Proxy Server with format address:port",
          },
        },
        applyMode: "restart",
      },
      spellCheckerLanguages: {
        default: [],
        describe:
          "Array of languages to use with Electron's spell checker (experimental)",
        type: "array",
        applyMode: "restart",
        deprecated: "use platform.spellCheckerLanguages instead",
      },
      ssoBasicAuthUser: {
        default: "",
        describe: "User to use for SSO basic auth.",
        type: "string",
        applyMode: "restart",
        deprecated: "use auth.basic.user instead",
      },
      ssoBasicAuthPasswordCommand: {
        default: "",
        describe: "Command to execute to retrieve password for SSO basic auth.",
        type: "string",
        applyMode: "restart",
        deprecated: "use auth.basic.passwordCommand instead",
      },
      trayIconEnabled: {
        default: true,
        describe: "Enable tray icon",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use tray.enabled instead",
      },
      url: {
        default: "https://outlook.office.com/mail/",
        describe: "Microsoft Outlook URL",
        type: "string",
        applyMode: "restart",
        deprecated: "use app.url instead",
      },
      useMutationTitleLogic: {
        default: true,
        describe: "Use MutationObserver to update counter from title",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use tray.useMutationTitleLogic instead",
      },
      watchConfigFile: {
        default: false,
        describe: "Watch for changes in the config file and reload the app",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use development.watchConfigFile instead",
      },
      webDebug: {
        default: false,
        describe: "Enable debug at start",
        type: "boolean",
        applyMode: "restart",
        deprecated: "use development.webDebug instead",
      },
      media: {
        default: {
          macPerformanceMode: true,
        },
        describe:
          "Media and rendering settings. macPerformanceMode: on macOS, force-enable native hardware/rendering optimizations (Metal ANGLE, GPU rasterization) at startup; defaults to true, set false to opt out without disabling the GPU entirely.",
        type: "object",
        fields: {
          "macPerformanceMode": {
            type: "boolean",
            describe:
              "On macOS, force-enable native hardware/rendering optimizations (Metal ANGLE, GPU rasterization) at startup; set false to opt out without disabling the GPU entirely.",
          },
        },
        applyMode: "restart",
      },
      auth: {
        default: {
          intune: {
            enabled: false,
            user: "",
          },
          webauthn: {
            enabled: false,
            debug: false,
            extraOrigins: [],
            backend: "fido2",
            browserPath: "",
          },
          allowLoopbackFor: [],
          reauthRecovery: {
            enabled: false,
          },
          clientCertificate: {
            pinDialog: {
              enabled: false,
            },
            path: "",
            password: "",
          },
          serverWhitelist: "*",
          basic: {
            user: "",
            passwordCommand: "",
            hosts: [],
          },
          customCACertificateFingerprints: [],
          webLogin: {
            user: "",
            passwordCommand: "",
            extraHosts: [],
            autoSubmit: false,
            verifyMethod: "",
          },
          keepMsalCacheEncryptionCookie: {
            enabled: true,
            days: 400
          }
        },
        describe: "Authentication configuration. auth.allowLoopbackFor lists exact https sign-in origins (e.g. https://yourorg.okta.com for Okta FastPass) allowed to reach apps on this machine over localhost; it grants only that permission and is empty by default. auth.webauthn.enabled turns on hardware security key support on Linux (requires fido2-tools). auth.webauthn.debug enables verbose diagnostic logs, intended for beta testers only. auth.webauthn.extraOrigins adds exact https sign-in origins allowed to use hardware keys, for federated tenants whose FIDO2 prompt is served off the Microsoft login hosts. auth.webauthn.backend 'browser' (experimental) hands sign-in requests to a real Chrome, Edge, Chromium, Brave or Vivaldi instead of fido2-tools, which reaches a passkey on a phone (QR code); auth.webauthn.browserPath picks the browser. auth.reauthRecovery.enabled opts into in-app re-authentication recovery and is off by default. When on, a reliable MSAL InteractionRequired signal from Outlook or the Microsoft login pages automatically clears stale auth state and reloads to force a fresh interactive login, and a Microsoft login popup opened within an hour of such a signal is intercepted to recover in-app instead of opening externally; login popups from healthy flows (initial sign-in, consent and step-up prompts, adding an account) are never diverted. With multiAccount.enabled this is per profile: a failure in one profile clears and reloads only that profile. auth.clientCertificate.pinDialog.enabled (Linux only) shows a PIN dialog for smartcard / PKCS#11 client certificates and is off by default. auth.webLogin.* pre-fills the Microsoft/federated web sign-in page so you don't retype credentials each launch: auth.webLogin.user pre-fills the email/account field, auth.webLogin.passwordCommand runs a shell command (e.g. 'pass show outlook') and pre-fills its first stdout line into the password field (the app stores no secret), auth.webLogin.autoSubmit clicks through the steps, auth.webLogin.verifyMethod clicks the matching option on the MFA 'Verify your identity' page (e.g. 'Text'), and auth.webLogin.extraHosts adds login hosts beyond the Microsoft defaults. All off/empty by default. auth.keepMsalCacheEncryptionCookie keeps the MSAL cache encryption cookie across restarts. Distinct from auth.basic.*, which drive the native HTTP Basic/NTLM dialog, not the web form. auth.serverWhitelist, auth.basic.user, auth.basic.passwordCommand, auth.clientCertificate.path, auth.clientCertificate.password and auth.customCACertificateFingerprints replace the deprecated authServerWhitelist, ssoBasicAuthUser, ssoBasicAuthPasswordCommand, clientCertPath, clientCertPassword and customCACertsFingerprints options.",
        type: "object",
        fields: {
          "intune.enabled": {
            type: "boolean",
            describe: "Enable Single-Sign-On using Microsoft Intune.",
          },
          "intune.user": {
            type: "string",
            describe: "User (e-mail) to use for Intune SSO.",
          },
          "webauthn.enabled": {
            type: "boolean",
            describe:
              "Enable FIDO2 hardware security key support for WebAuthn authentication on Linux (requires fido2-tools).",
          },
          "webauthn.debug": {
            type: "boolean",
            describe:
              "Enable verbose WebAuthn diagnostic logging, intended for beta testers troubleshooting key registration.",
          },
          "webauthn.backend": {
            type: "string",
            choices: ["fido2", "browser"],
            describe:
              "Which backend answers security key and passkey requests on Linux: 'fido2' (default, USB keys through fido2-tools) or 'browser' (experimental: a real Chrome, Edge, Chromium, Brave or Vivaldi window opens for the request, with a throwaway profile, and shows its own dialog, including the QR code for a passkey on a phone; sign-in only, passkeys are registered in a browser).",
          },
          "webauthn.browserPath": {
            type: "string",
            describe:
              "Browser for auth.webauthn.backend 'browser': an absolute path or a command on PATH. Empty (default) = the first of google-chrome-stable, google-chrome, microsoft-edge-stable, microsoft-edge, chromium, chromium-browser, brave-browser, vivaldi-stable, vivaldi found on PATH.",
          },
          "webauthn.extraOrigins": {
            type: "array",
            describe:
              "Extra sign-in origins allowed to use hardware security keys, in addition to the built-in Microsoft login origins (https://login.microsoftonline.com, https://login.microsoft.com, https://login.live.com). Add your federated IdP origin if the FIDO2 prompt happens off the Microsoft hosts. Exact https origins only: scheme, host and, where the IdP is not on 443, its port (e.g. 'https://sso.example.com' or 'https://sso.example.com:8443'). Wildcards, paths and http entries are ignored.",
          },
          "allowLoopbackFor": {
            type: "array",
            describe:
              "Exact https sign-in origins allowed to reach apps on this machine over localhost (Chromium local network access), e.g. https://yourorg.okta.com for Okta FastPass talking to Okta Verify. Grants only that permission, never camera, microphone, notifications or opening other apps. Empty by default (denied). Wildcards, paths and plaintext http are ignored.",
          },
          "reauthRecovery.enabled": {
            type: "boolean",
            describe:
              "Opt into in-app recovery from stale sessions by intercepting the stale 'sign in again' login popup and recovering in-app. With multiAccount.enabled, recovery acts only on the profile whose session failed.",
          },
          "clientCertificate.pinDialog.enabled": {
            type: "boolean",
            describe:
              "Show a PIN dialog for smartcard / PKCS#11 client certificates on Linux (issue #2639); off by default. Has no effect on macOS or Windows, which provide native PIN prompts.",
          },
          "clientCertificate.path": {
            type: "string",
            describe: "Custom Client Certs for corporate authentication (certificate must be in pkcs12 format)",
          },
          "clientCertificate.password": {
            type: "string",
            describe: "Custom Client Certs password for corporate authentication (certificate must be in pkcs12 format)",
          },
          "serverWhitelist": {
            type: "string",
            describe: "Set auth-server-whitelist value",
          },
          "basic.user": {
            type: "string",
            describe: "User to use for SSO basic auth.",
          },
          "basic.passwordCommand": {
            type: "string",
            describe: "Command to execute to retrieve password for SSO basic auth.",
          },
          "basic.hosts": {
            type: "array",
            describe:
              "Hostnames (or parent domains) allowed to receive the basic auth credentials or the login dialog, for example your ADFS host. Empty answers any HTTPS server that asks. Proxy challenges are always answered, and cleartext HTTP servers never are.",
          },
          "customCACertificateFingerprints": {
            type: "array",
            describe: "Array of custom CA Certs Fingerprints to allow SSL unrecognized signer or self signed certificate",
          },
          "webLogin.user": {
            type: "string",
            describe:
              "Email/username pre-filled into the account field of the web sign-in page when it is empty. Empty disables it.",
          },
          "webLogin.passwordCommand": {
            type: "string",
            describe:
              "Command whose first stdout line is pre-filled into the web sign-in password field. Runs in a shell; use your own password manager (e.g. 'pass show outlook'). Empty disables it. The app stores no secret.",
          },
          "webLogin.extraHosts": {
            type: "array",
            describe:
              "Extra hostnames (or parent domains) to treat as sign-in pages, in addition to the built-in Microsoft login hosts (login.microsoftonline.com, login.microsoft.com, login.live.com). Add your federated IdP host if sign-in happens off the Microsoft hosts.",
          },
          "webLogin.autoSubmit": {
            type: "boolean",
            describe:
              "Automatically advance the web sign-in: click Next after the email and Sign in after the password. Off by default so you review and submit yourself.",
          },
          "webLogin.verifyMethod": {
            type: "string",
            describe:
              "On the 'Verify your identity' (MFA) page, click the option whose label starts with this text, e.g. 'Text' for SMS. Empty disables it. Best-effort text match against the Microsoft method list.",
          },
          "keepMsalCacheEncryptionCookie.enabled": {
            type: "boolean",
            describe: "Sets an expiration date for the 'msal.cache.encryption' cookie to keep it after restarts (issue #2681); on by default. Set to false to keep the cookie session-scoped, at the cost of signing in again after every restart"
          },
          "keepMsalCacheEncryptionCookie.days": {
            type: "number",
            describe: "Sets the amount of days the 'msal.cache.encryption' cookie should be kept; defaults to 400"
          },
        },
        applyMode: "restart",
      },
      multiAccount: {
        default: {
          enabled: false,
        },
        describe:
          "Multi-account profile switcher configuration (see ADR-020). enabled: opt-in flag for the single-window multi-tenant switcher. Mutually exclusive with auth.intune.enabled; when both are true a startup warning is logged and multi-account is disabled for the session.",
        type: "object",
        fields: {
          "enabled": {
            type: "boolean",
            describe:
              "Opt-in flag for the single-window multi-account profile switcher; mutually exclusive with auth.intune.enabled.",
          },
        },
        applyMode: "restart",
      },
      wayland: {
        default: {
          xwaylandOptimizations: false,
        },
        describe: "Wayland display server configuration. xwaylandOptimizations: keeps GPU composition enabled when running under XWayland (by default it is disabled on Wayland to prevent blank windows)",
        type: "object",
        fields: {
          "xwaylandOptimizations": {
            type: "boolean",
            describe:
              "Keep GPU composition enabled when running under XWayland.",
          },
        },
        applyMode: "restart",
      },
      shortcuts: {
        default: {
          global: [],
          disableWhileFocused: [],
        },
        describe:
          "Keyboard shortcut configuration. " +
          "global: global keyboard shortcuts that work system-wide, disabled by default (opt-in). " +
          "disableWhileFocused: global shortcuts to disable while the app is in focus. " +
          "Replaces the deprecated globalShortcuts and disableGlobalShortcuts options.",
        type: "object",
        fields: {
          "global": {
            type: "array",
            describe:
              "Global keyboard shortcuts that work system-wide. Disabled by default (opt-in). See configuration docs for details and limitations",
          },
          "disableWhileFocused": {
            type: "array",
            describe:
              "Array of global shortcuts to disable while the app is in focus. See https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators for available accelerators to use",
          },
        },
        applyMode: "restart",
      },
      storage: {
        default: {
          clearData: null,
        },
        describe:
          "Storage configuration. " +
          "clearData: flag to clear storage data, expects an object of the type " +
          "https://www.electronjs.org/docs/latest/api/session#sesclearstoragedataoptions. " +
          "Replaces the deprecated clearStorageData option.",
        type: "object",
        fields: {
          "clearData": {
            // Union because the value is either a flag (clear everything) or a
            // clearStorageDataOptions object; both work, only the warn-only
            // validator reads this. The deprecated flat clearStorageData keeps
            // its plain "boolean" because that one IS handed to yargs, and an
            // unrecognised type string silently disables boolean CLI parsing:
            // --clearStorageData would yield null instead of true.
            type: "boolean|object",
            describe:
              "Flag to clear storage data. Expects an object of the type https://www.electronjs.org/docs/latest/api/session#sesclearstoragedataoptions",
          },
        },
        applyMode: "restart",
      },
      urlHandling: {
        default: {
          defaultHandler: "",
          navigationLock: {
            enabled: false,
            extraOrigins: [],
          },
        },
        describe:
          "How the app hands URLs to the desktop. Replaces the deprecated defaultURLHandler option. urlHandling.navigationLock keeps the Outlook window on the sites you trust: with enabled set to true, a navigation or redirect to any other site is blocked and a dialog names it; while it is off, such a navigation is only noted once in the log.",
        type: "object",
        fields: {
          "defaultHandler": {
            type: "string",
            describe: "Default application to be used to open the HTTP URLs",
          },
          "navigationLock.enabled": {
            type: "boolean",
            describe:
              "Block the Outlook window, and each multi-account profile view, from navigating to or being redirected to a site outside the trusted ones: Outlook, the Microsoft sign-in hosts, your configured URL and profile URLs, the origins in navigationLock.extraOrigins and auth.webauthn.extraOrigins, and the hosts in auth.webLogin.extraHosts. A dialog names each blocked site. Off by default; while off, the first navigation to each such site is only noted in the log.",
          },
          "navigationLock.extraOrigins": {
            type: "array",
            describe:
              "Extra sign-in origins the navigation lock lets the Outlook window reach, for example your federated identity provider. Exact https origins only: scheme, host and, where the site is not on 443, its port (e.g. 'https://sso.example.com'). Wildcards, paths and http entries are ignored. Only used when navigationLock.enabled is true.",
          },
        },
        applyMode: "restart",
      },
      appearance: {
        default: {
          cssLocation: "",
        },
        describe:
          "Custom CSS configuration. Replaces the deprecated customCSSLocation option.",
        type: "object",
        fields: {
          "cssLocation": {
            type: "string",
            describe: "custom CSS styles file location",
          },
        },
        applyMode: "restart",
      },
      platform: {
        default: {
          // Same template literal as the flat chromeUserAgent above, not a
          // copy of its evaluated value: process.versions.chrome is undefined
          // outside Electron, so a frozen string would ship Chrome/undefined.
          chromeUserAgent: `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${process.versions.chrome} Safari/537.36`,
          emulateWindowsChromium: false,
          spellCheckerLanguages: [],
        },
        describe:
          "Platform emulation and OS integration configuration. Replaces the deprecated chromeUserAgent, emulateWinChromiumPlatform and spellCheckerLanguages options.",
        type: "object",
        fields: {
          "chromeUserAgent": {
            type: "string",
            describe: "Google Chrome User Agent",
          },
          "emulateWindowsChromium": {
            type: "boolean",
            describe: "Use windows platform information in chromium. This is helpful if MFA app does not support Linux.",
          },
          "spellCheckerLanguages": {
            type: "array",
            describe: "Array of languages to use with Electron's spell checker (experimental)",
          },
        },
        applyMode: "restart",
      },
      app: {
        default: {
          title: "Microsoft Outlook",
          url: "https://outlook.office.com/mail/",
          partition: "persist:outlook-4-linux",
        },
        describe:
          "Core application identity and the Outlook URL it loads. Replaces the deprecated appTitle, url and partition options.",
        type: "object",
        fields: {
          "title": {
            type: "string",
            describe: "Window title suffix: replaces the trailing 'Outlook' in the page title when changed from the default, and is used as the tray tooltip",
          },
          "url": {
            type: "string",
            describe: "Microsoft Outlook URL",
          },
          "partition": {
            type: "string",
            describe: "BrowserWindow webpreferences partition",
          },
        },
        applyMode: "restart",
      },
      window: {
        default: {
          frame: true,
          menubar: "auto",
          minimized: false,
          closeOnCross: false,
          minimizeOnClose: false,
          alwaysOnTop: true,
          class: null,
        },
        describe:
          "Main window geometry, decoration and close behaviour. Replaces the deprecated frame, menubar, minimized, closeAppOnCross, minimizeOnClose, alwaysOnTop and class options.",
        type: "object",
        fields: {
          "frame": {
            type: "boolean",
            describe: "Specify false to create a Frameless Window. Default is true",
          },
          "menubar": {
            type: "string",
            choices: ["auto", "visible", "hidden"],
            describe: "A value controls the menu bar behaviour",
          },
          "minimized": {
            type: "boolean",
            describe: "Start the application minimized",
          },
          "closeOnCross": {
            type: "boolean",
            describe: "Close the app when clicking the close (X) cross",
          },
          "minimizeOnClose": {
            type: "boolean",
            describe: "Minimize the window when clicking the close (X) cross instead of hiding it to the tray (ignored when closeAppOnCross is true)",
          },
          "alwaysOnTop": {
            type: "boolean",
            describe: "Keep the pop-out window always on top of other windows.",
          },
          "class": {
            type: "string",
            describe: "A custom value for the WM_CLASS property",
          },
        },
        applyMode: "restart",
      },
      tray: {
        default: {
          enabled: true,
          icon: "",
          iconType: "default",
          useMutationTitleLogic: true,
        },
        describe:
          "Tray icon configuration. Replaces the deprecated trayIconEnabled, appIcon, appIconType and useMutationTitleLogic options.",
        type: "object",
        fields: {
          "enabled": {
            type: "boolean",
            describe: "Enable tray icon",
          },
          "icon": {
            type: "string",
            describe: "Custom app icon (PNG) for the tray, the window icon on Windows and Linux, and the dock on macOS. Also settable from the App Icon menu, which on Linux can also copy it into the user icon theme (~/.local/share/icons) so the taskbar and launcher follow; those files outlive the package and are not written under Snap",
          },
          "iconType": {
            type: "string",
            choices: ["default", "light", "dark"],
            describe: "Type of tray icon to be used",
          },
          "useMutationTitleLogic": {
            type: "boolean",
            describe: "Use MutationObserver to update counter from title",
          },
        },
        applyMode: "restart",
      },
      performance: {
        default: {
          disableGpu: false,
          electronCLIFlags: [],
        },
        describe:
          "GPU and Chromium startup flag configuration. Replaces the deprecated disableGpu and electronCLIFlags options.",
        type: "object",
        fields: {
          "disableGpu": {
            type: "boolean",
            describe: "A flag to disable GPU and hardware acceleration (can be useful if the window remains blank)",
          },
          "electronCLIFlags": {
            type: "array",
            describe: "Electron CLI flags",
          },
        },
        applyMode: "restart",
      },
      development: {
        default: {
          webDebug: false,
          watchConfigFile: false,
        },
        describe:
          "Debugging and development aids. Replaces the deprecated webDebug and watchConfigFile options.",
        type: "object",
        fields: {
          "webDebug": {
            type: "boolean",
            describe: "Enable debug at start",
          },
          "watchConfigFile": {
            type: "boolean",
            describe: "Watch for changes in the config file and reload the app",
          },
        },
        applyMode: "restart",
      },
};
