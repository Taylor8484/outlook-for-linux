# Helpers

This directory contains various utility functions and helper modules used across different parts of the application. These functions are designed to perform common tasks, encapsulate reusable logic, and simplify code in other modules.
`index.js` exposes `HTTPHelper` (URL joining).

`teamsHosts.js` is the one place that names the Outlook and Microsoft sign-in host lists. It keeps upstream's file and identifier names (`TEAMS_HOSTS`, `isTeamsHost`, ...) so teams-for-linux merges stay tractable; here a "Teams host" means a host the Outlook web app is served from (`outlook.office.com`, `outlook.office365.com`, `outlook.cloud.microsoft`, `outlook.live.com`). It exports `isTeamsHost(hostname)`, `stripMcasSuffix(hostname)`, the `TEAMS_HOSTS` and `SIGN_IN_HOSTS` lists and the matchers built on them: whether a hostname is one of those hosts, an immediate subdomain of one, or its `.mcas.ms`, `.mcas-gov.us` or `.mcas-gov.ms` (Defender for Cloud Apps) proxy. It has no Node or Electron dependency, so both the main process (`mainAppWindow/`, `webauthn/`, `ssoPasswordPrefill/`) and the preload script use it.

`externalUrl.js` exports `isSafeExternalUrl(url)` and `schemeOf(url)`: the list of URL schemes the app will hand to the operating system for a page (web, mail, phone, SIP and `msteams:` links, so a Teams meeting link in a mail opens the system's Teams client). Both the new-window link handler in `mainAppWindow/index.js` and the permission handlers in `security/permissions.js` use it, so the two paths cannot drift apart.

`nativeListener.js` exports `addNativeListener(target, type, handler)`. It captures the native `addEventListener` when `browser/preload.js` loads, before any page script runs, so browser tools can register listeners that page script cannot intercept by patching `EventTarget.prototype` ([ADR-035](../../docs-site/docs/development/adr/035-renderer-trust-boundary.md)).
