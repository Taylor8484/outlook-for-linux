/**
 * Window-open policy for profile `WebContentsView`s and their descendants
 * (ADR-020 Phase 2).
 *
 * Profile views historically installed NO `setWindowOpenHandler` at all — only
 * the root window has one (`onNewWindow` in mainAppWindow/index.js) — so every
 * `window.open()` from a profile view took Electron's default path: a bare new
 * BrowserWindow inheriting the view's partition (and, on Electron 45, no
 * preload: the popup is sandboxed and context-isolated). This policy ports
 * the ONE part of the root behaviour that is provably safe per view:
 *
 *   - A direct Microsoft login popup, only when `interceptAuthPopup` takes it:
 *     auth recovery (authRecovery.js) does so when the originating profile's
 *     own session recently reported an auth failure, recovers THAT profile
 *     and the popup is denied. Healthy-session login popups are not taken,
 *     and neither is a login host the recovery list does not know (sovereign
 *     clouds, federated IdPs): those keep the default below.
 *
 * Of what is left, only popups the app has a reason to host stay on Electron's
 * default `allow`: an about:blank popup (how the web app starts a sign-in it
 * then navigates) and a destination `isTrustedDestination` accepts, which is
 * the navigation guard's rule (Outlook, the Microsoft sign-in hosts, the
 * configured and profile URLs, and the sign-in sites the user listed). Such a
 * popup opens as a real window on the profile's partition, so the user can
 * sign in from it; a federated identity provider is reached by a redirect
 * inside that popup, not by a window of its own.
 *
 * Any other link is handed to `openExternal` and denied, as in the root
 * window: a link in a mail must not open inside the app, in a window without
 * an address bar, on the profile's session. The root window's Ctrl+click
 * in-app override is not ported, since it reads input state tracked only on
 * the root window. Without `isTrustedDestination` the policy keeps the old
 * allow-everything behaviour, so a caller has to opt in to both halves.
 *
 * Outlook for Linux drops upstream's Teams-only branches here (meeting deep
 * links matching `meetupJoinRegEx` and the Document Picture-in-Picture popup).
 *
 * Pure (no Electron imports): `installProfileWindowOpenHandler` is the thin
 * binder that targets a real webContents.
 */

function createProfileWindowOpenHandler({ interceptAuthPopup, isTrustedDestination, openExternal } = {}) {
  return (details) => {
    const url = typeof details?.url === "string" ? details.url : "";
    if (interceptAuthPopup?.(url)) {
      return { action: "deny" };
    }
    if (typeof isTrustedDestination !== "function") {
      return { action: "allow" };
    }
    if (url === "" || url === "about:blank" || url === "about:blank#blocked") {
      return { action: "allow" };
    }
    try {
      if (isTrustedDestination(url) === true) {
        return { action: "allow" };
      }
    } catch {
      // A rule that fails counts as untrusted.
    }
    try {
      openExternal?.(url);
    } catch {
      // The link is refused either way.
    }
    return { action: "deny" };
  };
}

/**
 * Install the policy on `targetWebContents` (a profile view or one of its
 * descendants: a popup or webview guest).
 *
 * The extra fields in `deps` (`config`, `loadTargetWebContents`, `activate`,
 * `allowsLoad`) match upstream's signature, where they serve the meeting deep
 * links this fork removed; they are accepted and ignored.
 * `isTrustedDestination` decides which popups open in the app, and
 * `openExternal` receives every other link.
 *
 * @param {Electron.WebContents} targetWebContents
 * @param {{ config?: object, loadTargetWebContents?: Electron.WebContents,
 *           activate?: () => void, allowsLoad?: (url: string) => boolean,
 *           interceptAuthPopup?: (url: string) => boolean,
 *           isTrustedDestination?: (url: string) => boolean,
 *           openExternal?: (url: string) => void }} deps
 */
function installProfileWindowOpenHandler(
  targetWebContents,
  { interceptAuthPopup, isTrustedDestination, openExternal } = {},
) {
  targetWebContents.setWindowOpenHandler(
    createProfileWindowOpenHandler({ interceptAuthPopup, isTrustedDestination, openExternal })
  );
}

module.exports = {
  createProfileWindowOpenHandler,
  installProfileWindowOpenHandler,
};
