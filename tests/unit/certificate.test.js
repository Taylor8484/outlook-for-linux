'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { X509Certificate } = require('node:crypto');
const {
	onAppCertificateError,
	installCertificateVerifyProc,
	isIssuedByAllowlistedAuthority,
} = require('../../app/certificate/index');

const NOW_IN_SECONDS = Date.now() / 1000;
const ONE_YEAR_IN_SECONDS = 365 * 24 * 60 * 60;
const FIXTURES = join(__dirname, 'fixtures', 'certificate');

// Real certificates (valid for 100 years), because the chain is verified
// cryptographically. ca signed leaf-localhost, leaf-other-host and
// intermediate; intermediate signed leaf-via-intermediate. fake-ca has the
// subject of ca but another key and signed forged-leaf, which is what an
// interceptor holding only the CA's public certificate can produce.
// leaf-via-leaf was signed by leaf-other-host, which is not a CA.
function createCert(name, issuerCert = null) {
	const data = readFileSync(join(FIXTURES, `${name}.pem`), 'utf8');
	const hex = new X509Certificate(data).fingerprint256.replaceAll(':', '');
	const cert = {
		data,
		fingerprint: 'sha256/' + Buffer.from(hex, 'hex').toString('base64'),
		validStart: NOW_IN_SECONDS - ONE_YEAR_IN_SECONDS,
		validExpiry: NOW_IN_SECONDS + ONE_YEAR_IN_SECONDS,
	};
	cert.issuerCert = issuerCert ?? cert; // self-referencing = root
	return cert;
}

function expire(cert) {
	cert.validExpiry = NOW_IN_SECONDS - 1;
	return cert;
}

const fingerprintOf = (name) => createCert(name).fingerprint;
const CA_FP = fingerprintOf('ca');
const HOST_URL = 'https://localhost/';

function createArg(overrides = {}) {
	const event = { preventDefault: () => {} };
	let callbackValue = null;
	return {
		arg: {
			error: 'net::ERR_CERT_AUTHORITY_INVALID',
			certificate: createCert('leaf-localhost', createCert('ca')),
			url: HOST_URL,
			config: { customCACertsFingerprints: [] },
			event,
			callback: (val) => { callbackValue = val; },
			...overrides,
		},
		getCallbackValue: () => callbackValue,
		event,
	};
}

describe('Certificate validation - fingerprint matching', () => {
	it('accepts a certificate issued by an allowlisted authority', () => {
		const { arg, getCallbackValue } = createArg({ config: { customCACertsFingerprints: [CA_FP] } });
		onAppCertificateError(arg);
		assert.strictEqual(getCallbackValue(), true);
	});

	it('rejects certificate when fingerprint is not in allowlist', () => {
		const { arg, getCallbackValue } = createArg({ config: { customCACertsFingerprints: ['sha256/other'] } });
		onAppCertificateError(arg);
		assert.strictEqual(getCallbackValue(), false);
	});

	function collectErrors(overrides) {
		const messages = [];
		const originalError = console.error;
		console.error = (...args) => {
			messages.push(args.join(' '));
		};
		try {
			const { arg, getCallbackValue } = createArg(overrides);
			onAppCertificateError(arg);
			assert.strictEqual(getCallbackValue(), false);
		} finally {
			console.error = originalError;
		}
		return messages.join('\n');
	}

	it('names auth.customCACertificateFingerprints in the untrusted CA log message', () => {
		const logged = collectErrors({ config: { customCACertsFingerprints: [] } });
		assert.match(logged, /auth\.customCACertificateFingerprints/);
		assert.ok(logged.includes(CA_FP));
	});

	it('gives no fingerprint hint for a chain that fails its own signatures', () => {
		const logged = collectErrors({
			certificate: createCert('forged-leaf', createCert('ca')),
			config: { customCACertsFingerprints: [] },
		});
		assert.doesNotMatch(logged, /add the following fingerprint/);
	});

	it('calls preventDefault when accepting', () => {
		let preventDefaultCalled = false;
		const { arg } = createArg({ config: { customCACertsFingerprints: [CA_FP] } });
		arg.event.preventDefault = () => { preventDefaultCalled = true; };
		onAppCertificateError(arg);
		assert.strictEqual(preventDefaultCalled, true);
	});

	it('rejects a forged chain with the allowlisted authority appended', () => {
		const { arg, getCallbackValue } = createArg({
			certificate: createCert('forged-leaf', createCert('ca')),
			config: { customCACertsFingerprints: [CA_FP] },
		});
		onAppCertificateError(arg);
		assert.strictEqual(getCallbackValue(), false);
	});

	it('rejects a genuine certificate presented for another host', () => {
		const { arg, getCallbackValue } = createArg({
			certificate: createCert('leaf-other-host', createCert('ca')),
			config: { customCACertsFingerprints: [CA_FP] },
		});
		onAppCertificateError(arg);
		assert.strictEqual(getCallbackValue(), false);
	});
});

