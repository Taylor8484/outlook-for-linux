"use strict";

// app/webauthn/requestScope.js

// Checks on what a WebAuthn request asks the security key to sign, made in the
// main process from facts the page cannot choose. Pure (no Electron imports),
// so it is unit tested directly.

const { hasDomainSuffix } = require("../helpers/teamsHosts");

function hostOf(origin) {
  try {
    return new URL(origin).hostname;
  } catch {
    return null;
  }
}

/**
 * Whether the sender frame really has a subframe at `frameOrigin`.
 *
 * A ceremony relayed from a sign-in iframe arrives with the origin the page
 * reports for that iframe. The page's report is not evidence (script in the
 * outer page can produce a message with any origin on it), so the frame tree
 * Electron keeps for the sender is consulted instead.
 *
 * @param {{ framesInSubtree?: Array<{ origin?: string }> } | null | undefined} senderFrame
 * @param {string} frameOrigin
 * @returns {boolean}
 */
function hasSubframeAtOrigin(senderFrame, frameOrigin) {
  if (typeof frameOrigin !== "string" || !senderFrame) return false;
  let frames;
  try {
    frames = senderFrame.framesInSubtree;
  } catch {
    return false;
  }
  if (!Array.isArray(frames)) return false;
  return frames.some((frame) => {
    if (frame === senderFrame) return false;
    try {
      return frame?.origin === frameOrigin;
    } catch {
      return false; // a frame that went away while being read
    }
  });
}

/**
 * The relying party ID a request may use, or null when it may not use the one
 * it asked for.
 *
 * WebAuthn lets a page name its own host or a parent domain of it. Microsoft
 * sign-in also names one of its hosts from another (related origins), so a
 * host of any allowlisted origin is accepted too: the key still signs the
 * page's real origin, which the relying party checks. Anything else would let
 * a sign-in page probe or use credentials that belong to an unrelated site.
 * A request that names none gets the origin's host, as in a browser.
 *
 * Without the public suffix list a parent domain cannot be told from a public
 * suffix, so a single label ("com") is refused and nothing more.
 *
 * @param {unknown} requested - rpId from the request; empty means default
 * @param {string} origin - the origin the key will sign
 * @param {Iterable<string>} allowedOrigins - the WebAuthn origin allowlist
 * @returns {string|null}
 */
function resolveRpId(requested, origin, allowedOrigins) {
  const host = hostOf(origin);
  if (!host) return null;
  if (requested === undefined || requested === null || requested === "") return host;
  if (typeof requested !== "string") return null;
  const rpId = requested.toLowerCase();
  if (rpId === host) return rpId;
  if (!rpId.includes(".") || rpId.startsWith(".") || rpId.endsWith(".")) return null;
  if (hasDomainSuffix(host, rpId)) return rpId;
  for (const allowed of allowedOrigins) {
    if (hostOf(allowed) === rpId) return rpId;
  }
  return null;
}

module.exports = { hasSubframeAtOrigin, resolveRpId };
