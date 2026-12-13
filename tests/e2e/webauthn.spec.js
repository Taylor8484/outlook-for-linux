import { test, expect } from '@playwright/test';
import { _electron as electron } from 'playwright';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test.describe("WebAuthn FIDO2 Support", () => {
  test("WebAuthn is hidden on Linux when no security-key backend will answer", async () => {
    let electronApp;
    let userDataDir;

    try {
      userDataDir = mkdtempSync(join(tmpdir(), "t4l-webauthn-test-"));

      electronApp = await electron.launch({
        args: [
          './app/index.js',
          ...(process.env.CI ? ['--no-sandbox'] : [])
        ],
        env: {
          ...process.env,
          E2E_USER_DATA_DIR: userDataDir,
        },
        timeout: 30000,
      });

      const page = await electronApp.firstWindow({ timeout: 30000 });
      // Wait for the redirect to sign-in so the checks don't race it.
      await page.waitForURL(
        (url) => {
          try { return new URL(url).hostname === "login.microsoftonline.com"; }
          catch { return false; }
        },
        { timeout: 30000 }
      );
      await page.waitForLoadState("domcontentloaded");

      // On Linux with no security-key backend (fido2-tools absent or
      // auth.webauthn.enabled off) and no key plugged in, the preload hides
      // WebAuthn from the page so Microsoft's sign-in offers another method
      // instead of hanging (app/webauthn/backendStatus.js, upstream #3245).
      // CI runners have neither, so that is what a default launch must show.
      // Elsewhere Electron's own WebAuthn API stays in place.
      const hasPKC = await page.evaluate(() => globalThis.PublicKeyCredential !== undefined);
      expect(hasPKC).toBe(process.platform !== "linux");

      // navigator.credentials stays usable for non-WebAuthn credentials.
      const hasCreate = await page.evaluate(() => typeof navigator.credentials?.create === "function");
      expect(hasCreate).toBe(true);

      const hasGet = await page.evaluate(() => typeof navigator.credentials?.get === "function");
      expect(hasGet).toBe(true);

      if (process.platform === "linux") {
        // A public-key request is refused at once rather than left pending.
        const rejection = await page.evaluate(async () => {
          try {
            await navigator.credentials.get({
              publicKey: { challenge: new Uint8Array(32), timeout: 1000 },
            });
            return "resolved";
          } catch (err) {
            return err?.name ?? "unknown";
          }
        });
        expect(rejection).toBe("NotSupportedError");
      }

    } finally {
      if (electronApp) {
        try {
          const closePromise = electronApp.close();
          const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Close timeout')), 5000)
          );
          await Promise.race([closePromise, timeoutPromise]);
        } catch {
          try {
            const pid = electronApp.process()?.pid;
            if (pid) process.kill(pid, 'SIGKILL');
          } catch {
            // Ignore kill errors
          }
        }
      }
      if (userDataDir) {
        try {
          rmSync(userDataDir, { recursive: true, force: true });
        } catch {
          // Ignore cleanup errors
        }
      }
    }
  });
});
