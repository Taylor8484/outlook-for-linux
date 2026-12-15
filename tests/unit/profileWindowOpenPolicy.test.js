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
  it("leaves everything on Electron's default allow without a trust rule", () => {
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

describe('createProfileWindowOpenHandler link handling', () => {
  const TRUSTED = new Set(['https://login.microsoftonline.com/common/oauth2', 'https://outlook.office.com/mail/']);
  function policy() {
    const opened = [];
    const handler = createProfileWindowOpenHandler({
      isTrustedDestination: (url) => TRUSTED.has(url),
      openExternal: (url) => opened.push(url),
    });
    return { handler, opened };
  }

  it('opens sign-in and app popups, and blank popups, in the app', () => {
    const { handler, opened } = policy();
    for (const url of [...TRUSTED, 'about:blank', 'about:blank#blocked', '']) {
      assert.deepStrictEqual(handler({ url }), { action: 'allow' }, url);
    }
    assert.deepStrictEqual(opened, []);
  });

  it('sends any other link to the browser and denies the popup', () => {
    const { handler, opened } = policy();
    const links = ['https://example.com/doc', 'https://evil.example/login.microsoftonline.com', 'file:///etc/passwd', 'about:blank?x'];
    for (const url of links) {
      assert.deepStrictEqual(handler({ url }), { action: 'deny' }, url);
    }
    assert.deepStrictEqual(opened, links);
  });

  it('denies when the trust rule or the browser hand-off throws', () => {
    const throwingRule = createProfileWindowOpenHandler({ isTrustedDestination: () => { throw new Error('x'); } });
    assert.deepStrictEqual(throwingRule({ url: 'https://example.com/' }), { action: 'deny' });
    const throwingOpen = createProfileWindowOpenHandler({
      isTrustedDestination: () => false,
      openExternal: () => { throw new Error('x'); },
    });
    assert.deepStrictEqual(throwingOpen({ url: 'https://example.com/' }), { action: 'deny' });
  });

  it('lets auth recovery take a popup before the trust rule is asked', () => {
    const asked = [];
    const handler = createProfileWindowOpenHandler({
      interceptAuthPopup: () => true,
      isTrustedDestination: (url) => { asked.push(url); return true; },
    });
    assert.deepStrictEqual(handler({ url: LOGIN }), { action: 'deny' });
    assert.deepStrictEqual(asked, []);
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

  it('passes the trust rule and the browser hand-off through', () => {
    const target = fakeTarget();
    const opened = [];
    installProfileWindowOpenHandler(target, { isTrustedDestination: () => false, openExternal: (url) => opened.push(url) });
    assert.deepStrictEqual(target.handler({ url: 'https://example.com/' }), { action: 'deny' });
    assert.deepStrictEqual(opened, ['https://example.com/']);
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
