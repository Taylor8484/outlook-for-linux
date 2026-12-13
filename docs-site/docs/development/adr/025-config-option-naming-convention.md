---
id: 025-config-option-naming-convention
---

# ADR 025: Configuration Option Naming Convention

:::note Inherited decision
This ADR was written in teams-for-linux, the project Outlook for Linux is based on. Issue and PR numbers refer to the upstream repository.
:::

## Status

✅ Accepted (2026-08-11)

## Context

The configuration organization research (started 2025-11-09, since deleted, with the Related list below pointing at its git history) audited the flat yargs-based configuration and found related options scattered across categories, negative and positive naming mixed (`disableNotifications` beside `trayIconEnabled`), inconsistent abbreviations (`customBG` beside `CustomBackground` in two since-removed background options), and no rule for when options should become a nested object. It settled a convention and a target layout, and its 2026-01-18 conclusion rejected a big-bang migration in favour of incremental evolution: new features use nested keys from day one, existing flat options migrate opportunistically as their modules are refactored. That has run for months, and several options the research tracked as deprecated have since been removed outright, making hard removal rather than long-lived aliasing the precedent (see `app/intune/README.md`). At the time of this decision, the upstream `app/config/options.js` declared 72 top-level options, 17 object-typed with `fields` metadata and 55 still flat (the Outlook conversion has since removed several), with `docs-site/static/config-schema.json` the generated source of truth.

## Decision

### Naming convention

Rule zero: new options are always nested, and the flat top-level namespace is closed to additions. First check `docs-site/static/config-schema.json` (or `app/config/options.js`) for a namespace that already owns your feature area and add your leaf there; create a new parent only when none fits.

Nest under an object when any of these hold: three or more options relate to one feature, options share a common prefix, an option only matters when a sibling gate is enabled, or they describe a single conceptual feature. Dependents always nest under their gate (`auth.webauthn.extraOrigins` under `auth.webauthn.enabled`).

Master feature gates use positive naming: the gate leaf is `enabled`, never a `disable*` name, and a gate earns its own object only when it has dependent siblings; a standalone boolean uses a positive `<feature>Enabled`-style leaf instead. For example, `auth.webauthn.enabled` gates its `debug` and `extraOrigins` siblings. Escape hatches that exist purely to switch a platform behaviour off (`disableGpu`, `disableTimestampOnCopy`, `network.disableQuic`) keep negative names, since inverting them obscures the workaround.

Spell words out rather than abbreviating (`clientCertificate`, not `clientCert`), and rely on the nesting to keep full names short (`tray.enabled` rather than `trayIconEnabled`).

### Resolved rename mapping

The table maps every flat option to its nested target. Four renames invert a boolean, marked in the Inverted column, so tooling must negate those values rather than copy them; a blank cell means copy unchanged. For example `disableNotifications: true` becomes `notifications.enabled: false`, and defaults stay behaviour-preserving under inversion (`disableNotifications` defaults to `false`, so `notifications.enabled` defaults to `true`).

upstream #2841 settled how a rename behaves once it ships: both names keep working for a long deprecation window, the flat one marked `deprecated` so it produces a single aggregated startup warning naming its replacement, and the flat declarations are removed together in a later release (upstream moved its removal from 2.30.0 to 2.36.0; this fork has not set a version yet). Where one source sets both, the nested name wins. The migration runs namespace by namespace and is tracked in upstream #2842; `docs-site/static/config-schema.json` is the live record of which targets have landed, so read it rather than this table to know what the app accepts today.


During the window the flat name stays the one every module reads. `app/config/renames.js` holds the machine-readable table and projects a nested value onto its flat key, so no feature code is swept while both spellings are live. That projection reads every source yargs reads: the config file, command-line flags (`--app.partition`) and environment variables (`APP__PARTITION`). Between sources the yargs order holds, command line over environment over config file, whichever spelling each uses; within one source the nested name wins. Before upstream 2.29.0 it read the config file only, so a nested name on the command line or in the environment was silently ignored. The Chromium switches `--disable-gpu`, `--proxy-server` and `--auth-server-whitelist` also land on flat options through yargs; they are permanent aliases that never warn and, once the flat names are removed, drive the nested names (`CHROMIUM_SWITCH_ALIASES` in `app/config/renames.js`).

