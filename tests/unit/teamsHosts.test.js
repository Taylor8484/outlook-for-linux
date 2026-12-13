
const test = require("node:test");
const assert = require("node:assert");

const { isTeamsHost, stripMcasSuffix, TEAMS_HOSTS } = require("../../app/helpers/teamsHosts");

// Outlook for Linux keeps upstream's names: "Teams host" means a host the
// Outlook web app is served from (see the header of app/helpers/teamsHosts.js).
test("isTeamsHost accepts the Outlook hosts, one subdomain label and the MCAS proxies", () => {
  for (const host of TEAMS_HOSTS) {
    assert.strictEqual(isTeamsHost(host), true, host);
    assert.strictEqual(isTeamsHost(`eu.${host}`), true, host);

    for (const suffix of [".mcas.ms", ".mcas-gov.us", ".mcas-gov.ms"]) {
      assert.strictEqual(isTeamsHost(`${host}${suffix}`), true, `${host}${suffix}`);
      assert.strictEqual(isTeamsHost(`eu.${host}${suffix}`), true, `eu.${host}${suffix}`);
    }
  }
});

test("isTeamsHost declines look-alikes and non-strings", () => {
  for (const host of [
    "evil.com.outlook.office.com",
    "outlook.office.com.evil.com",
    "a.b.outlook.cloud.microsoft",
    "login.microsoftonline.com",
    "outlook.cloud.microsoft.mcas-gov.ms.evil.com",
    "evil.com.outlook.cloud.microsoft.mcas-gov.ms",
    "a.b.outlook.cloud.microsoft.mcas-gov.us",
    "outlook.cloud.microsoft.mcas-gov.us.evil.com",
    "outlook.cloud.microsoft.mcas-gov.ms.mcas.ms",
    // The Teams hosts are not app hosts in this fork.
    "teams.microsoft.com",
    "teams.cloud.microsoft",
    // Never the bare outlook.com suffix: it covers SafeLinks redirectors.
    "outlook.com",
    "nam12.safelinks.protection.outlook.com",
    "",
    undefined,
  ]) {
    assert.strictEqual(isTeamsHost(host), false, String(host));
  }
});

test("stripMcasSuffix removes recognized MCAS proxy suffixes", () => {
  for (const suffix of [".mcas.ms", ".mcas-gov.us", ".mcas-gov.ms"]) {
    assert.strictEqual(
      stripMcasSuffix(`outlook.cloud.microsoft${suffix}`),
      "outlook.cloud.microsoft",
    );
    assert.strictEqual(
      stripMcasSuffix(`login.microsoftonline.com${suffix}`),
      "login.microsoftonline.com",
    );
  }

  assert.strictEqual(stripMcasSuffix("outlook.cloud.microsoft"), "outlook.cloud.microsoft");
  assert.strictEqual(stripMcasSuffix("outlook.cloud.microsoft.evil.com"), "outlook.cloud.microsoft.evil.com");
  assert.strictEqual(stripMcasSuffix(undefined), undefined);
});

// ---------------------------------------------------------------------------
// Every matcher, pinned against one table. Columns, in order:
//   A isTeamsHost            B isPermissionTrustedHost   D isTeamsContentUrl
//   E isAuthLoginUrl         F isAuthCookieDomain        G isTrustedAuthSource
//   H isPrefillLoginHost
// (C, the profile navigation check, is isTeamsHost plus an https check, so it
// answers as A.) Host-form inputs are wrapped as https://<input>/ for the URL
// matchers and handed over as `new URL(...).hostname` for the hostname
// matchers. URL-form inputs (blob:, http:, ...) are passed as they are. The
// cookie matcher gets the raw input, or the hostname for URL-form inputs. The columns differ between callers
// on purpose; see the header of app/helpers/teamsHosts.js.
// ---------------------------------------------------------------------------

const {
  GOV_TEAMS_DOMAIN,
  TEAMS_STATIC_HOST,
  SIGN_IN_HOSTS,
  GOV_SIGN_IN_HOST,
  AUTH_COOKIE_DOMAINS,
  TRUSTED_AUTH_SOURCE_HOSTS,
  hasDomainSuffix,
  hasAnyDomainSuffix,
  isTeamsContentUrl,
  isAuthLoginUrl,
  isTrustedAuthSource,
  isAuthCookieDomain,
  isPermissionTrustedHost,
  isPrefillLoginHost,
} = require("../../app/helpers/teamsHosts");

const MATCHERS = ["A", "B", "D", "E", "F", "G", "H"];

