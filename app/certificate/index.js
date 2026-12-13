const { X509Certificate } = require("node:crypto");
const net = require("node:net");

/**
 * Handles certificate validation errors for corporate environments with custom CAs.
 * This allows Teams to work in enterprise networks with self-signed or custom
 * certificate authorities by checking against a user-configured whitelist.
 *
 * @param {Object} arg - Certificate error details
 * @param {string} arg.error - The certificate error type
 * @param {Electron.Certificate} arg.certificate - The failing certificate
 * @param {Object} arg.config - App configuration containing auth.customCACertificateFingerprints
 * @param {Electron.Event} arg.event - The certificate error event
 * @param {Function} arg.callback - Callback to accept/reject the certificate
 */
exports.onAppCertificateError = function onAppCertificateError(arg) {
  if (arg.error === "net::ERR_CERT_AUTHORITY_INVALID") {
    const fingerprints = arg.config.customCACertsFingerprints || [];
    // The chain is checked here, link by link: Electron links the certificates
    // the server sent by issuer name only, so a matching fingerprint somewhere
    // above the leaf says nothing about who signed the leaf.
    if (isIssuedByAllowlistedAuthority(arg.certificate, fingerprints, hostnameOf(arg.url))) {
      arg.event.preventDefault();
      arg.callback(true);
    } else {
      console.error("[CERT] Certificate authority not in allowlist for request");
      // Only for a chain that could become acceptable: a hint to trust a chain
      // that fails its own signatures or names another host would help an
      // interceptor more than the user.
      const unknownIssuerCert = getCertIssuer(arg.certificate);
      if (isIssuedByAllowlistedAuthority(arg.certificate, [unknownIssuerCert.fingerprint], hostnameOf(arg.url))) {
        console.error(
          "[CERT] To trust this certificate, add the following fingerprint to auth.customCACertificateFingerprints in config: " +
            unknownIssuerCert.fingerprint
        );
      }
      arg.callback(false);
    }
  } else {
    console.error("An unexpected SSL error has occurred: " + arg.error);
    arg.callback(false);
  }
};

// net::ERR_CERT_AUTHORITY_INVALID, the only failure we are willing to override.
// A revoked certificate reports ERR_CERT_REVOKED instead, which ranks higher in
// Chromium's MapCertStatusToNetError, so it never reaches the accept path.
const ERR_CERT_AUTHORITY_INVALID = -202;

// Special values accepted by the setCertificateVerifyProc callback.
const VERIFY_ACCEPT = 0;
const VERIFY_USE_CHROMIUM_RESULT = -3;

/**
 * Installs a session-level certificate verify proc so `customCACertsFingerprints`
 * also applies to connections that never surface a certificate error to a window.
 *
 * The `certificate-error` event only fires when a page load reports the error, so
 * behind a proxy that intercepts every TLS connection the allowlist never got a
 * chance to act (issue #2762). This proc runs on every server certificate
 * verification instead.
 *
 * Nothing is installed when no fingerprints are configured, so the default
 * behaviour is untouched. When a fingerprint is configured we still defer to
 * Chromium for anything that is not an untrusted-authority failure, so this can
 * only ever accept a certificate the user explicitly allowlisted.
 *
 * Accepting overrides Chromium's whole verification for that connection, and
 * Chromium reports only its most serious error, so everything it would have
 * checked below the authority error has to be checked here: the signatures along
 * the chain, the validity dates and the host name (isIssuedByAllowlistedAuthority).
 * Known limitation: name constraints, path length, key usage and revocation are
 * not checked. Trusting the CA through the NSS database keeps all of
 * Chromium's verification and remains the stricter option; see
 * docs-site/docs/certificate.md.
 *
 * @param {Object} config - App configuration containing customCACertsFingerprints
 * @param {Electron.App} app - Electron app, used to catch sessions as they are created
 * @param {Electron.Session} defaultSession - Session that may already exist
 */