The table ships in batches, each announced in the release notes. The `shortcuts` and `storage` renames landed in upstream 2.17.0, the ten remaining brand-new namespaces in 2.21.0, and the renames into the already-shipped `notifications`, `auth` and `network` namespaces arrived with the merge of upstream 2.35.0, which completes the table for the options this fork keeps. The startup warning also points at **Settings > Show Updated Config…** (upstream #2913), which writes a copy of the config using the new names and leaves the user's own `config.json` alone, so the warning names an action rather than only a problem. The warning also covers flat names passed as command-line flags or environment variables, and it is shown in the acknowledge-once Configuration Warning modal rather than only logged; the modal shows once per distinct message, so the text is kept stable (names sorted, no values).


The `notifications`, `network` and `auth` targets are shipped objects that already hold unrelated leaves; merging renamed options into them is intentional, and every leaf key below was checked against the shipped fields with no collisions.

| Flat option | Nested target | Inverted |
|-------------|---------------|----------|
| `appTitle` | `app.title` | |
| `url` | `app.url` | |
| `partition` | `app.partition` | |
| `frame` | `window.frame` | |
| `menubar` | `window.menubar` | |
| `minimized` | `window.minimized` | |
| `closeAppOnCross` | `window.closeOnCross` | |
| `minimizeOnClose` | `window.minimizeOnClose` | |
| `alwaysOnTop` | `window.alwaysOnTop` | |
| `class` | `window.class` | |
| `customCSSName` | `appearance.cssName` | |
| `customCSSLocation` | `appearance.cssLocation` | |
| `followSystemTheme` | `appearance.followSystemTheme` | |
| `trayIconEnabled` | `tray.enabled` | |
| `appIcon` | `tray.icon` | |
| `appIconType` | `tray.iconType` | |
| `useMutationTitleLogic` | `tray.useMutationTitleLogic` | |
| `disableNotifications` | `notifications.enabled` | Yes |
| `disableNotificationSound` | `notifications.sound.enabled` | Yes |
| `disableNotificationSoundIfNotAvailable` | `notifications.sound.onlyWhenAvailable` | |
| `disableNotificationWindowFlash` | `notifications.windowFlash` | Yes |
| `disableBadgeCount` | `notifications.badgeCountEnabled` | Yes |
| `notificationMethod` | `notifications.method` | |
| `defaultNotificationUrgency` | `notifications.urgency` | |
| `authServerWhitelist` | `auth.serverWhitelist` | |
| `ssoBasicAuthUser` | `auth.basic.user` | |
| `ssoBasicAuthPasswordCommand` | `auth.basic.passwordCommand` | |
| `clientCertPath` | `auth.clientCertificate.path` | |
| `clientCertPassword` | `auth.clientCertificate.password` | |
| `customCACertsFingerprints` | `auth.customCACertificateFingerprints` | |
| `proxyServer` | `network.proxyServer` | |
| `defaultURLHandler` | `urlHandling.defaultHandler` | |
| `globalShortcuts` | `shortcuts.global` | |
| `disableGlobalShortcuts` | `shortcuts.disableWhileFocused` | |
| `disableGpu` | `performance.disableGpu` | |
| `electronCLIFlags` | `performance.electronCLIFlags` | |
| `clearStorageData` | `storage.clearData` | |
| `webDebug` | `development.webDebug` | |
| `watchConfigFile` | `development.watchConfigFile` | |
| `chromeUserAgent` | `platform.chromeUserAgent` | |
| `emulateWinChromiumPlatform` | `platform.emulateWindowsChromium` | |
| `spellCheckerLanguages` | `platform.spellCheckerLanguages` | |
| `disableTimestampOnCopy` | `platform.disableTimestampOnCopy` | |

Notes on specific rows. `disableGlobalShortcuts` is an array of accelerators to disable while the app is focused, not a boolean, so its rename clarifies rather than inverts. `disableNotificationSoundIfNotAvailable` is not inverted either: `true` already means the sound plays only while status is Available, exactly what `onlyWhenAvailable: true` means.

`disableBadgeCount` and `minimizeOnClose` had no target in the research mapping and are decided here as `notifications.badgeCountEnabled` (inverted, suffixed because a plain `badgeCount` boolean reads as a number) and `window.minimizeOnClose`. `minimizeOnClose` overlaps semantically with `closeAppOnCross`, both changing what the close cross does, and is ignored when `closeAppOnCross` is true; that is an observation only, and collapsing them is out of scope. `storage.clearData` corresponds to Electron's session `clearStorageData` API, the namespace supplying the word storage the leaf would otherwise stutter.

On the `auth` rows, `authServerWhitelist` lands at `auth.serverWhitelist` outside `auth.basic`, being the Negotiate/NTLM server allowlist rather than a credential. `clientCertPath` and `clientCertPassword` target `auth.clientCertificate.*` rather than the research doc's `auth.certificate.*`, since `auth.clientCertificate.pinDialog.enabled` has shipped (ADR-024) and two adjacent certificate namespaces would be worse. `auth.basic.*` stays distinct from the shipped `auth.webLogin.user` and `auth.webLogin.passwordCommand` despite similar leaf names: `auth.basic.*` feeds Electron's HTTP Basic/NTLM `login` dialog for proxy and intranet challenges, `auth.webLogin.*` pre-fills the Microsoft web sign-in form. Both remain.

## Alternatives Considered

### Re-parenting shipped nested objects

The research mapping also re-parented already-nested objects such as `cacheManagement` to `storage.cacheManagement` and `logConfig` to `development.logConfig`. Rejected: these are already discoverable, correctly grouped objects, and re-parenting a working namespace breaks every existing user config for zero gain, which is pure churn. The `storage` and `development` namespaces therefore start smaller than envisioned (`storage` initially holds only `clearData`), acceptably so.

### Runtime aliasing of old names

An alias layer keeping flat names working forever was rejected by the original research and stays rejected; the precedent is hard removal after a deprecation window, as with `ssoInTuneEnabled` and its siblings (`app/intune/README.md`). That rejection is about a permanent layer. Whether a time-boxed fallback reads the old key for one deprecation window was the separate question, and upstream #2841 answered it yes: both names apply until removal, after which the flat declarations and the projection layer are deleted together.


## Consequences

### Positive

Contributors get one canonical answer for naming a new option and for where an existing flat option will land, without reading a 1600-line research document. The mapping is stable enough for tooling to consume, and upstream #2841 chose the mechanism: yargs' own `deprecated` field, which `checkUsedDeprecatedValues` in `app/config/index.js` reads on every startup for any deprecated key present in the config file, system-wide or user. That only warns, since it neither maps an old name to its successor nor handles the four inversions, so `app/config/renames.js` supplies both.

### Negative

The four inversions mean a naive key-copy migration would silently flip user intent, so tooling must consult the Inverted column; `coerce` in `app/config/renames.js` is what does that, in both directions. The table in this document is hand-maintained, but its code counterpart no longer drifts unnoticed: the `config renames - table integrity` suite in `tests/unit/configRenames.test.js` pins every entry against `app/config/options.js`.

Migration is not full equivalence. A flat option declares a type and yargs coerces the config-file value to it, while a nested leaf is not a declared option, so a config that leans on that coercion (`"disableGpu": "false"` as a string) changes meaning when rewritten. Tooling should validate its output rather than assume the two files resolve alike.

### Neutral

A permanent alias layer stays rejected. The codemod no longer does: `toNestedConfigFile` in `app/config/renames.js` rewrites a config file onto the nested names, and the surface that offers it to users shipped in v2.19.0 as the Settings menu's "Show Updated Config…" entry (upstream #2913). Renames proceed namespace by namespace as tracked in upstream #2842, and the occupied namespaces mix long-shipped and newly-arrived leaves. Those went last because yargs replaces an object option wholesale rather than deep merging it, so a user moving one leaf into an existing namespace lost the declared defaults of its siblings. `app/config/mergeDefaults.js` now restores those defaults after parsing (upstream #3011), which unblocked them. Menu toggles that persist a renamed option (the notification switches, the app icon, the spell checker languages) write the nested name and drop the flat one, through `writeStoredOption` in `app/config/renames.js`, so a saved toggle and a hand-written nested value cannot disagree on the next start.


## Related

- [ADR-024](024-smartcard-pkcs11-pin-dialog.md): shipped the `auth.clientCertificate` namespace this ADR aligns with
- Upstream #2597 (Config Schema as Single Source of Truth), where the in-app settings window is tracked
- upstream #2841, the settled deprecation window decision, and upstream #2842, which tracks the migration itself
- [ADR-029](029-config-schema-single-source-of-truth.md): the one-schema-three-consumers decision that builds on this convention
- `app/config/options.js` and `docs-site/static/config-schema.json`, the live inventory
- Research history: see git history for `docs-site/docs/development/research/configuration-organization-research.md`
