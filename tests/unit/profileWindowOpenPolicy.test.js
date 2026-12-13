'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert');
const {
  createProfileWindowOpenHandler,
  installProfileWindowOpenHandler,
} = require('../../app/mainAppWindow/profileWindowOpenPolicy');

// ADR-020 Phase 2: window-open policy for profile views and their
// descendants. Outlook for Linux keeps only the auth-popup interception;
// upstream's Teams meeting deep-link and Picture-in-Picture branches are gone.

const LOGIN = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize?x=1';

describe('createProfileWindowOpenHandler', () => {
  it("leaves everything on Electron's default allow without an interceptor", () => {
    const handler = createProfileWindowOpenHandler();
    for (const url of [
      'https://example.com/doc',
      'about:blank',
      'about:blank#blocked',
      'https://login.microsoftonline.com/common/oauth2',
      'https://login.microsoftonline.us/common/oauth2',
      'https://adfs.example.org/adfs/ls/',
      'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc',
    ]) {
      assert.deepStrictEqual(handler({ url }), { action: 'allow' }, url);
    }
  });

  it('tolerates malformed details', () => {
    const asked = [];
    const handler = createProfileWindowOpenHandler({
      interceptAuthPopup: (url) => {
        asked.push(url);
        return false;
      },
    });
    assert.deepStrictEqual(handler({}), { action: 'allow' });
    assert.deepStrictEqual(handler(null), { action: 'allow' });
    assert.deepStrictEqual(handler({ url: 42 }), { action: 'allow' });
    assert.deepStrictEqual(asked, ['', '', '']);
  });
});

describe('createProfileWindowOpenHandler auth-popup interception', () => {
  it('denies a popup the interceptor takes and allows one it declines', () => {
    const asked = [];
    let take = true;
    const handler = createProfileWindowOpenHandler({
      interceptAuthPopup: (url) => {
        asked.push(url);
        return take;
      },
    });
    assert.deepStrictEqual(handler({ url: LOGIN }), { action: 'deny' });
    take = false;
    assert.deepStrictEqual(handler({ url: LOGIN }), { action: 'allow' });
    assert.deepStrictEqual(asked, [LOGIN, LOGIN]);
  });
});

describe('installProfileWindowOpenHandler', () => {
  function fakeTarget() {
    return {
      handler: null,
      setWindowOpenHandler(fn) {
        this.handler = fn;
      },
    };
  }

  it('passes the interceptor through', () => {
    const target = fakeTarget();
    installProfileWindowOpenHandler(target, { interceptAuthPopup: () => true });
    assert.deepStrictEqual(target.handler({ url: LOGIN }), { action: 'deny' });
  });

  it('installs the default allow policy without an interceptor', () => {
    const target = fakeTarget();
    installProfileWindowOpenHandler(target);
    assert.deepStrictEqual(target.handler({ url: LOGIN }), { action: 'allow' });
  });

  it('ignores the upstream deep-link fields it still accepts', () => {
    const target = fakeTarget();
    let loaded = 0;
    let activated = 0;
    const view = { loadURL: () => { loaded++; return Promise.resolve(); }, isDestroyed: () => false };
    installProfileWindowOpenHandler(target, {
      config: { meetupJoinRegEx: '^https://teams\\.microsoft\\.com/l/meetup-join/' },
      loadTargetWebContents: view,
      activate: () => { activated++; },
      allowsLoad: () => true,
    });
    assert.deepStrictEqual(
      target.handler({ url: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc' }),
      { action: 'allow' }
    );
    assert.strictEqual(loaded, 0);
    assert.strictEqual(activated, 0);
  });
});