// input, then the seven answers A B D E F G H
const TABLE = [
  ["outlook.office.com", "Y Y Y - Y Y -"],
  ["outlook.office365.com", "Y Y Y - Y Y -"],
  ["outlook.cloud.microsoft", "Y Y Y - Y Y -"],
  ["outlook.live.com", "Y Y Y - Y Y -"],
  ["outlook.office365.us", "- Y - - - - -"],
  ["gov.outlook.office365.us", "- Y - - - - -"],
  ["emea.outlook.office.com", "Y Y Y - Y Y -"],
  ["a.b.outlook.office.com", "- - Y - Y Y -"],
  ["outlook.office.com.mcas.ms", "Y Y Y - Y Y -"],
  ["outlook.office.com.evil.example", "- - - - - - -"],
  ["eviloutlook.office.com", "- - - - Y - -"],
  ["outlook.office.com.evil.mcas.ms", "- - - - - - -"],
  ["login.microsoftonline.com", "- Y - Y Y Y Y"],
  ["login.microsoftonline.us", "- Y - - - - -"],
  ["login.live.com", "- Y - Y Y Y Y"],
  ["teams.microsoft.com", "- - - - Y - -"],
  ["teams.cloud.microsoft", "- - - - Y - -"],
  ["outlook.com", "- - - - - - -"],
  ["nam12.safelinks.protection.outlook.com", "- - - - - - -"],
  ["tenant.sharepoint.com", "- - - - - - -"],
  ["res.cdn.office.net", "- - Y - - Y -"],
  ["https://evil.example/?x=outlook.office.com", "- - - - - - -"],
  ["https://evil.example/outlook.office.com", "- - - - - - -"],
  ["https://outlook.office.com@evil.example/", "- - - - - - -"],
  ["outlook.office.com.", "- - - - - - -"],
  ["OUTLOOK.Office.COM", "Y Y Y - - Y -"],
  ["x.y.login.live.com", "- Y - Y Y Y Y"],
  ["login.live.com.mcas.ms", "- - - Y Y Y -"],
  ["login.microsoftonline.com.mcas.ms", "- - - Y Y Y -"],
  ["outlook.office.com.mcas-gov.us", "Y Y Y - Y Y -"],
  ["evil.outlook.office.com.mcas.ms", "Y Y Y - Y Y -"],
  ["http://outlook.office.com/", "Y Y Y - Y Y -"],
  ["http://login.microsoftonline.com/x", "- Y - Y Y Y Y"],
  ["blob:https://outlook.office.com/abc", "- - - - - Y -"],
  ["blob:https://evil.example/abc", "- - - - - - -"],
  ["https://evil.example/outlook.office.com.js", "- - - - - - -"],
  ["https://login.microsoftonline.com.evil.example/a.js", "- - - - - - -"],
  ["https://outlook.office.com/mail/main.js", "Y Y Y - Y Y -"],
  ["", "- - - - - - -"],
  ["not a url", "- - - - - - -"],
  [".outlook.office.com", "Y Y Y - Y Y -"],
  [".login.microsoftonline.com.mcas.ms", "- - - Y Y Y -"],
];

const isUrlForm = (input) => /^(https?|blob|file):/.test(input);
const urlOf = (input) => (isUrlForm(input) ? input : `https://${input}/`);
const hostnameOf = (input) => {
  try {
    return new URL(urlOf(input)).hostname;
  } catch {
    return null;
  }
};

function answersFor(input) {
  const host = hostnameOf(input);
  const url = urlOf(input);
  return {
    A: host !== null && isTeamsHost(host),
    B: host !== null && isPermissionTrustedHost(host),
    D: isTeamsContentUrl(url),
    E: isAuthLoginUrl(url),
    F: isAuthCookieDomain(isUrlForm(input) ? (host ?? "") : input),
    G: isTrustedAuthSource(url),
    H: host !== null && isPrefillLoginHost(host),
  };
}

test("every matcher answers as the table says", () => {
  for (const [input, expected] of TABLE) {
    const answers = answersFor(input);
    const got = MATCHERS.map((m) => (answers[m] ? "Y" : "-")).join(" ");
    assert.strictEqual(got, expected, JSON.stringify(input));
  }
});

