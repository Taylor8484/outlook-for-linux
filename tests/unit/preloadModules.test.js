'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

// Regression guard for issue #1902 and the CLAUDE.md "Modules Requiring IPC
// Initialization" rule. The `ipc: true` flag on a `modules` entry in
// `app/browser/preload.js` controls which browser-side modules receive
// `ipcRenderer` during `init` (a per-entry flag rather than a Set, because
// page script can patch Set.prototype.has; GHSA-58j7-22f8-6xqp). Dropping
// the flag from `trayIconRenderer` or `webauthnOverride` is a silent regression --- the modules
// load fine, then crash later inside their handlers with
// `TypeError: Cannot read properties of undefined (reading 'send')`.
// CLAUDE.md notes the fix has been "accidentally removed multiple times
// in git history".
//
// `preload.js` is an Electron preload script that can't be `require`d in
// a plain Node test without stubbing the `electron` runtime. Parsing it
// as text keeps the test fast, deterministic, and free of mocks.

const PRELOAD_PATH = join(__dirname, '..', '..', 'app', 'browser', 'preload.js');
const REQUIRED_MODULES = ['trayIconRenderer', 'webauthnOverride'];

describe('preload.js modules passing ipcRenderer', () => {
	const source = readFileSync(PRELOAD_PATH, 'utf8');

	for (const name of REQUIRED_MODULES) {
		it(`flags "${name}" with ipc: true`, () => {
			const entry = new RegExp(`\\{\\s*name:\\s*"${name}",\\s*path:\\s*"[^"]+",\\s*ipc:\\s*true\\s*\\}`);
			assert.match(
				source,
				entry,
				`"${name}" lost \`ipc: true\` in the modules list in app/browser/preload.js. ` +
					'This module needs `ipcRenderer` during init or its IPC calls throw silently. ' +
					'See CLAUDE.md "Modules Requiring IPC Initialization" and issue #1902.'
			);
		});
	}

	it('sets ipc on every entry, so none falls through to Object.prototype', () => {
		const list = source.slice(source.indexOf('const modules = ['));
		const entries = list.slice(0, list.indexOf('];')).match(/\{[^}]*\}/g) || [];
		assert.ok(entries.length >= REQUIRED_MODULES.length, 'could not find the modules list');
		for (const entry of entries) {
			assert.match(entry, /ipc:\s*(true|false)\s*\}$/, `${entry} has no own ipc flag`);
		}
	});

	it('hands ipcRenderer only to flagged modules, through an indexed loop', () => {
		assert.match(source, /if \(module\.ipc === true\) \{\s*moduleInstance\.init\(config, ipcRenderer\);/);
		assert.match(source, /for \(let i = 0; i < modules\.length; i\+\+\)/);
		assert.doesNotMatch(source, /for \(const module of modules\)/);
	});
});

// The Outlook window runs the preload in the page's own JavaScript world, and
// Node passes `require` to every module as an argument of the function it
// wraps the file in. A sloppy-mode module that calls a shared built-in at its
// top level hands that function to page script through `caller` (and through
// V8's CallSite.getFunction), and with it `require`: code execution outside
// the renderer. It was reproduced through `new WeakMap()` at the top of
// tools/shortcuts.js, which is loaded after page script has run. Strict mode
// closes both routes, so every module the preload can load must be strict.
describe('every module the preload loads is strict mode', () => {
	const { existsSync } = require('node:fs');
	const { dirname, relative } = require('node:path');
	const APP_ROOT = join(__dirname, '..', '..', 'app');
	const STRICT = /^(\s*(\/\/[^\n]*|\/\*[\s\S]*?\*\/)\s*)*\s*["']use strict["'];/;

	// Static requires and the `path:` entries of the preload's module list.
	const LOCAL_MODULE = /(?:require\(\s*|\bpath:\s*)["'](\.{1,2}\/[^"']+)["']/g;

	function resolveModule(fromFile, request) {
		const base = join(dirname(fromFile), request);
		return [base, `${base}.js`, join(base, 'index.js')].find((p) => existsSync(p) && p.endsWith('.js'));
	}

	function collect(file, seen = new Set()) {
		if (seen.has(file)) return seen;
		seen.add(file);
		for (const [, request] of readFileSync(file, 'utf8').matchAll(LOCAL_MODULE)) {
			const resolved = resolveModule(file, request);
			assert.ok(resolved, `${relative(APP_ROOT, file)} requires ${request}, which was not found`);
			collect(resolved, seen);
		}
		return seen;
	}

	const modules = [...collect(PRELOAD_PATH)];

	it('finds the modules behind the preload', () => {
		const names = modules.map((file) => relative(APP_ROOT, file));
		for (const expected of ['browser/tools/shortcuts.js', 'browser/tools/trayIconChooser.js', 'helpers/teamsHosts.js', 'webauthn/backendStatus.js']) {
			assert.ok(names.includes(expected), `${expected} is missing from the walked module graph`);
		}
	});

	for (const file of modules) {
		it(`${relative(APP_ROOT, file)} starts with "use strict"`, () => {
			assert.match(
				readFileSync(file, 'utf8'),
				STRICT,
				'A sloppy-mode module loaded by the preload exposes Node\'s `require` to page script. ' +
					'Put "use strict"; first in the file.'
			);
		});
	}
});