exports.installCertificateVerifyProc = function installCertificateVerifyProc(
  config,
  app,
  defaultSession,
) {
  const fingerprints = config.customCACertsFingerprints || [];
  if (fingerprints.length === 0) {
    return;
  }

  // This proc runs per handshake, and behind an intercepting proxy a misconfigured
  // fingerprint fails every one of them. Report each outcome once so a persistent
  // misconfiguration is still visible without flooding the log.
  let warnedOutOfDate = false;
  let warnedNotInAllowlist = false;
  let warnedNotIssued = false;

  const verifyProc = (request, callback) => {
    if (request.verificationResult === "OK") {
      callback(VERIFY_USE_CHROMIUM_RESULT);
      return;
    }

    if (!isUntrustedAuthority(request)) {
      callback(VERIFY_USE_CHROMIUM_RESULT);
      return;
    }

    // Neither chain Electron reports is proof of anything once verification
    // has failed: both are linked by issuer name, so anyone able to intercept
    // the connection can append an allowlisted CA's public certificate to a
    // chain it never issued. The signatures are checked here instead.
    const chain = getChain(request.validatedCertificate);

    if (chain.some((cert) => fingerprints.includes(cert.fingerprint))) {
      // Chromium reports only the most serious error, and CERT_STATUS_DATE_INVALID
      // ranks below CERT_STATUS_AUTHORITY_INVALID (net/cert/cert_status_flags.cc),
      // so an untrusted *and* expired certificate arrives here as -202. Check the
      // validity window ourselves rather than letting the expiry pass unnoticed.
      if (!chain.every(isCurrentlyValid)) {
        if (!warnedOutOfDate) {
          warnedOutOfDate = true;
          console.error("[CERT] Allowlisted authority presented an out-of-date certificate");
        }
        callback(VERIFY_USE_CHROMIUM_RESULT);
        return;
      }
      if (!isIssuedByAllowlistedAuthority(request.validatedCertificate, fingerprints, request.hostname)) {
        if (!warnedNotIssued) {
          warnedNotIssued = true;
          console.error(
            "[CERT] Refused a certificate that names an allowlisted authority but was not issued by it for this host",
          );
        }
        callback(VERIFY_USE_CHROMIUM_RESULT);
        return;
      }
      console.debug("[CERT] Accepting allowlisted certificate authority");
      callback(VERIFY_ACCEPT);
      return;
    }

    if (!warnedNotInAllowlist) {
      warnedNotInAllowlist = true;
      console.warn("[CERT] Certificate authority not in allowlist for request");
    }
    callback(VERIFY_USE_CHROMIUM_RESULT);
  };

  const applyTo = (targetSession) => {
    try {
      targetSession.setCertificateVerifyProc(verifyProc);
    } catch (error) {
      console.error("[CERT] Could not install certificate verify proc", {
        message: error.message,
      });
    }
  };

  if (defaultSession) {
    applyTo(defaultSession);
  }
  // Profile partitions get their own session, so catch them as they appear.
  app.on("session-created", applyTo);

  console.info("[CERT] Custom CA allowlist active", { count: fingerprints.length });
};

/**
 * Whether a failed verification was caused by an untrusted issuing authority.
 * @param {Object} request - setCertificateVerifyProc request
 * @returns {boolean}
 */
function isUntrustedAuthority(request) {
  return (
    request.errorCode === ERR_CERT_AUTHORITY_INVALID ||
    (typeof request.verificationResult === "string" &&
      request.verificationResult.includes("CERT_AUTHORITY_INVALID"))
  );
}

/**
 * Collects every certificate in a chain.
 *
 * The entries are linked by issuer name only, so a fingerprint found here is a
 * claim, not proof: isIssuedByAllowlistedAuthority checks the signatures. Any
 * entry may be allowlisted, not just the root, because an intercepting proxy
 * often serves an incomplete chain in which the root is absent.
 *
 * @param {Electron.Certificate} cert - Leaf certificate
 * @returns {Electron.Certificate[]} Certificates, leaf first
 */