test("the lists keep the members each purpose names", () => {
  assert.deepStrictEqual(TEAMS_HOSTS, [
    "outlook.office.com",
    "outlook.office365.com",
    "outlook.cloud.microsoft",
    "outlook.live.com",
  ]);
  assert.strictEqual(GOV_TEAMS_DOMAIN, "outlook.office365.us");
  assert.strictEqual(TEAMS_STATIC_HOST, "res.cdn.office.net");
  assert.deepStrictEqual(SIGN_IN_HOSTS, ["login.microsoftonline.com", "login.microsoft.com", "login.live.com"]);
  assert.strictEqual(GOV_SIGN_IN_HOST, "login.microsoftonline.us");
  assert.deepStrictEqual(TRUSTED_AUTH_SOURCE_HOSTS, [
    "outlook.office.com",
    "outlook.office365.com",
    "outlook.cloud.microsoft",
    "outlook.live.com",
    "res.cdn.office.net",
    "login.microsoftonline.com",
    "login.live.com",
  ]);
  assert.deepStrictEqual(AUTH_COOKIE_DOMAINS, [
    "login.microsoftonline.com",
    "login.microsoft.com",
    "cloud.microsoft",
    "microsoft.com",
    "office.com",
    "office365.com",
    "live.com",
    "microsoftonline.com",
  ]);
  // No app list may contain the bare outlook.com suffix (SafeLinks).
  for (const list of [TEAMS_HOSTS, TRUSTED_AUTH_SOURCE_HOSTS, AUTH_COOKIE_DOMAINS]) {
    assert.ok(!list.includes("outlook.com"));
  }
});

test("hasDomainSuffix matches the domain and its subdomains at any depth only", () => {
  assert.strictEqual(hasDomainSuffix("a.com", "a.com"), true);
  assert.strictEqual(hasDomainSuffix("x.y.a.com", "a.com"), true);
  assert.strictEqual(hasDomainSuffix("xa.com", "a.com"), false);
  assert.strictEqual(hasDomainSuffix("a.com.evil", "a.com"), false);
  assert.strictEqual(hasAnyDomainSuffix("x.b.com", ["a.com", "b.com"]), true);
  assert.strictEqual(hasAnyDomainSuffix("x.c.com", ["a.com", "b.com"]), false);
});

test("isPrefillLoginHost adds the user's extra hosts and nothing else", () => {
  assert.strictEqual(isPrefillLoginHost("sso.example.com"), false);
  assert.strictEqual(isPrefillLoginHost("sso.example.com", ["example.com"]), true);
  assert.strictEqual(isPrefillLoginHost("evilexample.com", ["example.com"]), false);
  assert.strictEqual(isPrefillLoginHost("login.live.com", ["example.com"]), true);
});

test("isTrustedAuthSource judges a blob: URL by the origin it embeds", () => {
  assert.strictEqual(isTrustedAuthSource("blob:https://outlook.office.com/0a1b"), true);
  assert.strictEqual(isTrustedAuthSource("blob:https://outlook.office.com.mcas.ms/0a1b"), true);
  assert.strictEqual(isTrustedAuthSource("blob:https://teams.microsoft.com/0a1b"), false);
  assert.strictEqual(isTrustedAuthSource("blob:https://evil.example/0a1b"), false);
  assert.strictEqual(isTrustedAuthSource("blob:null/0a1b"), false);
});

test("isTrustedAuthSource rejects an empty or unparseable source; callers skip the check for empty", () => {
  assert.strictEqual(isTrustedAuthSource(""), false);
  assert.strictEqual(isTrustedAuthSource("not a url"), false);
  assert.strictEqual(isTrustedAuthSource(undefined), false);
});

// ---------------------------------------------------------------------------
// Derived tables must stay in step with the shared lists.
// ---------------------------------------------------------------------------

test("WebAuthn origins and log buckets derive from the shared sign-in hosts", () => {
  const { DEFAULT_ORIGINS } = require("../../app/webauthn/originAllowlist");
  const { classifyOrigin } = require("../../app/webauthn/log");
  assert.deepStrictEqual(DEFAULT_ORIGINS, SIGN_IN_HOSTS.map((h) => `https://${h}`));
  for (const host of SIGN_IN_HOSTS) {
    assert.strictEqual(classifyOrigin(`https://${host}`), host);
  }
  assert.strictEqual(classifyOrigin("https://login.microsoftonline.us"), "other");
});

test("the browser backend's metadata pages are keyed by exactly the sign-in origins", () => {
  const { _METADATA_PAGES } = require("../../app/webauthn/browserBackend");
  assert.deepStrictEqual(
    Object.keys(_METADATA_PAGES).sort(),
    SIGN_IN_HOSTS.map((h) => `https://${h}`).sort(),
  );
});
