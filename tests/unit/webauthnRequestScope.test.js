'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert');
const { hasSubframeAtOrigin, resolveRpId } = require('../../app/webauthn/requestScope');

const MS = 'https://login.microsoftonline.com';
const ALLOWED = new Set([MS, 'https://login.microsoft.com', 'https://login.live.com', 'https://sso.corp.example.com:8443']);

describe('WebAuthn request scope - relying party ID', () => {
	it('defaults an empty ID to the host of the origin', () => {
		for (const empty of ['', undefined, null]) {
			assert.strictEqual(resolveRpId(empty, MS, ALLOWED), 'login.microsoftonline.com');
		}
	});

	it('accepts the host itself and a parent domain of it', () => {
		assert.strictEqual(resolveRpId('login.microsoftonline.com', MS, ALLOWED), 'login.microsoftonline.com');
		assert.strictEqual(resolveRpId('microsoftonline.com', MS, ALLOWED), 'microsoftonline.com');
		assert.strictEqual(resolveRpId('Corp.Example.com', 'https://sso.corp.example.com:8443', ALLOWED), 'corp.example.com');
	});

	it('accepts the host of another allowlisted origin (related origins)', () => {
		assert.strictEqual(resolveRpId('login.microsoft.com', MS, ALLOWED), 'login.microsoft.com');
		assert.strictEqual(resolveRpId('sso.corp.example.com', MS, ALLOWED), 'sso.corp.example.com');
	});

	it('refuses an unrelated site, a look-alike and a bare suffix', () => {
		for (const rpId of ['github.com', 'evilmicrosoftonline.com', 'notlogin.microsoftonline.com', 'com', '.com', 'microsoftonline.com.', 'corp.example.com.evil.test']) {
			assert.strictEqual(resolveRpId(rpId, MS, ALLOWED), null, rpId);
		}
	});

	it('refuses a parent domain of another allowlisted origin', () => {
		// Only the exact hosts on the allowlist are shared between origins.
		assert.strictEqual(resolveRpId('corp.example.com', MS, ALLOWED), null);
	});

	it('refuses values that are not strings and origins that do not parse', () => {
		assert.strictEqual(resolveRpId(42, MS, ALLOWED), null);
		assert.strictEqual(resolveRpId({ toString: () => 'login.microsoft.com' }, MS, ALLOWED), null);
		assert.strictEqual(resolveRpId('login.microsoft.com', 'not a url', ALLOWED), null);
	});
});

describe('WebAuthn request scope - relayed frame', () => {
	const frameTree = (origin, ...subframes) => {
		const sender = { origin };
		sender.framesInSubtree = [sender, ...subframes.map((o) => ({ origin: o }))];
		return sender;
	};

	it('finds a subframe at the reported origin', () => {
		assert.strictEqual(hasSubframeAtOrigin(frameTree(MS, 'https://ads.example', 'https://login.live.com'), 'https://login.live.com'), true);
	});

	it('does not count the sender itself or an absent origin', () => {
		assert.strictEqual(hasSubframeAtOrigin(frameTree(MS), MS), false);
		assert.strictEqual(hasSubframeAtOrigin(frameTree(MS, 'https://ads.example'), 'https://login.live.com'), false);
	});

	it('refuses when the frame tree cannot be read', () => {
		assert.strictEqual(hasSubframeAtOrigin(null, MS), false);
		assert.strictEqual(hasSubframeAtOrigin({ origin: MS }, MS), false);
		const disposed = { get framesInSubtree() { throw new Error('Render frame was disposed'); } };
		assert.strictEqual(hasSubframeAtOrigin(disposed, MS), false);
		const sender = { origin: MS };
		sender.framesInSubtree = [sender, { get origin() { throw new Error('gone'); } }];
		assert.strictEqual(hasSubframeAtOrigin(sender, 'https://login.live.com'), false);
	});
});