function getChain(cert) {
  const chain = [];
  let current = cert;
  while (current) {
    chain.push(current);
    current = current.issuerCert === current ? null : current.issuerCert;
  }
  return chain;
}

/**
 * Whether a certificate's validity window covers the current time. Returns false
 * when the dates are missing, so an unverifiable certificate is never accepted.
 * @param {Electron.Certificate} cert
 * @returns {boolean}
 */
function isCurrentlyValid(cert) {
  const nowInSeconds = Date.now() / 1000;
  return (
    typeof cert.validStart === "number" &&
    typeof cert.validExpiry === "number" &&
    nowInSeconds >= cert.validStart &&
    nowInSeconds <= cert.validExpiry
  );
}

/**
 * Recursively traverses the certificate chain to find the root issuer.
 * This is necessary because certificates can have intermediate CAs,
 * and we need to validate against the actual root certificate authority.
 *
 * @param {Electron.Certificate} cert - Certificate to examine
 * @returns {Electron.Certificate} The root issuer certificate
 */
function getCertIssuer(cert) {
  if ("issuerCert" in cert && cert.issuerCert === cert) {
    return cert;
  }
  if ("issuerCert" in cert) {
    return getCertIssuer(cert.issuerCert);
  }
  return cert;
}

/**
 * Host name of a URL, without the brackets of an IPv6 literal.
 * @param {string} url
 * @returns {string|null}
 */
function hostnameOf(url) {
  try {
    return new URL(url).hostname.replace(/^\[|\]$/g, "");
  } catch {
    return null;
  }
}

function toX509(cert) {
  return new X509Certificate(cert.data);
}

function namesHost(leaf, hostname) {
  if (typeof hostname !== "string" || hostname === "") return false;
  return net.isIP(hostname) !== 0
    ? leaf.checkIP(hostname) !== undefined
    : leaf.checkHost(hostname) !== undefined;
}

/**
 * Whether a server certificate was really issued, for this host, by a
 * certificate the user allowlisted.
 *
 * Walks from the leaf to the nearest allowlisted certificate and requires at
 * every step that the upper certificate's key signed the lower one. Every
 * certificate on that path must be within its validity dates, every one
 * between the leaf and the allowlisted certificate must be a CA, and the leaf
 * must name the host. An allowlisted leaf (a pinned self-signed server
 * certificate) has no path to check but must still name the host. Anything
 * that cannot be parsed or checked is refused.
 *
 * @param {Electron.Certificate} leafCert - leaf of a chain linked by issuerCert
 * @param {string[]} fingerprints - allowlisted `sha256/<base64>` fingerprints
 * @param {string|null} hostname - host the connection is for
 * @returns {boolean}
 */
function isIssuedByAllowlistedAuthority(leafCert, fingerprints, hostname) {
  try {
    const chain = getChain(leafCert);
    const anchorIndex = chain.findIndex((cert) => fingerprints.includes(cert.fingerprint));
    if (anchorIndex === -1) return false;

    const path = chain.slice(0, anchorIndex + 1);
    if (!path.every(isCurrentlyValid)) return false;

    const parsed = path.map(toX509);
    // The fingerprint Electron reports is checked against the bytes, so the
    // allowlist decision rests on the certificate that is actually verified.
    const anchorFingerprint = "sha256/" + Buffer.from(parsed[anchorIndex].fingerprint256.replaceAll(":", ""), "hex").toString("base64");
    if (!fingerprints.includes(anchorFingerprint)) return false;

    for (let i = 0; i < anchorIndex; i++) {
      const issuer = parsed[i + 1];
      // The allowlisted certificate is trusted as an issuer by the user's own
      // choice; anything below it must be marked as a CA.
      if (i + 1 < anchorIndex && !issuer.ca) return false;
      if (!parsed[i].checkIssued(issuer) || !parsed[i].verify(issuer.publicKey)) return false;
    }
    return namesHost(parsed[0], hostname);
  } catch {
    return false;
  }
}

exports.isIssuedByAllowlistedAuthority = isIssuedByAllowlistedAuthority;
