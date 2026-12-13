
const { BrowserWindow, nativeTheme } = require("electron");
const path = require("node:path");
const webauthnBackend = require("../webauthn/backendStatus");
const windowStateKeeper = require("electron-window-state");
const {
  collectPartitionsToClear,
  clearStorageForPartitions,
} = require("../utils/storagePartitions");
const TrayIconChooser = require("../browser/tools/trayIconChooser");

const MIN_WINDOW_WIDTH = 400;
const MIN_WINDOW_HEIGHT = 300;

class BrowserWindowManager {
  constructor(properties) {
    this.config = properties.config;
    this.iconChooser = properties.iconChooser;
    // Optional: only the startup clear reads it.
    this.profilesManager = properties.profilesManager ?? null;
    this.window = null;
  }

  async createWindow() {
    const windowState = windowStateKeeper({
      defaultWidth: 0,
      defaultHeight: 0,
    });

    if (this.config.clearStorageData) {
      // Every profile owns its own partition, so clearing only the startup one
      // left each profile's cookies and tokens on disk (#2866).
      await clearStorageForPartitions(
        collectPartitionsToClear(this.config.partition, this.profilesManager),
        this.config.clearStorageData,
        "on startup"
      );
    }

    this.window = this.createNewBrowserWindow(windowState);

    windowState.manage(this.window);

    if (process.env.E2E_TESTING !== 'true') {
      this.window.eval = globalThis.eval = function () {
        throw new Error("Sorry, this app does not support window.eval().");
      };
    }

    return this.window;
  }

  /**
   * Converts an icon path to a nativeImage.
   * On Linux/KDE, the BrowserWindow icon must be a nativeImage for proper
   * display in the window list/panel (similar to tray icon fix in #2096).
   * @param {string} iconPath - Path to the icon file
   * @returns {Electron.NativeImage|undefined} The native image or undefined if no path
   */
  getIconImage(iconPath) {
    return iconPath ? TrayIconChooser.windowImage(iconPath) : undefined;
  }

  createNewBrowserWindow(windowState) {
    return new BrowserWindow({
      title: "Outlook for Linux",
      x: windowState.x,
      y: windowState.y,

      width: windowState.width,
      height: windowState.height,
      // electron-window-state accepts any positive size, so a window that was
      // saved at 1x1 came back at 1x1 with no edge left to drag (#2996).
      // Electron clamps both the restored size and later resizes to these.
      minWidth: MIN_WINDOW_WIDTH,
      minHeight: MIN_WINDOW_HEIGHT,
      backgroundColor: nativeTheme.shouldUseDarkColors ? "#292929" : "#fff",

      show: false,
      autoHideMenuBar: this.config.menubar === "auto",
      icon: this.iconChooser ? this.getIconImage(this.iconChooser.getFile()) : undefined,
      frame: this.config.frame,

      webPreferences: {
        partition: this.config.partition,
        preload: path.join(__dirname, "..", "browser", "preload.js"),
        plugins: true,
        spellcheck: true,
        webviewTag: false,
        // SECURITY: contextIsolation is off so preload.js can replace
        // window.Notification in the page's own context; compensated by IPC
        // validation (app/security/ipcValidator.js).
        contextIsolation: false,
        nodeIntegration: false,   // Secure: preload scripts don't need this
        sandbox: false,           // Required for system API access
        // Read synchronously by the preload to hide WebAuthn from the page
        // when no security-key backend will answer (backendStatus.js).
        additionalArguments: webauthnBackend.rendererArguments(this.config),
      },
    });
  }
}

module.exports = BrowserWindowManager;
