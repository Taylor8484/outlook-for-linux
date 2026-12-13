# Main App Window

Manages the primary BrowserWindow that hosts the Outlook web interface.

## Components

- **[index.js](index.js)**: Entry point and window lifecycle management
- **[authRecovery.js](authRecovery.js)**: In-app auth recovery (`auth.reauthRecovery.enabled`): detection, per-surface state (root window or one profile view), the mid-call prompt and the clear-and-reload. See [Auth Recovery](#auth-recovery)
- **[browserWindowManager.js](browserWindowManager.js)**: Window creation, configuration, and event handling
- **[profileViewManager.js](profileViewManager.js)**: Per-profile `WebContentsView`s for multi-account mode
- **[senderProfileMap.js](senderProfileMap.js)**: Maps a `webContents` id to the profile that owns it
- **[mailtoLink.js](mailtoLink.js)**: Converts `mailto:` links into Outlook compose deep links
- **[msalCookiePersistence.js](msalCookiePersistence.js)**: Promotes the `msal.cache.encryption` session cookie to a persistent one so sign-in survives restarts. Installed once per session on the root window and on every multi-account profile view
- **[hiddenAuthWindow.js](hiddenAuthWindow.js)**: The hidden child window that carries the silent token refresh requests Outlook makes from about:blank popups. Closes on first paint, a main-frame load failure, a rejected load or a 30 second timeout, cancels any download it starts, and logs only error codes, never the URL
- **[authRecovery.js](authRecovery.js)**: Opt-in, per-surface auth recovery (see below)

## Responsibilities

- Window state management (minimize, maximize, close)
- Web contents configuration and security settings
- Integration with Outlook web interface
- Loading Outlook URLs passed on the command line

## Command-Line URLs and `mailto:` Links

`processArgs` picks the first `https` argument on an Outlook web app host
(`outlook.office.com`, `outlook.office365.com`, `outlook.cloud.microsoft`,
`outlook.live.com`, or a subdomain of one) and loads it into the window, both
at startup and when a second instance forwards its arguments through
`onAppSecondInstance`.

A `mailto:` argument is converted by [mailtoLink.js](mailtoLink.js) into an
Outlook compose deep link (`/mail/deeplink/compose` with `to`, `cc`, `bcc`,
`subject` and `body`) on the configured Outlook host, and opened in a separate
compose window that shares the main session partition. The Linux packages
declare `x-scheme-handler/mailto`, so the app can be chosen as the default
email handler (`xdg-mime default outlook-for-linux.desktop
x-scheme-handler/mailto`); it never makes itself the default. There is no other
custom protocol handler.

## Auth Recovery

`authRecovery.js` holds the opt-in in-app recovery (`auth.reauthRecovery.enabled`):
a trusted MSAL `InteractionRequired` signal clears the session's auth
localStorage keys and auth cookies and reloads it; a worker `UPR:` error only
feeds the login-popup correlation. `index.js` only wires it. The module was
written for Teams and can also hold a recovery while a call is active;
Outlook has no calls, so the wiring reports none and recovery always runs
after its delay.

State is kept per **surface**: the root window (Profile 0, and the only
surface without multi-account) or one multi-account profile view. Cooldown,
failure-signal timestamp, popup dedupe and the queued recovery all belong to
one surface, and recovery clears and reloads only that surface's webContents
and session.

- **Attribution.** The root window's and every profile view's
  `console-message` feed detection directly. The `window-error` and
  `unhandled-rejection` IPC handlers in `app/index.js` pass `event.sender`
  through `notifyRendererError`, mapped with `ProfileViewManager.resolveProfileId`.
  A popup belongs to the profile that opened it (it shares that profile's
  partition). A sender no profile owns (the switcher pill, a dialog, a popup
  of the root window before Profile 0 exists) is dropped, never credited to
  another profile. Without multi-account every renderer belongs to the root
  window.
- **Reload.** Recovery runs 5 s after a signal (the next tick after a banner
  click) and after an async clean. A rejected reload (ERR_ABORTED from a
  superseding navigation, or ERR_FAILED when the navigation lock cancels a
  redirect) is logged by code only and never reaches the process-wide
  unhandled-rejection handler.
- **Login popups.** The root window's about:blank and direct login popups
  (`onBeforeRequestHandler`, `onNewWindow`) correlate with and recover the
  root window. A profile view's direct login popup goes through
  `profileWindowOpenPolicy.js` and is taken only when that profile has a
  recent failure signal; it recovers that profile. A profile view's
  about:blank login popup is left alone: it opens as a real window the user
  can sign in from.
- **Persisted signal.** Only the root window persists its failure signal
  (`authRecovery.lastFailureSignalAt` in the settings store). Profile views
  keep theirs in memory, since a popup they do not intercept still signs in
  inside the app. A removed profile, or a view that destroyed its own
  webContents, takes its state with it. Profile names and ids are never
  logged.
- **Cookie hygiene (always on).** Expired auth cookies are cleaned from
  the root window's session before Outlook loads, from each profile view's
  session as the view is created (`ProfileViewManager`'s trailing
  `onViewCreated` constructor argument; the first load does not wait for it,
  since Chromium never sends an expired cookie), and from every live session
  after a resume from sleep. The resume cleans run concurrently, and one that
  fails is logged by error code and does not stop the others.
