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
 * Everything else stays on Electron's default `allow` — i.e. exactly what
 * profile views do today. The root window's remaining handling (ordinary
 * links → external browser with a Ctrl+click in-app override) is NOT ported,
 * deliberately: the Ctrl override reads input state tracked only on the root
 * window, and porting it piecemeal regresses profile views (links that open
 * in-app today would go external with no in-app escape hatch, stranding
 * sign-in). An about:blank login popup is not intercepted either: in a
 * profile view it opens as a real window the user can sign in from, unlike
 * the root window's, which dies in a hidden window.
 *
 * Outlook for Linux drops upstream's Teams-only branches here (meeting deep
 * links matching `meetupJoinRegEx` and the Document Picture-in-Picture popup).
 *
 * Pure (no Electron imports): `installProfileWindowOpenHandler` is the thin
 * binder that targets a real webContents.
 */

function createProfileWindowOpenHandler({ interceptAuthPopup } = {}) {
  return (details) => {
    const url = typeof details?.url === "string" ? details.url : "";
    if (interceptAuthPopup?.(url)) {
      return { action: "deny" };
    }
    return { action: "allow" };
  };
}

/**
 * Install the policy on `targetWebContents` (a profile view or one of its
 * descendants: a popup or webview guest).
 *
 * The extra fields in `deps` (`config`, `loadTargetWebContents`, `activate`,
 * `allowsLoad`) match upstream's signature, where they serve the meeting deep
 * links this fork removed; they are accepted and ignored.
 *
 * @param {Electron.WebContents} targetWebContents
 * @param {{ config?: object, loadTargetWebContents?: Electron.WebContents,
 *           activate?: () => void, allowsLoad?: (url: string) => boolean,
 *           interceptAuthPopup?: (url: string) => boolean }} deps
 */
function installProfileWindowOpenHandler(targetWebContents, { interceptAuthPopup } = {}) {
  targetWebContents.setWindowOpenHandler(
    createProfileWindowOpenHandler({ interceptAuthPopup })
  );
}

module.exports = {
  createProfileWindowOpenHandler,
  installProfileWindowOpenHandler,
};