describe('Certificate validation - chain verification', () => {
	const allow = [CA_FP];

	it('accepts a leaf signed by the allowlisted root', () => {
		assert.strictEqual(isIssuedByAllowlistedAuthority(createCert('leaf-localhost', createCert('ca')), allow, 'localhost'), true);
	});

	it('accepts a leaf reached through a CA intermediate', () => {
		const chain = createCert('leaf-via-intermediate', createCert('intermediate', createCert('ca')));
		assert.strictEqual(isIssuedByAllowlistedAuthority(chain, allow, 'localhost'), true);
	});

	it('accepts an allowlisted intermediate when the root is absent', () => {
		const intermediate = createCert('intermediate');
		delete intermediate.issuerCert;
		const chain = createCert('leaf-via-intermediate', intermediate);
		assert.strictEqual(isIssuedByAllowlistedAuthority(chain, [intermediate.fingerprint], 'localhost'), true);
	});

	it('accepts an IP address the leaf names', () => {
		assert.strictEqual(isIssuedByAllowlistedAuthority(createCert('leaf-localhost', createCert('ca')), allow, '127.0.0.1'), true);
	});

	it('refuses a leaf signed by another key under the same issuer name', () => {
		// What an interceptor can build from the CA's public certificate alone.
		assert.strictEqual(isIssuedByAllowlistedAuthority(createCert('forged-leaf', createCert('ca')), allow, 'localhost'), false);
	});

	it('refuses a forged leaf whose reported fingerprints were swapped', () => {
		// The allowlist decision must rest on the bytes that are verified.
		const fake = createCert('fake-ca');
		fake.fingerprint = CA_FP;
		assert.strictEqual(isIssuedByAllowlistedAuthority(createCert('forged-leaf', fake), allow, 'localhost'), false);
	});

	it('refuses a leaf issued by a certificate that is not a CA', () => {
		const chain = createCert('leaf-via-leaf', createCert('leaf-other-host', createCert('ca')));
		assert.strictEqual(isIssuedByAllowlistedAuthority(chain, allow, 'localhost'), false);
	});

	it('refuses a host the leaf does not name', () => {
		assert.strictEqual(isIssuedByAllowlistedAuthority(createCert('leaf-other-host', createCert('ca')), allow, 'localhost'), false);
		assert.strictEqual(isIssuedByAllowlistedAuthority(createCert('leaf-localhost', createCert('ca')), allow, '10.0.0.1'), false);
	});

	it('refuses when the host is unknown', () => {
		for (const host of [null, undefined, '']) {
			assert.strictEqual(isIssuedByAllowlistedAuthority(createCert('leaf-localhost', createCert('ca')), allow, host), false);
		}
	});

	it('holds an allowlisted self-signed server certificate to its own host name', () => {
		const pinned = createCert('ca');
		assert.strictEqual(isIssuedByAllowlistedAuthority(pinned, allow, 'localhost'), false);
	});

	it('refuses a certificate that cannot be parsed', () => {
		const bare = { fingerprint: CA_FP, validStart: 0, validExpiry: NOW_IN_SECONDS + 10 };
		assert.strictEqual(isIssuedByAllowlistedAuthority(bare, allow, 'localhost'), false);
	});
});

function createHarness(config) {
	const sessions = [];
	const listeners = {};
	const fakeApp = { on: (event, fn) => { listeners[event] = fn; } };
	const fakeSession = { setCertificateVerifyProc: (fn) => sessions.push(fn) };
	installCertificateVerifyProc(config, fakeApp, fakeSession);
	return {
		sessions,
		emitSessionCreated: (ses) => listeners['session-created']?.(ses),
		verify: (request) => {
			let result = null;
			sessions[0](request, (value) => { result = value; });
			return result;
		},
	};
}

function createRequest(overrides = {}) {
	const request = {
		verificationResult: 'CERT_AUTHORITY_INVALID',
		errorCode: -202,
		hostname: 'localhost',
		validatedCertificate: createCert('leaf-localhost', createCert('ca')),
		...overrides,
	};
	// The presented chain matches the validated one unless a test sets it apart,
	// which is what an interception attempt does.
	request.certificate = request.certificate ?? request.validatedCertificate;
	return request;
}

describe('Certificate verify proc - installation', () => {
	it('does not install anything when no fingerprints are configured', () => {
		const { sessions } = createHarness({ customCACertsFingerprints: [] });
		assert.strictEqual(sessions.length, 0);
	});

	it('installs on the default session when fingerprints are configured', () => {
		const { sessions } = createHarness({ customCACertsFingerprints: [CA_FP] });
		assert.strictEqual(sessions.length, 1);
	});

	it('installs on sessions created later, such as profile partitions', () => {
		const harness = createHarness({ customCACertsFingerprints: [CA_FP] });
		harness.emitSessionCreated({ setCertificateVerifyProc: (fn) => harness.sessions.push(fn) });
		assert.strictEqual(harness.sessions.length, 2);
	});
});

describe('Certificate verify proc - verification', () => {
	it('accepts a certificate issued by an allowlisted authority', () => {
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		assert.strictEqual(verify(createRequest()), 0);
	});

	it('accepts on a match against an incomplete chain with no reachable root', () => {
		const intermediate = createCert('intermediate');
		delete intermediate.issuerCert;
		const { verify } = createHarness({ customCACertsFingerprints: [intermediate.fingerprint] });
		const request = createRequest({ validatedCertificate: createCert('leaf-via-intermediate', intermediate) });
		assert.strictEqual(verify(request), 0);
	});

	it('rejects an expired certificate reported as an authority error', () => {
		// Chromium ranks CERT_STATUS_AUTHORITY_INVALID above CERT_STATUS_DATE_INVALID,
		// so an untrusted and expired certificate arrives with errorCode -202.
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		const request = createRequest({ validatedCertificate: expire(createCert('leaf-localhost', createCert('ca'))) });
		assert.strictEqual(verify(request), -3);
	});

	it('rejects when an issuer in the chain has expired', () => {
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		const request = createRequest({ validatedCertificate: createCert('leaf-localhost', expire(createCert('ca'))) });
		assert.strictEqual(verify(request), -3);
	});

	it('rejects when validity dates are missing and cannot be checked', () => {
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		const leaf = createCert('leaf-localhost', createCert('ca'));
		delete leaf.validStart;
		delete leaf.validExpiry;
		assert.strictEqual(verify(createRequest({ validatedCertificate: leaf })), -3);
	});

	it('rejects a forged chain with the allowlisted authority appended', () => {
		// Once verification has failed, Electron reports both chains linked by
		// issuer name, without checking that each certificate signed the one below
		// (seen on Electron 45.6.1). Anyone able to intercept the connection can
		// append an allowlisted CA's public certificate to a chain it never issued.
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		const request = createRequest({ validatedCertificate: createCert('forged-leaf', createCert('ca')) });
		assert.strictEqual(verify(request), -3);
	});

	it('rejects a genuine certificate presented for another host', () => {
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		const request = createRequest({ validatedCertificate: createCert('leaf-other-host', createCert('ca')) });
		assert.strictEqual(verify(request), -3);
	});

	it('defers to Chromium when no fingerprint matches', () => {
		const { verify } = createHarness({ customCACertsFingerprints: ['sha256/other'] });
		assert.strictEqual(verify(createRequest()), -3);
	});

	it('defers to Chromium when verification already succeeded', () => {
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		assert.strictEqual(verify(createRequest({ verificationResult: 'OK', errorCode: 0 })), -3);
	});

	it('does not accept an expired certificate even when the issuer is allowlisted', () => {
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		const request = createRequest({ verificationResult: 'CERT_DATE_INVALID', errorCode: -201 });
		assert.strictEqual(verify(request), -3);
	});

	it('does not accept a revoked certificate even when the issuer is allowlisted', () => {
		const { verify } = createHarness({ customCACertsFingerprints: [CA_FP] });
		const request = createRequest({ verificationResult: 'CERT_REVOKED', errorCode: -206 });
		assert.strictEqual(verify(request), -3);
	});
});

describe('Certificate validation - non-authority errors', () => {
	it('rejects certificates for non-authority errors', () => {
		const { arg, getCallbackValue } = createArg({
			error: 'net::ERR_CERT_DATE_INVALID',
			config: { customCACertsFingerprints: [CA_FP] },
		});
		onAppCertificateError(arg);
		assert.strictEqual(getCallbackValue(), false);
	});

	it('rejects certificates for common name mismatch', () => {
		const { arg, getCallbackValue } = createArg({
			error: 'net::ERR_CERT_COMMON_NAME_INVALID',
		});
		onAppCertificateError(arg);
		assert.strictEqual(getCallbackValue(), false);
	});
});
