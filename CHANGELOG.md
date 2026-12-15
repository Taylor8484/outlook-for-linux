# Changelog

## [2.5.0](https://github.com/Taylor8484/outlook-for-linux/compare/v2.4.0...v2.5.0) (2026-12-15)


### Features

* add discoverable user themes ([#3081](https://github.com/Taylor8484/outlook-for-linux/issues/3081)) ([2084629](https://github.com/Taylor8484/outlook-for-linux/commit/2084629225fe3a0e3609dc88f44db6193b7485b2))
* add session D-Bus controls and Teams state signals ([#3059](https://github.com/Taylor8484/outlook-for-linux/issues/3059)) ([0b63f8d](https://github.com/Taylor8484/outlook-for-linux/commit/0b63f8df4614910c25fd15050af1557a9827fcdc))
* **auth:** add auth.allowLoopbackFor for Okta FastPass ([#3295](https://github.com/Taylor8484/outlook-for-linux/issues/3295)) ([42548fd](https://github.com/Taylor8484/outlook-for-linux/commit/42548fd595261e8fac0eae31de990ec0eecb2b4c))
* **auth:** add auth.basic.hosts to choose which servers receive basic auth credentials ([#3242](https://github.com/Taylor8484/outlook-for-linux/issues/3242)) ([f818dbc](https://github.com/Taylor8484/outlook-for-linux/commit/f818dbc6e19c74842be02e4ab5e8b26d96b1fde6))
* **auth:** experimental browser backend for phone passkeys on Linux ([#3260](https://github.com/Taylor8484/outlook-for-linux/issues/3260)) ([f32a37c](https://github.com/Taylor8484/outlook-for-linux/commit/f32a37c5d2caa0c57339abf44f0f521805ba9f9e))
* **config:** add platform.disableUrlPreviews to keep pasted links as plain URLs ([#3234](https://github.com/Taylor8484/outlook-for-linux/issues/3234)) ([16002bf](https://github.com/Taylor8484/outlook-for-linux/commit/16002bf66a0ae7eeb58b8250a6c8846c1d461e88))
* **config:** move the last 18 flat options into notifications, idleDetection, network and auth ([#3142](https://github.com/Taylor8484/outlook-for-linux/issues/3142)) ([659b81a](https://github.com/Taylor8484/outlook-for-linux/commit/659b81aecb5bf22d4c7a1d4a77be6a5364893465)), closes [#3140](https://github.com/Taylor8484/outlook-for-linux/issues/3140) [#2842](https://github.com/Taylor8484/outlook-for-linux/issues/2842)
* **config:** show deprecated options once at startup and honour nested names from CLI and env ([#3143](https://github.com/Taylor8484/outlook-for-linux/issues/3143)) ([f9f7402](https://github.com/Taylor8484/outlook-for-linux/commit/f9f7402b3abff0361f457e924e62c8159a981df7))
* **control:** declare the automation contract and generate its reference ([#3275](https://github.com/Taylor8484/outlook-for-linux/issues/3275)) ([8a1fe0a](https://github.com/Taylor8484/outlook-for-linux/commit/8a1fe0a6709a87f9ba82dc61d69c6a69684122e6))
* copy a chosen app icon into the user icon theme ([#3031](https://github.com/Taylor8484/outlook-for-linux/issues/3031)) ([f67da45](https://github.com/Taylor8484/outlook-for-linux/commit/f67da4557c54702d2e66bb6a2fc595a270cc9026))
* **dbus:** add ResetStatus to clear forced presence ([#3230](https://github.com/Taylor8484/outlook-for-linux/issues/3230)) ([b4d3e1e](https://github.com/Taylor8484/outlook-for-linux/commit/b4d3e1e80c828e42ba09fba4ba7b1d561b8b1f5d))
* **dbus:** add SetStatus presence control ([#3178](https://github.com/Taylor8484/outlook-for-linux/issues/3178)) ([5ff80b0](https://github.com/Taylor8484/outlook-for-linux/commit/5ff80b0b5fefb05e12ea2c9ade8300061d03d837))
* **dbus:** publish call participants and who is speaking ([#3214](https://github.com/Taylor8484/outlook-for-linux/issues/3214)) ([cf56d16](https://github.com/Taylor8484/outlook-for-linux/commit/cf56d165eacf3828f4cfb47fa72c79e1f104994c))
* **dbus:** support distinct service names for separate instances ([#3094](https://github.com/Taylor8484/outlook-for-linux/issues/3094)) ([8ae34ee](https://github.com/Taylor8484/outlook-for-linux/commit/8ae34ee53ef8a92adda494950d7b781c2def704d))
* **deeplink:** put the caret in the compose box after an in-page route ([#2991](https://github.com/Taylor8484/outlook-for-linux/issues/2991)) ([d4f6c7c](https://github.com/Taylor8484/outlook-for-linux/commit/d4f6c7c872877c8f22acf91f8e06d96d617560ca))
* **deps:** upgrade to Electron 44.9.0 and drop the armv7l builds ([#2995](https://github.com/Taylor8484/outlook-for-linux/issues/2995)) ([fa5b086](https://github.com/Taylor8484/outlook-for-linux/commit/fa5b086ff3566c6b7f43a87e7bcf7be82f91b1e0))
* **logging:** name slow-link chunk failures and time the initial load ([#3009](https://github.com/Taylor8484/outlook-for-linux/issues/3009)) ([207fc55](https://github.com/Taylor8484/outlook-for-linux/commit/207fc5530c66fdac6c32477ec4f8bbf5be5bbb54))
* **menu:** add Open config file and Open config folder to Settings ([#2893](https://github.com/Taylor8484/outlook-for-linux/issues/2893)) ([92d42e3](https://github.com/Taylor8484/outlook-for-linux/commit/92d42e39e2283acb6883485a6715a00e81fda8bb))
* **mqtt:** add leave command to hang up the active call ([#3002](https://github.com/Taylor8484/outlook-for-linux/issues/3002)) ([1758844](https://github.com/Taylor8484/outlook-for-linux/commit/17588444f989e34c4acf2d04daa29022a9afae46))
* **mqtt:** make calendar export over MQTT opt-in ([#3277](https://github.com/Taylor8484/outlook-for-linux/issues/3277)) ([fbf9c69](https://github.com/Taylor8484/outlook-for-linux/commit/fbf9c698b17c720439b0172abaa9ac81d65056b3))
* **mqtt:** publish the ringing call's caller to incoming-call/caller ([#3022](https://github.com/Taylor8484/outlook-for-linux/issues/3022)) ([5682444](https://github.com/Taylor8484/outlook-for-linux/commit/568244480fe166054bc6005744bf8c2eaf59a932))
* **multi-account:** a notification click switches to the profile that raised it (ADR-020 Phase 2) ([#3218](https://github.com/Taylor8484/outlook-for-linux/issues/3218)) ([0284769](https://github.com/Taylor8484/outlook-for-linux/commit/02847690d581d22d1a14cae755d27acb5a3c93eb))
* **multi-account:** aggregate unread across profiles into one tray badge (ADR-020 Phase 2) ([#2980](https://github.com/Taylor8484/outlook-for-linux/issues/2980)) ([0fa00f0](https://github.com/Taylor8484/outlook-for-linux/commit/0fa00f0845a63b5ba306fec57bae1d095abdf8c5))
* **multi-account:** attribute descendants + profile-view window-open policy (ADR-020 Phase 2) ([#2916](https://github.com/Taylor8484/outlook-for-linux/issues/2916)) ([d03f02d](https://github.com/Taylor8484/outlook-for-linux/commit/d03f02d311860cf86b331ffd2b8e508837d69983))
* **multi-account:** per-profile notification and sound switches ([#3198](https://github.com/Taylor8484/outlook-for-linux/issues/3198)) ([b6ca62e](https://github.com/Taylor8484/outlook-for-linux/commit/b6ca62e66ce54eec061ac372b103afdb5b193394))
* **multi-account:** unread indicators on the switcher pill ([#3130](https://github.com/Taylor8484/outlook-for-linux/issues/3130)) ([7adf613](https://github.com/Taylor8484/outlook-for-linux/commit/7adf613d054095f5a250336029952a70b3dae12a))
* **notifications:** size, position, margin and style options for custom toasts ([#3201](https://github.com/Taylor8484/outlook-for-linux/issues/3201)) ([13d9249](https://github.com/Taylor8484/outlook-for-linux/commit/13d9249dc39fa7ea896bab71d4a3be0b1303d4ef))
* open mailto: links in an Outlook compose window ([1d8ca56](https://github.com/Taylor8484/outlook-for-linux/commit/1d8ca56706fbcc7f1a2d93250c8f4ebc2bf7b8b7))
* run native wayland by default on deb, rpm and appimage ([#3129](https://github.com/Taylor8484/outlook-for-linux/issues/3129)) ([9b6f4eb](https://github.com/Taylor8484/outlook-for-linux/commit/9b6f4eb9236865e5de134f8c1bb2a2e90a7c07e4))
* **screen-sharing:** double-click a picker tile to start sharing ([#3036](https://github.com/Taylor8484/outlook-for-linux/issues/3036)) ([c68db5f](https://github.com/Taylor8484/outlook-for-linux/commit/c68db5f74533be23604d036838ae7a040a2d8ecf))
* **security:** refuse IPC from untrusted pages and add a navigation lock ([#3274](https://github.com/Taylor8484/outlook-for-linux/issues/3274)) ([055f2e9](https://github.com/Taylor8484/outlook-for-linux/commit/055f2e922751ee77749b0b8c81b4d6a50ccb545a))
* **tray:** overlay the presence status on the tray icon ([#3102](https://github.com/Taylor8484/outlook-for-linux/issues/3102)) ([4affa8b](https://github.com/Taylor8484/outlook-for-linux/commit/4affa8bc779a39145dda29b7888f94b7428cf00c))
* **window:** add an integrated title bar with client-side decorations ([#3174](https://github.com/Taylor8484/outlook-for-linux/issues/3174)) ([bef9b88](https://github.com/Taylor8484/outlook-for-linux/commit/bef9b88bbe6d5343d49f37200debf965a2075042))


### Bug Fixes

* **auth:** close the hidden sign-in window on every outcome ([#3333](https://github.com/Taylor8484/outlook-for-linux/issues/3333)) ([45d4549](https://github.com/Taylor8484/outlook-for-linux/commit/45d45495a8a14796b78e06d4444a6a48e426710e))
* **auth:** keep msal.cache.encryption persistent on every profile session ([#3193](https://github.com/Taylor8484/outlook-for-linux/issues/3193)) ([fa86cf0](https://github.com/Taylor8484/outlook-for-linux/commit/fa86cf029432f9cf457d64891e5b0e2024396780))
* **auth:** load teams again when sign-out lands on microsoft's signed-out page ([#3169](https://github.com/Taylor8484/outlook-for-linux/issues/3169)) ([188dd7f](https://github.com/Taylor8484/outlook-for-linux/commit/188dd7fc02c38b3814da43471a07b16130c7b9b6))
* **build:** exclude the compiled cbor-extract from the package instead of deleting it after packing ([#3209](https://github.com/Taylor8484/outlook-for-linux/issues/3209)) ([2df360e](https://github.com/Taylor8484/outlook-for-linux/commit/2df360e6a65a007356d4c5443dc4856e328be215))
* **build:** retry the snap's PipeWire package download on transient errors ([#3328](https://github.com/Taylor8484/outlook-for-linux/issues/3328)) ([b1a4381](https://github.com/Taylor8484/outlook-for-linux/commit/b1a438113475d254c8a9677b9dda2a3ab02b236f))
* **build:** ship the prebuilt cbor-extract instead of the runner-compiled copy ([#3194](https://github.com/Taylor8484/outlook-for-linux/issues/3194)) ([2247335](https://github.com/Taylor8484/outlook-for-linux/commit/22473359ddb316c81172d128cf5a628fe931c67f))
* **call:** release the screen-lock blocker when a call ends without a disconnect event ([#3339](https://github.com/Taylor8484/outlook-for-linux/issues/3339)) ([9f80a34](https://github.com/Taylor8484/outlook-for-linux/commit/9f80a3413722434659d00958c05e71b84452c453))
* cap the window icon so x11 does not drop it ([#3030](https://github.com/Taylor8484/outlook-for-linux/issues/3030)) ([e224058](https://github.com/Taylor8484/outlook-for-linux/commit/e224058999c275f3c779456ed8cd29ccbb5192b1))
* **certificate:** verify the chain and host name before accepting an allowlisted authority ([#3357](https://github.com/Taylor8484/outlook-for-linux/issues/3357)) ([83c50dc](https://github.com/Taylor8484/outlook-for-linux/commit/83c50dc7e5a8d9a7733c490835c751d3a6d3eefa))
* **config:** deep-merge object option defaults and system/user config ([#3014](https://github.com/Taylor8484/outlook-for-linux/issues/3014)) ([ab3a853](https://github.com/Taylor8484/outlook-for-linux/commit/ab3a853e56b36a1f8eaea94a33841df17bc62ea9))
* **config:** say where to find Show Updated Config in the deprecation warning ([#3217](https://github.com/Taylor8484/outlook-for-linux/issues/3217)) ([61edf0d](https://github.com/Taylor8484/outlook-for-linux/commit/61edf0d7fdd5269a2f9476c8ddbc728ad4f77d1e))
* **connection:** clear service workers after a main-frame ERR_FAILED ([#3145](https://github.com/Taylor8484/outlook-for-linux/issues/3145)) ([40bc953](https://github.com/Taylor8484/outlook-for-linux/commit/40bc953f09ea032d5f7268381336eef36f4faf5c))
* **connection:** don't reload when Teams redirects the initial load ([#3154](https://github.com/Taylor8484/outlook-for-linux/issues/3154)) ([d988e1b](https://github.com/Taylor8484/outlook-for-linux/commit/d988e1b32d9971bb21fedfc9d4fcc55c39896565)), closes [#3152](https://github.com/Taylor8484/outlook-for-linux/issues/3152)
* **custom-background:** stop downloading a background list nothing reads ([#3332](https://github.com/Taylor8484/outlook-for-linux/issues/3332)) ([7794fad](https://github.com/Taylor8484/outlook-for-linux/commit/7794fadc5e2d02014c8642978f8a2eac683ad502))
* **deeplink:** keep a running call through the fallback, on any Teams host ([#2988](https://github.com/Taylor8484/outlook-for-linux/issues/2988)) ([56e5b14](https://github.com/Taylor8484/outlook-for-linux/commit/56e5b1428e43c5ddd40825ea5add94d10150ae78))
* **deeplink:** route /meet/ links in page instead of reloading ([#3267](https://github.com/Taylor8484/outlook-for-linux/issues/3267)) ([88034dd](https://github.com/Taylor8484/outlook-for-linux/commit/88034dd57cf5c278bccc34b0ad81d2cd9768b6f3))
* **deeplink:** take a document title change as in-page route consumption ([#2985](https://github.com/Taylor8484/outlook-for-linux/issues/2985)) ([5adfcf4](https://github.com/Taylor8484/outlook-for-linux/commit/5adfcf47365a68737d739e66fc843a729cc45c47))
* **deps:** bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m ([#3298](https://github.com/Taylor8484/outlook-for-linux/issues/3298)) ([2b60b3a](https://github.com/Taylor8484/outlook-for-linux/commit/2b60b3a872ff5d30ffdf77846c0605bb420b070b))
* **deps:** bump electron to 45.3.2 to stop the screen share crash ([#3213](https://github.com/Taylor8484/outlook-for-linux/issues/3213)) ([6802c64](https://github.com/Taylor8484/outlook-for-linux/commit/6802c64189604031d438d4e4150fd2f22f397fd3))
* **deps:** override vulnerable tar, minimatch and websocket-driver ([#3336](https://github.com/Taylor8484/outlook-for-linux/issues/3336)) ([b476524](https://github.com/Taylor8484/outlook-for-linux/commit/b4765247d55b060cde71a78769f8b09c274bd3dd))
* **deps:** raise docs-site serialize-javascript override to ^7.1.3 ([#3337](https://github.com/Taylor8484/outlook-for-linux/issues/3337)) ([0873847](https://github.com/Taylor8484/outlook-for-linux/commit/0873847e8c0143c834e2214bffdc7af6d429842e))
* **docs-site:** override tinypool to 2.x for GHSA-5gmw-xhrv-c9v3 / GHSA-85c8-ppgw-ccpr ([#3104](https://github.com/Taylor8484/outlook-for-linux/issues/3104)) ([1a51275](https://github.com/Taylor8484/outlook-for-linux/commit/1a512753007fd29969652a39a66f1392d20d0718))
* fail passkey prompts fast when security key support is off ([4dd4bbe](https://github.com/Taylor8484/outlook-for-linux/commit/4dd4bbebdef847bc6bc849a0030af8fd5e0ece2e))
* **graph:** follow [@odata](https://github.com/odata).nextLink so get-calendar returns every event ([#3207](https://github.com/Taylor8484/outlook-for-linux/issues/3207)) ([a208373](https://github.com/Taylor8484/outlook-for-linux/commit/a208373506a7d61c8b6cd24a8cbfbab9fb0d1832))
* **idle:** read GNOME's idle time when powerMonitor is stuck on active ([#3279](https://github.com/Taylor8484/outlook-for-linux/issues/3279)) ([d3539ee](https://github.com/Taylor8484/outlook-for-linux/commit/d3539eeadfecc955aabb39b7e839db27a7d243fd))
* **incoming-call:** never pass caller text to the call command as an option ([#3331](https://github.com/Taylor8484/outlook-for-linux/issues/3331)) ([57f7f08](https://github.com/Taylor8484/outlook-for-linux/commit/57f7f08329e6bdf798b5d864bab8adfc80c4ce0a))
* **intune:** stop waiting on a broker that never answers ([#3255](https://github.com/Taylor8484/outlook-for-linux/issues/3255)) ([a98209a](https://github.com/Taylor8484/outlook-for-linux/commit/a98209a69043c3093f0257ee5e9834e4489acae8))
* **ipc:** contain errors thrown by IPC event listeners ([#3241](https://github.com/Taylor8484/outlook-for-linux/issues/3241)) ([76b032c](https://github.com/Taylor8484/outlook-for-linux/commit/76b032cbeee8fce0a34b2cd7838c14625c28086d))
* **ipc:** make a pending once() listener removable through the security wrapper ([#3055](https://github.com/Taylor8484/outlook-for-linux/issues/3055)) ([6c91de8](https://github.com/Taylor8484/outlook-for-linux/commit/6c91de8b3f4c1babdba9cc02b457eb12829dbbe0))
* **links:** catch openExternal rejection so unknown schemes don't exit the app ([#3049](https://github.com/Taylor8484/outlook-for-linux/issues/3049)) ([79afc94](https://github.com/Taylor8484/outlook-for-linux/commit/79afc9474f6c4cdf9c3ab0b558d096e94d087eae))
* **links:** limit links opened outside the app to web, mail, phone and Teams schemes ([#3240](https://github.com/Taylor8484/outlook-for-linux/issues/3240)) ([2104f88](https://github.com/Taylor8484/outlook-for-linux/commit/2104f88a3621bb89c7523549378ed9295dc2a77f))
* **lint:** lint the whole repo and fix the errors it surfaces ([#3015](https://github.com/Taylor8484/outlook-for-linux/issues/3015)) ([a5f8811](https://github.com/Taylor8484/outlook-for-linux/commit/a5f881169e1d14af428d4e463beb258cdea725e9))
* **logging:** disable electron-log IPC transport by default ([#3340](https://github.com/Taylor8484/outlook-for-linux/issues/3340)) ([f603dbe](https://github.com/Taylor8484/outlook-for-linux/commit/f603dbe24e517aba5712a18bc6871161c24ff9a9))
* **logging:** keep config strings, MQTT topics and link URLs out of the logs ([#3249](https://github.com/Taylor8484/outlook-for-linux/issues/3249)) ([f16cf32](https://github.com/Taylor8484/outlook-for-linux/commit/f16cf328b64ed4a5e9f1c4770300eb53873d54c8))
* **media:** give the Document PiP popup a per-launch frame name ([#3111](https://github.com/Taylor8484/outlook-for-linux/issues/3111)) ([7bf248c](https://github.com/Taylor8484/outlook-for-linux/commit/7bf248c9cc7e54831f770c7836a3fff32c801374))
* **media:** let the user resize and maximize the meeting pop-out ([#3251](https://github.com/Taylor8484/outlook-for-linux/issues/3251)) ([907566b](https://github.com/Taylor8484/outlook-for-linux/commit/907566b8dece2cb843635c335c275adcdfdd3532))
* **media:** match the PiP popup's sandbox to its opener and keep it on about:blank ([#3254](https://github.com/Taylor8484/outlook-for-linux/issues/3254)) ([a5cd536](https://github.com/Taylor8484/outlook-for-linux/commit/a5cd536202a3edfdc4fa2f09d94e183ebe52bf9e))
* **media:** restore audio-level mute detection ([#3125](https://github.com/Taylor8484/outlook-for-linux/issues/3125)) ([8aeab7c](https://github.com/Taylor8484/outlook-for-linux/commit/8aeab7c55ae39d6974603cf7e0cd498c2407c3e7))
* **media:** restore meeting pop-out by replacing Document Picture-in-Picture ([#3107](https://github.com/Taylor8484/outlook-for-linux/issues/3107)) ([7dee649](https://github.com/Taylor8484/outlook-for-linux/commit/7dee649e3a58b5e0e0d026426abef0f997f796d3)), closes [#3106](https://github.com/Taylor8484/outlook-for-linux/issues/3106)
* **menus:** use outlook-for-linux name for the theme icon manifest and desktop entry ([f12c4ab](https://github.com/Taylor8484/outlook-for-linux/commit/f12c4abbe333c081ce786f9707912e213b00b6fe))
* **mqtt:** recognize phone and call-queue calls as incoming calls ([#3021](https://github.com/Taylor8484/outlook-for-linux/issues/3021)) ([a17c77f](https://github.com/Taylor8484/outlook-for-linux/commit/a17c77fe379a3f00f3df41d8a744fc151ad06fd0)), closes [#3019](https://github.com/Taylor8484/outlook-for-linux/issues/3019)
* **mqtt:** validate commands and published values against the contract ([#3276](https://github.com/Taylor8484/outlook-for-linux/issues/3276)) ([91a9c32](https://github.com/Taylor8484/outlook-for-linux/commit/91a9c32bbeed072db4d9e2fa1fbde699ec945e64))
* **multi-account:** inject the screen-sharing script into profile views ([#2981](https://github.com/Taylor8484/outlook-for-linux/issues/2981)) ([8be6fc0](https://github.com/Taylor8484/outlook-for-linux/commit/8be6fc089fd045dfb4235269484a41abd70084d9))
* **multi-account:** keep overlay views sized to the window after maximize/restore ([#3257](https://github.com/Taylor8484/outlook-for-linux/issues/3257)) ([a2a0d4c](https://github.com/Taylor8484/outlook-for-linux/commit/a2a0d4ce8394fba07821f2f44bb5d53e96e48233))
* **multi-account:** keep profile views attached so switched-to profiles take input ([#3061](https://github.com/Taylor8484/outlook-for-linux/issues/3061)) ([a1a5ba3](https://github.com/Taylor8484/outlook-for-linux/commit/a1a5ba34b5fcece59c11490909c109f65c219bd0))
* **multi-account:** open external links and Join Meeting in the active profile ([#3262](https://github.com/Taylor8484/outlook-for-linux/issues/3262)) ([244ebb1](https://github.com/Taylor8484/outlook-for-linux/commit/244ebb1a48fa04711b85fb36776e6d791c95d6be))
* **multi-account:** refocus the active profile when the window regains focus ([#3065](https://github.com/Taylor8484/outlook-for-linux/issues/3065)) ([44579ea](https://github.com/Taylor8484/outlook-for-linux/commit/44579eae84056e8a2afefbed3e4078458b82a411))
* **multi-account:** run auth recovery on the profile that lost its session ([#3263](https://github.com/Taylor8484/outlook-for-linux/issues/3263)) ([c63494e](https://github.com/Taylor8484/outlook-for-linux/commit/c63494e5a86f48c4d4732b750117ed70874d6a4c))
* **multi-account:** window title follows the active profile ([#3069](https://github.com/Taylor8484/outlook-for-linux/issues/3069)) ([3324c0e](https://github.com/Taylor8484/outlook-for-linux/commit/3324c0edb649bd8fb659a2c38d4f7a1526795fc4))
* name nested CA option in untrusted cert log ([#3307](https://github.com/Taylor8484/outlook-for-linux/issues/3307)) ([cb94933](https://github.com/Taylor8484/outlook-for-linux/commit/cb949335744799e6648d43bdeee1ecd51afacd4f)), closes [#3305](https://github.com/Taylor8484/outlook-for-linux/issues/3305)
* **notifications:** keep electron notifications alive so clicks from the list still work ([#3126](https://github.com/Taylor8484/outlook-for-linux/issues/3126)) ([d41c13e](https://github.com/Taylor8484/outlook-for-linux/commit/d41c13efc18a88b4c20f3b19edf06e0b9814ed6b))
* **notifications:** show Teams for Linux as the notification title on Linux ([#2898](https://github.com/Taylor8484/outlook-for-linux/issues/2898)) ([e9c8795](https://github.com/Taylor8484/outlook-for-linux/commit/e9c87950380f45a76d2de7978be5605524d67eda))
* **notifications:** use options.title for web and custom paths ([#2789](https://github.com/Taylor8484/outlook-for-linux/issues/2789)) ([e9b873d](https://github.com/Taylor8484/outlook-for-linux/commit/e9b873dcaf6ca52cd8efbc12c5b182a008e286ab))
* **packaging:** declare ALSA and libgbm in the .deb Depends ([#3070](https://github.com/Taylor8484/outlook-for-linux/issues/3070)) ([29f6e9b](https://github.com/Taylor8484/outlook-for-linux/commit/29f6e9b5f3c479ecd7121b5bbb71ea0d6d494e16))
* **protocol:** handle web+msteams links from the Teams launcher ([#3162](https://github.com/Taylor8484/outlook-for-linux/issues/3162)) ([a85cef4](https://github.com/Taylor8484/outlook-for-linux/commit/a85cef4cae29675f2a41922f544bd2a4d1c3ee23))
* publish unread count over LauncherEntry with packaging-aware desktop URI (badge) ([#2970](https://github.com/Taylor8484/outlook-for-linux/issues/2970)) ([f79a179](https://github.com/Taylor8484/outlook-for-linux/commit/f79a17952f76ecfd3621c8d09254f261f4b1dc81))
* **quit:** let Teams pages unload when quitting during a call ([#3231](https://github.com/Taylor8484/outlook-for-linux/issues/3231)) ([a749fc6](https://github.com/Taylor8484/outlook-for-linux/commit/a749fc65a3fa62887f2a83fa94d86087764b4078))
* **screen-sharing:** use the full resolution when screen sharing ([#2935](https://github.com/Taylor8484/outlook-for-linux/issues/2935)) ([3f95932](https://github.com/Taylor8484/outlook-for-linux/commit/3f959320c1c010ce2adc993a5491523c812d37b6)), closes [#2933](https://github.com/Taylor8484/outlook-for-linux/issues/2933)
* **security:** block webview attach and validate sticker import bytes ([#3053](https://github.com/Taylor8484/outlook-for-linux/issues/3053)) ([9666718](https://github.com/Taylor8484/outlook-for-linux/commit/9666718a578e1171ca69f2174b5b06c2b7126c19))
* **security:** grant device permissions only to Teams, sign-in and app pages ([#3185](https://github.com/Taylor8484/outlook-for-linux/issues/3185)) ([14ffd51](https://github.com/Taylor8484/outlook-for-linux/commit/14ffd51744bdcde4bf76a9dcff219ff2692b59a3))
* **security:** harden preload modules and custom CA verification ([60b3389](https://github.com/Taylor8484/outlook-for-linux/commit/60b3389374ab3c02802b16716bdbed1162bdd823))
* **security:** harden sign-in helpers and merge upstream security fixes ([#9](https://github.com/Taylor8484/outlook-for-linux/issues/9)) ([53717df](https://github.com/Taylor8484/outlook-for-linux/commit/53717dfa90d3c680121fc3f25193842fbdd00f45))
* **security:** harden the preload IPC surface and keep credentials out of the renderer ([#3184](https://github.com/Taylor8484/outlook-for-linux/issues/3184)) ([cb1b026](https://github.com/Taylor8484/outlook-for-linux/commit/cb1b02687c114100af396c53f8f224515977eb7f))
* **security:** open untrusted in-app links outside the Teams session ([#3356](https://github.com/Taylor8484/outlook-for-linux/issues/3356)) ([9c3351c](https://github.com/Taylor8484/outlook-for-linux/commit/9c3351c2c0e57bb0696a6fdd2d60b67f9067a826))
* **security:** recognize MCAS-proxied Teams origins ([#3237](https://github.com/Taylor8484/outlook-for-linux/issues/3237)) ([f77a44f](https://github.com/Taylor8484/outlook-for-linux/commit/f77a44f90eb824b847fed99d26fbd88d38672ab6))
* **security:** run every module the preload loads in strict mode ([#3355](https://github.com/Taylor8484/outlook-for-linux/issues/3355)) ([4f7ed59](https://github.com/Taylor8484/outlook-for-linux/commit/4f7ed592dd6e871350c81866d9eafe30b758c7de))
* **security:** stop leaking ipcRenderer and pin picker IPC to app pages ([#3054](https://github.com/Taylor8484/outlook-for-linux/issues/3054)) ([ce6c9d4](https://github.com/Taylor8484/outlook-for-linux/commit/ce6c9d42b18e63dd4ac8deed296e0121c1dd591e))
* set desktopName so desktops match the window to its launcher ([17ad6e3](https://github.com/Taylor8484/outlook-for-linux/commit/17ad6e3b2a0b38635bee0d2d23e32d95234d7a08))
* set the package author email required for deb and rpm builds ([e2c42cb](https://github.com/Taylor8484/outlook-for-linux/commit/e2c42cb1984db951a0fb7c94965baeec1df73415))
* **snap:** bundle libpipewire so Wayland screen sharing uses PipeWire ([#3181](https://github.com/Taylor8484/outlook-for-linux/issues/3181)) ([bdcc638](https://github.com/Taylor8484/outlook-for-linux/commit/bdcc63896c1ecb5a8f0961c72843f123f6c21940))
* **snap:** isolate fontconfig cache to prevent square font rendering ([#3103](https://github.com/Taylor8484/outlook-for-linux/issues/3103)) ([383766c](https://github.com/Taylor8484/outlook-for-linux/commit/383766cad87da4fe163d41e770dc5efaf93048c2))
* **speakingindicator:** move the indicator above the sticker button ([#3211](https://github.com/Taylor8484/outlook-for-linux/issues/3211)) ([b1f84e0](https://github.com/Taylor8484/outlook-for-linux/commit/b1f84e05217d0c46cccf660ede102c62b593776d))
* **startup:** disable UsePortalAccentColor on Linux so the OS dark theme is followed ([#3071](https://github.com/Taylor8484/outlook-for-linux/issues/3071)) ([d308758](https://github.com/Taylor8484/outlook-for-linux/commit/d308758590cfe465bdcc6c59b185f127a9db391e)), closes [#3023](https://github.com/Taylor8484/outlook-for-linux/issues/3023)
* **stickers:** check every redirect of a URL import and ignore synthetic clicks ([#3329](https://github.com/Taylor8484/outlook-for-linux/issues/3329)) ([f5d8b57](https://github.com/Taylor8484/outlook-for-linux/commit/f5d8b57edf47a5b2fc50c170d2e94c426cb44439))
* tighten profile popups, download auto-open and HTTP auth answers ([1c520f1](https://github.com/Taylor8484/outlook-for-linux/commit/1c520f1d2bfcfeb1bbe991953eb1a8bf1948cb90))
* **webauthn:** check relayed origin and relying party ID in the main process ([56c66c4](https://github.com/Taylor8484/outlook-for-linux/commit/56c66c442318021596efcb8447a5fa4fd7da7f29))
* **webauthn:** hide webauthn from the page when no key backend will answer ([#3245](https://github.com/Taylor8484/outlook-for-linux/issues/3245)) ([b96ecaa](https://github.com/Taylor8484/outlook-for-linux/commit/b96ecaa31b2bf9b130f238e884d08ed924f5afc2))
* **webauthn:** keep native WebAuthn when a security key is plugged in ([#3264](https://github.com/Taylor8484/outlook-for-linux/issues/3264)) ([a772f22](https://github.com/Taylor8484/outlook-for-linux/commit/a772f2234d8a9d12c6f1e895d9edf0f29697d605))
* **webauthn:** log a hint when a subframe is skipped from the allowlist ([#3052](https://github.com/Taylor8484/outlook-for-linux/issues/3052)) ([e9c54ee](https://github.com/Taylor8484/outlook-for-linux/commit/e9c54eedcd3b3555fa3b8762f7b9842a5d6e339f))
* **webauthn:** skip the extraOrigins hint for Teams' own Microsoft frames ([#3341](https://github.com/Taylor8484/outlook-for-linux/issues/3341)) ([61de42f](https://github.com/Taylor8484/outlook-for-linux/commit/61de42f42cec5f6d2d47f9fecd2e41e9e52a7739)), closes [#3312](https://github.com/Taylor8484/outlook-for-linux/issues/3312)
* **webauthn:** wait for a security key instead of failing when none is plugged in ([#3168](https://github.com/Taylor8484/outlook-for-linux/issues/3168)) ([1266c3e](https://github.com/Taylor8484/outlook-for-linux/commit/1266c3e155d3cb8dd7c99ff073e1f05bc0dd5d38))
* **window:** enforce a minimum window size to prevent a 1x1 restore ([#3003](https://github.com/Taylor8484/outlook-for-linux/issues/3003)) ([d6c858c](https://github.com/Taylor8484/outlook-for-linux/commit/d6c858ca9bf1a560abea54ffd540e311f3816a38))
* **window:** show app.title in the window title to tell instances apart ([#3038](https://github.com/Taylor8484/outlook-for-linux/issues/3038)) ([7025750](https://github.com/Taylor8484/outlook-for-linux/commit/702575094a91a23a16702a5302863c09dde5e216))
* **windows:** match in-app link popups' sandbox to their opener ([#3285](https://github.com/Taylor8484/outlook-for-linux/issues/3285)) ([4e712b7](https://github.com/Taylor8484/outlook-for-linux/commit/4e712b7d5199620d5283f26e761fde5ae425ffd6))


### Code Improvements

* **ipc:** remove IPC handlers and page methods that nothing calls ([#3247](https://github.com/Taylor8484/outlook-for-linux/issues/3247)) ([8f398f9](https://github.com/Taylor8484/outlook-for-linux/commit/8f398f9899e2ed696deb93ae7d5926ccd88da56c))
* **security:** name every Teams and Microsoft host list in one module ([#3273](https://github.com/Taylor8484/outlook-for-linux/issues/3273)) ([c3ccc73](https://github.com/Taylor8484/outlook-for-linux/commit/c3ccc73f97f75dac5352927a018e413bd14568a1))
* **startup:** check disable-features tokens through a Set ([#3079](https://github.com/Taylor8484/outlook-for-linux/issues/3079)) ([afee6b1](https://github.com/Taylor8484/outlook-for-linux/commit/afee6b1e3aafc280d9ed9fd6b0512a290c494105))


### Documentation

* ADR catch-up, research index retirement and documentation sweep ([#3196](https://github.com/Taylor8484/outlook-for-linux/issues/3196)) ([ab01116](https://github.com/Taylor8484/outlook-for-linux/commit/ab011161f7f0c31051f3e6a1bcced588b1c11807))
* **adr:** add the unsandboxed popup rule to ADR-035 ([#3244](https://github.com/Taylor8484/outlook-for-linux/issues/3244)) ([7ee17b0](https://github.com/Taylor8484/outlook-for-linux/commit/7ee17b0193db3dae585d43b2d967a5f7190fd04c))
* **adr:** ADR-032 opt-in secondary window for calls, supersedes ADR-010 ([#3000](https://github.com/Taylor8484/outlook-for-linux/issues/3000)) ([b1259b9](https://github.com/Taylor8484/outlook-for-linux/commit/b1259b92a412a594ccc5036dfd4e9c4cabe81770))
* **adr:** mark ADR-018 superseded now the triage bot is retired ([#3191](https://github.com/Taylor8484/outlook-for-linux/issues/3191)) ([83e8ead](https://github.com/Taylor8484/outlook-for-linux/commit/83e8ead18d9aee4d1e27729cc0125322424b800a))
* **adr:** record why the flat-name removal moved to 2.36.0 ([#3222](https://github.com/Taylor8484/outlook-for-linux/issues/3222)) ([ec48f6c](https://github.com/Taylor8484/outlook-for-linux/commit/ec48f6c3ba9f1950618fd159321fe207294d8086))
* align the apt source file name with teamsforlinux.de ([#3177](https://github.com/Taylor8484/outlook-for-linux/issues/3177)) ([83cad6e](https://github.com/Taylor8484/outlook-for-linux/commit/83cad6e4911084a992a185e5b37d1fe5cb23f25f))
* **appimage:** note that libfuse2 is no longer required from 2.30.0 ([#3186](https://github.com/Taylor8484/outlook-for-linux/issues/3186)) ([838a12b](https://github.com/Taylor8484/outlook-for-linux/commit/838a12bfd524fbfc656599b50e99c567c9c46c5d))
* **dbus:** explain how to write a device bridge on the control API ([#3153](https://github.com/Taylor8484/outlook-for-linux/issues/3153)) ([60cd169](https://github.com/Taylor8484/outlook-for-linux/commit/60cd169e31cf48728e75d0032ef0e6654a29190b))
* describe versions relative to the release stream instead of hard-coded numbers ([#3199](https://github.com/Taylor8484/outlook-for-linux/issues/3199)) ([308b6f4](https://github.com/Taylor8484/outlook-for-linux/commit/308b6f4ee860127cdf1b92e7933e6b4c66a1fe82))
* fix dead Electron accelerator links ([#3228](https://github.com/Taylor8484/outlook-for-linux/issues/3228)) ([ca40170](https://github.com/Taylor8484/outlook-for-linux/commit/ca4017031150ec99a1cdadd07472b1ce272ddb5e))
* fix debug --logConfig flag and sample config.json ([#3306](https://github.com/Taylor8484/outlook-for-linux/issues/3306)) ([0c31d95](https://github.com/Taylor8484/outlook-for-linux/commit/0c31d95252443c93e8339c07540a0b0e10729f04))
* **flatpak:** document the TimeoutStopSec workaround for the slow shutdown ([#3223](https://github.com/Taylor8484/outlook-for-linux/issues/3223)) ([2b4119a](https://github.com/Taylor8484/outlook-for-linux/commit/2b4119a36d0ecf40a133d572b6b55ebe28ce64cb))
* link the community headset bridge and fix two shortcut rows ([#3195](https://github.com/Taylor8484/outlook-for-linux/issues/3195)) ([156aaa6](https://github.com/Taylor8484/outlook-for-linux/commit/156aaa6d27b60b72567e1e6cf7c8a8d3dabf2617))
* move CLAUDE.md to AGENTS.md (ADR-036) ([#3197](https://github.com/Taylor8484/outlook-for-linux/issues/3197)) ([c4790c0](https://github.com/Taylor8484/outlook-for-linux/commit/c4790c02562dba7136f6dfab54a5ec6234529929))
* **multiple-instances:** link a community KDE tray tool for separate instances ([#3020](https://github.com/Taylor8484/outlook-for-linux/issues/3020)) ([d8cc871](https://github.com/Taylor8484/outlook-for-linux/commit/d8cc87177cfc41ee162cfc1a8922f7fed53d208d))
* **release:** describe the automated Flathub beta bump ([#2989](https://github.com/Taylor8484/outlook-for-linux/issues/2989)) ([be313c0](https://github.com/Taylor8484/outlook-for-linux/commit/be313c07c211c7144c1ad4e950e9a8b272433c2d))
* remove Teams-only content merged from upstream ([032bd59](https://github.com/Taylor8484/outlook-for-linux/commit/032bd593707bcbcefccab55e13607b83bd9af000))
* **roadmap:** phone passkeys now work through the browser backend ([#3271](https://github.com/Taylor8484/outlook-for-linux/issues/3271)) ([26a156d](https://github.com/Taylor8484/outlook-for-linux/commit/26a156d756b866df7fa1b22c43becd854c778315))
* **roadmap:** track WebAuthn on Linux and the Flatpak libfido2 bundle ([#3024](https://github.com/Taylor8484/outlook-for-linux/issues/3024)) ([d6a427e](https://github.com/Taylor8484/outlook-for-linux/commit/d6a427e8a0bdcca167dd9f45301daaab0bc2c653)), closes [#3008](https://github.com/Taylor8484/outlook-for-linux/issues/3008)
* **security:** align the security docs with the code and drop the unused token encryption path ([#3248](https://github.com/Taylor8484/outlook-for-linux/issues/3248)) ([cbb439d](https://github.com/Taylor8484/outlook-for-linux/commit/cbb439de1e1c9a68df2214488cc47dced3ac01ec))
* **troubleshooting:** add XWayland screen sharing issue ([#3088](https://github.com/Taylor8484/outlook-for-linux/issues/3088)) ([a3dc2cb](https://github.com/Taylor8484/outlook-for-linux/commit/a3dc2cbe1e741c49899f9e55a70ae8e2d8a307b3))
* **troubleshooting:** describe the insert-key prompt on the stuck passkey screen ([#3227](https://github.com/Taylor8484/outlook-for-linux/issues/3227)) ([34e8734](https://github.com/Taylor8484/outlook-for-linux/commit/34e8734e5668ce081765a5f73dbcb1a4c5e84a70))
* **troubleshooting:** document hardware-observe fix for snap netlink denials ([#3097](https://github.com/Taylor8484/outlook-for-linux/issues/3097)) ([d1643b4](https://github.com/Taylor8484/outlook-for-linux/commit/d1643b43c74493f45df4b3f95ddc75469476408d)), closes [#3096](https://github.com/Taylor8484/outlook-for-linux/issues/3096)
* **troubleshooting:** explain the stuck passkey sign-in screen ([#3109](https://github.com/Taylor8484/outlook-for-linux/issues/3109)) ([cb6f53b](https://github.com/Taylor8484/outlook-for-linux/commit/cb6f53bad64f9e3015951cbcd76f04488a6fb5a4))
* **troubleshooting:** link browser extensions that open calendar meeting links in the app ([#3268](https://github.com/Taylor8484/outlook-for-linux/issues/3268)) ([dd92921](https://github.com/Taylor8484/outlook-for-linux/commit/dd92921a9f6d03e217d9107575b4ddb14465de3b))
* **troubleshooting:** note tenants that only accept a passkey or security key ([#3243](https://github.com/Taylor8484/outlook-for-linux/issues/3243)) ([3a8b0d4](https://github.com/Taylor8484/outlook-for-linux/commit/3a8b0d40b0523dde4031756f777093cdfd9c21a6))
* **troubleshooting:** update fontconfig cache clearing steps ([#3093](https://github.com/Taylor8484/outlook-for-linux/issues/3093)) ([2e19058](https://github.com/Taylor8484/outlook-for-linux/commit/2e19058a9b9eb517f1ce4a240c9eb82ba2f08b8f))


### CI/CD

* clear the awaiting-feedback label on inline replies from fork PRs ([#2993](https://github.com/Taylor8484/outlook-for-linux/issues/2993)) ([d1ed961](https://github.com/Taylor8484/outlook-for-linux/commit/d1ed9614297dfa80c7e1735dcb63a5bb743d26e9))
* fail the audit on high advisories in production dependencies ([#3308](https://github.com/Taylor8484/outlook-for-linux/issues/3308)) ([8851784](https://github.com/Taylor8484/outlook-for-linux/commit/885178479ea1428e13d7bac09f3e554eb7c87e11))
* **flatpak:** fix the smoke build's app module and use Flathub's builder ([#3118](https://github.com/Taylor8484/outlook-for-linux/issues/3118)) ([39ac73b](https://github.com/Taylor8484/outlook-for-linux/commit/39ac73bb0e8f113fabc8b30aed980fc12ca1166f))
* group the codeql-action bumps so init, autobuild and analyze move together ([#3313](https://github.com/Taylor8484/outlook-for-linux/issues/3313)) ([145da3e](https://github.com/Taylor8484/outlook-for-linux/commit/145da3ea0687abd0f5d78d6cb6f5073624584b2d))
* guard release-please PR output against empty step env ([#3017](https://github.com/Taylor8484/outlook-for-linux/issues/3017)) ([7de6f20](https://github.com/Taylor8484/outlook-for-linux/commit/7de6f203b7144cfd05f609157743e0d290db6f2c))
* keep release-please green when no release PR is opened ([41860ce](https://github.com/Taylor8484/outlook-for-linux/commit/41860ceff09cd94f3a117d9b8a8213986b10d19f))
* **release:** attest release artifacts and pin the remaining actions ([#3272](https://github.com/Taylor8484/outlook-for-linux/issues/3272)) ([0cbdc5b](https://github.com/Taylor8484/outlook-for-linux/commit/0cbdc5b8513c79263ed678143c313cab01c9199c))
* sign the release rpms so RPM 6 installs them ([#3316](https://github.com/Taylor8484/outlook-for-linux/issues/3316)) ([8e473c5](https://github.com/Taylor8484/outlook-for-linux/commit/8e473c519db46174df5c59276bf5407f03847ce8))
* **snap:** set the store credential only on the steps that publish ([#3246](https://github.com/Taylor8484/outlook-for-linux/issues/3246)) ([5e2cf1f](https://github.com/Taylor8484/outlook-for-linux/commit/5e2cf1ff89e72a0c6bce7b3dd8aac32e8cd46824))


### Testing

* **e2e:** match WebAuthn hiding and wait out the sign-in redirect ([d936c9f](https://github.com/Taylor8484/outlook-for-linux/commit/d936c9f02ae453864bcbcca9eda6576ff5a051f9))


### Maintenance

* bootstrap release-please at the 2.0.0 re-fork ([24a4211](https://github.com/Taylor8484/outlook-for-linux/commit/24a4211815c232861e1949bab6cee0cf2164734c))
* **config:** move the flat-name removal from 2.32.0 to 2.36.0 ([#3219](https://github.com/Taylor8484/outlook-for-linux/issues/3219)) ([f924257](https://github.com/Taylor8484/outlook-for-linux/commit/f9242577a5587a27d47e7e4406fbc86ff1a120ec))
* **deps-dev:** bump @playwright/test in the minor-and-patch group ([#2977](https://github.com/Taylor8484/outlook-for-linux/issues/2977)) ([23e32d6](https://github.com/Taylor8484/outlook-for-linux/commit/23e32d6dc848233fe6182296c224e8c6e1f1e25a))
* **deps-dev:** bump brace-expansion from 1.1.18 to 1.1.21 ([#3040](https://github.com/Taylor8484/outlook-for-linux/issues/3040)) ([f6337d0](https://github.com/Taylor8484/outlook-for-linux/commit/f6337d0fe14bc11fe6056a0feb1277af7e77c93e))
* **deps-dev:** bump electron ([#3283](https://github.com/Taylor8484/outlook-for-linux/issues/3283)) ([df16d52](https://github.com/Taylor8484/outlook-for-linux/commit/df16d524656c90fd75bd4e1a87443bfe6861cd77))
* **deps-dev:** bump electron from 44.9.0 to 44.9.1 ([#3137](https://github.com/Taylor8484/outlook-for-linux/issues/3137)) ([4b0e5fc](https://github.com/Taylor8484/outlook-for-linux/commit/4b0e5fc895c99e6f2fd96209979b3127947adcb6))
* **deps-dev:** bump eslint ([#3170](https://github.com/Taylor8484/outlook-for-linux/issues/3170)) ([a1d9a61](https://github.com/Taylor8484/outlook-for-linux/commit/a1d9a6196c45cc39ca6f48d90f62008f940dc553))
* **deps-dev:** bump follow-redirects from 1.16.0 to 1.16.1 ([#3122](https://github.com/Taylor8484/outlook-for-linux/issues/3122)) ([989086e](https://github.com/Taylor8484/outlook-for-linux/commit/989086e008d8a54c36cd79259a72944a9699fb60))
* **deps-dev:** bump follow-redirects from 1.16.1 to 1.16.2 ([#3159](https://github.com/Taylor8484/outlook-for-linux/issues/3159)) ([c10b384](https://github.com/Taylor8484/outlook-for-linux/commit/c10b3844f7939949f67dc04550131c8de2f363c9))
* **deps-dev:** bump globals ([#3062](https://github.com/Taylor8484/outlook-for-linux/issues/3062)) ([12cbfd4](https://github.com/Taylor8484/outlook-for-linux/commit/12cbfd4dcaa89980537262253e20a171ff4c7839))
* **deps-dev:** bump http-cache-semantics from 4.2.0 to 4.3.0 ([#3072](https://github.com/Taylor8484/outlook-for-linux/issues/3072)) ([3aa453c](https://github.com/Taylor8484/outlook-for-linux/commit/3aa453c0583c53266e4f981f456c0902f5ee8b8d))
* **deps-dev:** bump qs from 6.16.0 to 6.17.1 ([#3156](https://github.com/Taylor8484/outlook-for-linux/issues/3156)) ([987516b](https://github.com/Taylor8484/outlook-for-linux/commit/987516b74852e2cf6dc8efbdc595d0fdc99c84f0))
* **deps-dev:** bump the minor-and-patch group with 2 updates ([#3100](https://github.com/Taylor8484/outlook-for-linux/issues/3100)) ([275fa76](https://github.com/Taylor8484/outlook-for-linux/commit/275fa76395cb65457e80d797b223b5dbed8c6a69))
* **deps-dev:** bump the minor-and-patch group with 3 updates ([#3250](https://github.com/Taylor8484/outlook-for-linux/issues/3250)) ([a9bbc5d](https://github.com/Taylor8484/outlook-for-linux/commit/a9bbc5d71df08cbf518ca64cdffd9070c92ae14b))
* **deps-dev:** bump the minor-and-patch group with 3 updates ([#3326](https://github.com/Taylor8484/outlook-for-linux/issues/3326)) ([724d939](https://github.com/Taylor8484/outlook-for-linux/commit/724d93939d2abe93e7dcdeb45f2e248ffe5c280f))
* **deps-dev:** bump undici from 6.28.0 to 6.29.0 ([#3039](https://github.com/Taylor8484/outlook-for-linux/issues/3039)) ([ba51c8f](https://github.com/Taylor8484/outlook-for-linux/commit/ba51c8f7813d6b07550a8a2ca8ff47c3e7156f36))
* **deps-dev:** bump undici from 6.29.0 to 6.29.1 ([#3135](https://github.com/Taylor8484/outlook-for-linux/issues/3135)) ([f250e78](https://github.com/Taylor8484/outlook-for-linux/commit/f250e786940e22e1807c856cec59690a4755d78f))
* **deps:** bump actions/deploy-pages from 5.0.0 to 5.0.1 ([#3045](https://github.com/Taylor8484/outlook-for-linux/issues/3045)) ([36df800](https://github.com/Taylor8484/outlook-for-linux/commit/36df800ced5d9187f79c9935914f0aaf920e6c38))
* **deps:** bump actions/setup-node from 7.0.0 to 7.1.0 ([#3163](https://github.com/Taylor8484/outlook-for-linux/issues/3163)) ([f2cfb01](https://github.com/Taylor8484/outlook-for-linux/commit/f2cfb01d31091b4b7938a993605ab6d7f6d3477c))
* **deps:** bump actions/upload-artifact from 7.0.1 to 7.0.2 ([#3166](https://github.com/Taylor8484/outlook-for-linux/issues/3166)) ([d0d0fce](https://github.com/Taylor8484/outlook-for-linux/commit/d0d0fce6e28e42568589dee4299ef00481027466))
* **deps:** bump body-parser from 1.20.6 to 1.20.9 in /docs-site ([#3139](https://github.com/Taylor8484/outlook-for-linux/issues/3139)) ([1908d0b](https://github.com/Taylor8484/outlook-for-linux/commit/1908d0b981a853df5ebfadd58c5f7aec8edd2ae5))
* **deps:** bump brace-expansion from 5.0.9 to 5.0.12 in /docs-site ([#3041](https://github.com/Taylor8484/outlook-for-linux/issues/3041)) ([ed60305](https://github.com/Taylor8484/outlook-for-linux/commit/ed603056943300cd60632a4473390d070cfef53c))
* **deps:** bump canonical/setup-lxd ([#3046](https://github.com/Taylor8484/outlook-for-linux/issues/3046)) ([cb1e6b2](https://github.com/Taylor8484/outlook-for-linux/commit/cb1e6b24c2424a2d00a8078be45a8b585fa5721f))
* **deps:** bump canonical/setup-lxd ([#3165](https://github.com/Taylor8484/outlook-for-linux/issues/3165)) ([cb3aaec](https://github.com/Taylor8484/outlook-for-linux/commit/cb3aaec4283e2da257deb7a59c579e87574140d9))
* **deps:** bump canonical/setup-lxd ([#3291](https://github.com/Taylor8484/outlook-for-linux/issues/3291)) ([178b700](https://github.com/Taylor8484/outlook-for-linux/commit/178b70046e5a3f760e0bbfc23320b18253da9817))
* **deps:** bump compression from 1.8.1 to 1.8.2 in /docs-site ([#3073](https://github.com/Taylor8484/outlook-for-linux/issues/3073)) ([caa6c22](https://github.com/Taylor8484/outlook-for-linux/commit/caa6c2288fb85d619557c65e9cc8d6ece11e3441))
* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 in /docs-site ([#3303](https://github.com/Taylor8484/outlook-for-linux/issues/3303)) ([4aec1c1](https://github.com/Taylor8484/outlook-for-linux/commit/4aec1c138fefc695534a32ffa53ad17a9e7295ae))
* **deps:** bump dompurify from 3.4.13 to 3.4.16 in /docs-site ([#3042](https://github.com/Taylor8484/outlook-for-linux/issues/3042)) ([9124865](https://github.com/Taylor8484/outlook-for-linux/commit/91248651504fcdbb7469f47a0a933ab9a52dcc86))
* **deps:** bump dompurify from 3.4.16 to 3.4.17 in /docs-site ([#3132](https://github.com/Taylor8484/outlook-for-linux/issues/3132)) ([e49bdcf](https://github.com/Taylor8484/outlook-for-linux/commit/e49bdcf1ad1bcfa366414b81b99e4c3387fcd158))
* **deps:** bump dompurify from 3.4.17 to 3.5.1 in /docs-site ([#3320](https://github.com/Taylor8484/outlook-for-linux/issues/3320)) ([58ac37c](https://github.com/Taylor8484/outlook-for-linux/commit/58ac37c70ec764b7a584d43e6978174418513894))
* **deps:** bump electron-store from 11.0.2 to 12.0.0 ([#3115](https://github.com/Taylor8484/outlook-for-linux/issues/3115)) ([90330af](https://github.com/Taylor8484/outlook-for-linux/commit/90330af890687ced4ccd89b385d15d34dde05273))
* **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([#3131](https://github.com/Taylor8484/outlook-for-linux/issues/3131)) ([7524a5e](https://github.com/Taylor8484/outlook-for-linux/commit/7524a5e904b27b53713dceafaaedb014b3e87dfe))
* **deps:** bump fast-uri from 3.1.8 to 3.1.9 in /docs-site ([#3136](https://github.com/Taylor8484/outlook-for-linux/issues/3136)) ([4c8a7f8](https://github.com/Taylor8484/outlook-for-linux/commit/4c8a7f8ffc001f41beb7aadcd8528909c6f82d13))
* **deps:** bump fast-uri to 3.1.8 to clear Dependabot alerts ([#3051](https://github.com/Taylor8484/outlook-for-linux/issues/3051)) ([677568b](https://github.com/Taylor8484/outlook-for-linux/commit/677568b6e3a5d6e9cca67b92c060066fc567458d))
* **deps:** bump follow-redirects from 1.16.0 to 1.16.1 in /docs-site ([#3123](https://github.com/Taylor8484/outlook-for-linux/issues/3123)) ([00897f2](https://github.com/Taylor8484/outlook-for-linux/commit/00897f21775194215939c66287eaa3ef76c4a862))
* **deps:** bump follow-redirects from 1.16.1 to 1.16.2 in /docs-site ([#3160](https://github.com/Taylor8484/outlook-for-linux/issues/3160)) ([fb572a4](https://github.com/Taylor8484/outlook-for-linux/commit/fb572a4fbbd0111258910c1b0c6e2032675f1fa4))
* **deps:** bump github/codeql-action from 4.37.9 to 4.38.2 ([#3047](https://github.com/Taylor8484/outlook-for-linux/issues/3047)) ([460a962](https://github.com/Taylor8484/outlook-for-linux/commit/460a962657ba42131468a17e4dab0302facfaf41))
* **deps:** bump github/codeql-action from 4.38.2 to 4.39.1 ([#3167](https://github.com/Taylor8484/outlook-for-linux/issues/3167)) ([1c222b1](https://github.com/Taylor8484/outlook-for-linux/commit/1c222b1f83e899e01e8828f5463e7741deae9e66))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable-pr.yml ([#3043](https://github.com/Taylor8484/outlook-for-linux/issues/3043)) ([ec737c1](https://github.com/Taylor8484/outlook-for-linux/commit/ec737c1b5bfb9d12f70b2259551ad57ca4ec763b))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable-pr.yml ([#3292](https://github.com/Taylor8484/outlook-for-linux/issues/3292)) ([35806d9](https://github.com/Taylor8484/outlook-for-linux/commit/35806d9662d4e09dec21904efc1983a2f31cbb25))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable.yml ([#3044](https://github.com/Taylor8484/outlook-for-linux/issues/3044)) ([fa89472](https://github.com/Taylor8484/outlook-for-linux/commit/fa89472205246bdd6c309d1a997f5f1a9a01f3a3))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable.yml ([#3164](https://github.com/Taylor8484/outlook-for-linux/issues/3164)) ([a38355d](https://github.com/Taylor8484/outlook-for-linux/commit/a38355da1b1f53fb3fb500a419f1c53ec6e49a23))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable.yml ([#3318](https://github.com/Taylor8484/outlook-for-linux/issues/3318)) ([733037a](https://github.com/Taylor8484/outlook-for-linux/commit/733037ad2c18a2cb6e4284ce02098f5da8b0d99c))
* **deps:** bump http-cache-semantics from 4.2.0 to 4.3.0 in /docs-site ([#3077](https://github.com/Taylor8484/outlook-for-linux/issues/3077)) ([9cb20f1](https://github.com/Taylor8484/outlook-for-linux/commit/9cb20f19098f81bacb757ddbe62e5a2989705f14))
* **deps:** bump http-proxy-middleware in /docs-site ([#3296](https://github.com/Taylor8484/outlook-for-linux/issues/3296)) ([90bfad1](https://github.com/Taylor8484/outlook-for-linux/commit/90bfad172e052fabed75dc4515a0520511ce390c))
* **deps:** bump image-size from 2.0.2 to 2.0.4 in /docs-site ([#3006](https://github.com/Taylor8484/outlook-for-linux/issues/3006)) ([d575b50](https://github.com/Taylor8484/outlook-for-linux/commit/d575b500dc560ea0c7437101c366ec5644025f51))
* **deps:** bump ip-address from 10.4.0 to 10.7.2 ([#3029](https://github.com/Taylor8484/outlook-for-linux/issues/3029)) ([49ba414](https://github.com/Taylor8484/outlook-for-linux/commit/49ba4148bc1f6feebf15a4767d1d152f002316be))
* **deps:** bump ip-address from 10.7.2 to 10.7.5 ([#3134](https://github.com/Taylor8484/outlook-for-linux/issues/3134)) ([c935e45](https://github.com/Taylor8484/outlook-for-linux/commit/c935e45f519710d106f122c9aa9544355868bd3a))
* **deps:** bump joi from 17.13.7 to 17.13.8 in /docs-site ([#3074](https://github.com/Taylor8484/outlook-for-linux/issues/3074)) ([b982e1c](https://github.com/Taylor8484/outlook-for-linux/commit/b982e1c05979aefd878cd42107e3fbe83bc08006))
* **deps:** bump joi from 17.13.8 to 17.13.9 in /docs-site ([#3179](https://github.com/Taylor8484/outlook-for-linux/issues/3179)) ([4e89226](https://github.com/Taylor8484/outlook-for-linux/commit/4e8922644976f5857b5323f54a0ed4dd0266e0cc))
* **deps:** bump katex and mermaid in /docs-site ([#3224](https://github.com/Taylor8484/outlook-for-linux/issues/3224)) ([da7b77c](https://github.com/Taylor8484/outlook-for-linux/commit/da7b77cf8db4de802b1a2884815c19979bf2f7b5))
* **deps:** bump launch-editor from 2.14.1 to 2.14.2 in /docs-site ([#3124](https://github.com/Taylor8484/outlook-for-linux/issues/3124)) ([ab894a8](https://github.com/Taylor8484/outlook-for-linux/commit/ab894a81cdb6d1cbc8b2f42cc14060a0b79d41b1))
* **deps:** bump minimatch from 10.2.5 to 11.0.5 in /docs-site ([#3190](https://github.com/Taylor8484/outlook-for-linux/issues/3190)) ([335b0c1](https://github.com/Taylor8484/outlook-for-linux/commit/335b0c14dae10cda9518fddbf5dd3310ebaf6c4a))
* **deps:** bump minimatch from 11.0.5 to 11.0.10 in /docs-site ([#3293](https://github.com/Taylor8484/outlook-for-linux/issues/3293)) ([a3ac7ba](https://github.com/Taylor8484/outlook-for-linux/commit/a3ac7ba64a9bc7fcd4c36550e23a9c388fa81383))
* **deps:** bump mqtt in the minor-and-patch group ([#2997](https://github.com/Taylor8484/outlook-for-linux/issues/2997)) ([a3900bf](https://github.com/Taylor8484/outlook-for-linux/commit/a3900bff1e9b5d6cabd560e6466f37de05a2ee7a))
* **deps:** bump postcss-selector-parser in /docs-site ([#3147](https://github.com/Taylor8484/outlook-for-linux/issues/3147)) ([8a5a300](https://github.com/Taylor8484/outlook-for-linux/commit/8a5a300d84452af5e78b2c32e9140e1c0d47cbe1))
* **deps:** bump proxy-addr from 2.0.7 to 2.0.8 in /docs-site ([#3076](https://github.com/Taylor8484/outlook-for-linux/issues/3076)) ([a366d61](https://github.com/Taylor8484/outlook-for-linux/commit/a366d613c72651c51d15f69d71c546a12e320f45))
* **deps:** bump qs from 6.16.0 to 6.17.1 in /docs-site ([#3157](https://github.com/Taylor8484/outlook-for-linux/issues/3157)) ([a763e38](https://github.com/Taylor8484/outlook-for-linux/commit/a763e38cb4f6701d57d1b6755979ef86b0289283))
* **deps:** bump shell-quote from 1.10.0 to 1.12.0 in /docs-site ([#3078](https://github.com/Taylor8484/outlook-for-linux/issues/3078)) ([53e3af1](https://github.com/Taylor8484/outlook-for-linux/commit/53e3af1d97f8c336a3d0727492d5667461e7e304))
* **deps:** bump source-map-js from 1.2.1 to 1.2.2 in /docs-site ([#3075](https://github.com/Taylor8484/outlook-for-linux/issues/3075)) ([64d64c1](https://github.com/Taylor8484/outlook-for-linux/commit/64d64c177b1e74db39d1cf590a71b8afd0b4ddf0))
* **deps:** bump terser from 5.46.0 to 5.51.4 in /docs-site ([#3302](https://github.com/Taylor8484/outlook-for-linux/issues/3302)) ([b0e073c](https://github.com/Taylor8484/outlook-for-linux/commit/b0e073cad90bcfadfb13a668f6a0b8ee6dc12816))
* **deps:** bump the codeql-action group with 3 updates ([#3317](https://github.com/Taylor8484/outlook-for-linux/issues/3317)) ([3de9793](https://github.com/Taylor8484/outlook-for-linux/commit/3de97934d82cc703b102c0bc597b9ea3281a33fe))
* **deps:** bump the minor-and-patch group in /docs-site with 2 updates ([#2978](https://github.com/Taylor8484/outlook-for-linux/issues/2978)) ([9482841](https://github.com/Taylor8484/outlook-for-linux/commit/94828411ceec5f1986d65dd32d7c99ef355792a8))
* **deps:** bump the minor-and-patch group in /docs-site with 2 updates ([#3116](https://github.com/Taylor8484/outlook-for-linux/issues/3116)) ([d277244](https://github.com/Taylor8484/outlook-for-linux/commit/d277244996885fb833f01c8a8ac5841815f90ae2))
* **deps:** bump the minor-and-patch group with 2 updates ([#3026](https://github.com/Taylor8484/outlook-for-linux/issues/3026)) ([fac9934](https://github.com/Taylor8484/outlook-for-linux/commit/fac9934e8424925ff3c07a7f7c834406c7c24268))
* **deps:** bump the minor-and-patch group with 2 updates ([#3146](https://github.com/Taylor8484/outlook-for-linux/issues/3146)) ([8cee421](https://github.com/Taylor8484/outlook-for-linux/commit/8cee421b3106210bc8182961e3f868f9e4c09f7b))
* **deps:** bump the minor-and-patch group with 2 updates ([#3319](https://github.com/Taylor8484/outlook-for-linux/issues/3319)) ([32dd4fb](https://github.com/Taylor8484/outlook-for-linux/commit/32dd4fb418048b00c3a754c890de0db04d52417a))
* **deps:** bump the minor-and-patch group with 3 updates ([#3114](https://github.com/Taylor8484/outlook-for-linux/issues/3114)) ([d86551f](https://github.com/Taylor8484/outlook-for-linux/commit/d86551f7943df73136941ccdc15bd64d03d46e21))
* **deps:** bump the minor-and-patch group with 3 updates ([#3205](https://github.com/Taylor8484/outlook-for-linux/issues/3205)) ([2758e3e](https://github.com/Taylor8484/outlook-for-linux/commit/2758e3ea85337c36ca38b796803a03121fcb4911))
* **deps:** bump the minor-and-patch group with 3 updates ([#3354](https://github.com/Taylor8484/outlook-for-linux/issues/3354)) ([b1aa1d3](https://github.com/Taylor8484/outlook-for-linux/commit/b1aa1d3e3c4fedf82bbb3ba4f57054c0b60790a3))
* **deps:** bump undici from 7.29.0 to 7.30.0 in /docs-site ([#3028](https://github.com/Taylor8484/outlook-for-linux/issues/3028)) ([f0aea9b](https://github.com/Taylor8484/outlook-for-linux/commit/f0aea9b8bddce2a0f080599132e01d3970da6a79))
* **deps:** bump undici from 7.30.0 to 7.30.1 in /docs-site ([#3138](https://github.com/Taylor8484/outlook-for-linux/issues/3138)) ([761fd62](https://github.com/Taylor8484/outlook-for-linux/commit/761fd62247338c5ff1f9173afdcb15002e597927))
* **deps:** bump webpack-dev-middleware in /docs-site ([#3301](https://github.com/Taylor8484/outlook-for-linux/issues/3301)) ([07d3ecd](https://github.com/Taylor8484/outlook-for-linux/commit/07d3ecd4cfa31b84605a274aa68a973216ad55ed))
* **deps:** bump ws from 7.5.11 to 7.5.14 in /docs-site ([#3300](https://github.com/Taylor8484/outlook-for-linux/issues/3300)) ([f0b09da](https://github.com/Taylor8484/outlook-for-linux/commit/f0b09dac4a8c76d999ff33f9955fad5c8e788d8d))
* **deps:** bump ws from 8.21.0 to 8.23.1 ([#3299](https://github.com/Taylor8484/outlook-for-linux/issues/3299)) ([f4f8a2d](https://github.com/Taylor8484/outlook-for-linux/commit/f4f8a2db7cc2ebcc691d4964923a0f4838e04750))
* **develop-outlook:** release 2.1.0 ([#1](https://github.com/Taylor8484/outlook-for-linux/issues/1)) ([fdf25f1](https://github.com/Taylor8484/outlook-for-linux/commit/fdf25f18254348309c6ddadc7096ed881441ffb3))
* **develop-outlook:** release 2.1.1 ([#2](https://github.com/Taylor8484/outlook-for-linux/issues/2)) ([807860f](https://github.com/Taylor8484/outlook-for-linux/commit/807860f2900c1aee56b464d40dafcac2aec1d512))
* **develop-outlook:** release 2.1.2 ([#5](https://github.com/Taylor8484/outlook-for-linux/issues/5)) ([00ab0a6](https://github.com/Taylor8484/outlook-for-linux/commit/00ab0a636b273654dda211727e962cc9d246b111))
* **develop-outlook:** release 2.2.0 ([#6](https://github.com/Taylor8484/outlook-for-linux/issues/6)) ([fc96f56](https://github.com/Taylor8484/outlook-for-linux/commit/fc96f56c803e1859bca9bb5cf5a82a759fc491a1))
* **develop-outlook:** release 2.3.0 ([#7](https://github.com/Taylor8484/outlook-for-linux/issues/7)) ([2f0ba83](https://github.com/Taylor8484/outlook-for-linux/commit/2f0ba83ece4e43f784bfccf86e650a43b3486bae))
* **develop-outlook:** release 2.4.0 ([c73aa7c](https://github.com/Taylor8484/outlook-for-linux/commit/c73aa7c45169b3f6523c2b156c3175300ff693c5))
* **develop-outlook:** release 2.4.0 ([0d38aee](https://github.com/Taylor8484/outlook-for-linux/commit/0d38aeef27e6fed580d22ab2502b98bed456fc9f))
* **main:** release 2.22.0 ([#2974](https://github.com/Taylor8484/outlook-for-linux/issues/2974)) ([88a50c5](https://github.com/Taylor8484/outlook-for-linux/commit/88a50c5fd60dc115d371b0be719f682dcaba092e))
* **main:** release 2.23.0 ([#2987](https://github.com/Taylor8484/outlook-for-linux/issues/2987)) ([69311c6](https://github.com/Taylor8484/outlook-for-linux/commit/69311c610f4a6504aa163ed736a244a50ee5cf1d))
* **main:** release 2.24.0 ([#3010](https://github.com/Taylor8484/outlook-for-linux/issues/3010)) ([38d1c43](https://github.com/Taylor8484/outlook-for-linux/commit/38d1c4319f7c8ad04125a960ef12b82086d89ec0))
* **main:** release 2.25.0 ([#3056](https://github.com/Taylor8484/outlook-for-linux/issues/3056)) ([89882ce](https://github.com/Taylor8484/outlook-for-linux/commit/89882ce6ed1a1250589e4a84d7d4876639cdf251))
* **main:** release 2.26.0 ([#3090](https://github.com/Taylor8484/outlook-for-linux/issues/3090)) ([3664820](https://github.com/Taylor8484/outlook-for-linux/commit/36648206b6a82a26debef1210c7db161de8236bf))
* **main:** release 2.27.0 ([#3110](https://github.com/Taylor8484/outlook-for-linux/issues/3110)) ([5bd62bd](https://github.com/Taylor8484/outlook-for-linux/commit/5bd62bddefb74aefe772eda6ae41353f6dd1b492))
* **main:** release 2.28.0 ([#3117](https://github.com/Taylor8484/outlook-for-linux/issues/3117)) ([3b435f5](https://github.com/Taylor8484/outlook-for-linux/commit/3b435f5644fa5dbad1c0fdd0a52bff75a5e66ff5))
* **main:** release 2.29.0 ([#3133](https://github.com/Taylor8484/outlook-for-linux/issues/3133)) ([c7a87f5](https://github.com/Taylor8484/outlook-for-linux/commit/c7a87f5346238aeb2541cf788c2de065e6597920))
* **main:** release 2.30.0 ([#3158](https://github.com/Taylor8484/outlook-for-linux/issues/3158)) ([9e34f4a](https://github.com/Taylor8484/outlook-for-linux/commit/9e34f4ac82f3375fc7754ab351112b8eb6215151))
* **main:** release 2.31.0 ([#3189](https://github.com/Taylor8484/outlook-for-linux/issues/3189)) ([c738da0](https://github.com/Taylor8484/outlook-for-linux/commit/c738da0a8586715a77bf62038f11fccec4d5fd40))
* **main:** release 2.31.1 ([#3208](https://github.com/Taylor8484/outlook-for-linux/issues/3208)) ([9b395e2](https://github.com/Taylor8484/outlook-for-linux/commit/9b395e2d5ca9122eb564aef3faa10ba775d96ddc))
* **main:** release 2.32.0 ([#3210](https://github.com/Taylor8484/outlook-for-linux/issues/3210)) ([cd48efd](https://github.com/Taylor8484/outlook-for-linux/commit/cd48efd89aeba615706170b736508f22d9ff6432))
* **main:** release 2.32.1 ([#3220](https://github.com/Taylor8484/outlook-for-linux/issues/3220)) ([2a810d2](https://github.com/Taylor8484/outlook-for-linux/commit/2a810d21a62c8e579c5bbef837ac16cc7e36519a))
* **main:** release 2.33.0 ([#3221](https://github.com/Taylor8484/outlook-for-linux/issues/3221)) ([a6a098a](https://github.com/Taylor8484/outlook-for-linux/commit/a6a098a447df700cd088dcbbd0636e7506acd4b9))
* **main:** release 2.33.1 ([#3256](https://github.com/Taylor8484/outlook-for-linux/issues/3256)) ([dfb008b](https://github.com/Taylor8484/outlook-for-linux/commit/dfb008b7fa9e6e10a2c666517efe146a74adabd4))
* **main:** release 2.34.0 ([#3270](https://github.com/Taylor8484/outlook-for-linux/issues/3270)) ([86fae46](https://github.com/Taylor8484/outlook-for-linux/commit/86fae46f0eb0416d679ae2af6b474e6f2f84d0c7))
* **main:** release 2.35.0 ([#3323](https://github.com/Taylor8484/outlook-for-linux/issues/3323)) ([c070791](https://github.com/Taylor8484/outlook-for-linux/commit/c0707914d7b60771adf20d0b2f1232e8ac3ab84b))
* merge develop-outlook release 2.3.0 into the security branch ([60fbf14](https://github.com/Taylor8484/outlook-for-linux/commit/60fbf14ef5233a732f4a02055b2af27dc9abd23e))
* merge upstream teams-for-linux v2.35 security fixes ([6481df8](https://github.com/Taylor8484/outlook-for-linux/commit/6481df8807630f5f22d15e6103ffbcd5bfe5db13))
* merge upstream teams-for-linux v2.35.0 ([e7ac676](https://github.com/Taylor8484/outlook-for-linux/commit/e7ac676564592bb1daef57647b628431771052ca))
* merge upstream teams-for-linux v2.35.0 ([#4](https://github.com/Taylor8484/outlook-for-linux/issues/4)) ([12ac1ad](https://github.com/Taylor8484/outlook-for-linux/commit/12ac1adbda9c9ec01389f1c806f524129213f091))
* reconnect develop-outlook to the teams-for-linux history ([6442822](https://github.com/Taylor8484/outlook-for-linux/commit/64428228e4a0dfc48ee66382c6d0023fc80ebc93))
* reconnect develop-outlook to the teams-for-linux history ([e2eec96](https://github.com/Taylor8484/outlook-for-linux/commit/e2eec96598d622120b14a281ad03305d4aa08c15))
* remove the finished smartcard PIN spike script ([#3200](https://github.com/Taylor8484/outlook-for-linux/issues/3200)) ([e630b24](https://github.com/Taylor8484/outlook-for-linux/commit/e630b2459908e47f31cfe35d21b2b0ae32b8e635))
* stop committing .claude/settings.local.json ([#3280](https://github.com/Taylor8484/outlook-for-linux/issues/3280)) ([d635681](https://github.com/Taylor8484/outlook-for-linux/commit/d6356814a8ce361f787e8acd725c757eca688b11))
* update release artifacts (appdata, lock file, contributors) ([1fa24a2](https://github.com/Taylor8484/outlook-for-linux/commit/1fa24a2340761d29be152d2a78201265d0cb5cdb))

### Thanks

Big thanks to @app/github-actions for contributing to this release.

## [2.4.0](https://github.com/Taylor8484/outlook-for-linux/compare/v2.3.0...v2.4.0) (2026-12-15)


### Features

* add discoverable user themes ([#3081](https://github.com/Taylor8484/outlook-for-linux/issues/3081)) ([2084629](https://github.com/Taylor8484/outlook-for-linux/commit/2084629225fe3a0e3609dc88f44db6193b7485b2))
* add session D-Bus controls and Teams state signals ([#3059](https://github.com/Taylor8484/outlook-for-linux/issues/3059)) ([0b63f8d](https://github.com/Taylor8484/outlook-for-linux/commit/0b63f8df4614910c25fd15050af1557a9827fcdc))
* **auth:** add auth.allowLoopbackFor for Okta FastPass ([#3295](https://github.com/Taylor8484/outlook-for-linux/issues/3295)) ([42548fd](https://github.com/Taylor8484/outlook-for-linux/commit/42548fd595261e8fac0eae31de990ec0eecb2b4c))
* **auth:** add auth.basic.hosts to choose which servers receive basic auth credentials ([#3242](https://github.com/Taylor8484/outlook-for-linux/issues/3242)) ([f818dbc](https://github.com/Taylor8484/outlook-for-linux/commit/f818dbc6e19c74842be02e4ab5e8b26d96b1fde6))
* **auth:** experimental browser backend for phone passkeys on Linux ([#3260](https://github.com/Taylor8484/outlook-for-linux/issues/3260)) ([f32a37c](https://github.com/Taylor8484/outlook-for-linux/commit/f32a37c5d2caa0c57339abf44f0f521805ba9f9e))
* **config:** add platform.disableUrlPreviews to keep pasted links as plain URLs ([#3234](https://github.com/Taylor8484/outlook-for-linux/issues/3234)) ([16002bf](https://github.com/Taylor8484/outlook-for-linux/commit/16002bf66a0ae7eeb58b8250a6c8846c1d461e88))
* **config:** move the last 18 flat options into notifications, idleDetection, network and auth ([#3142](https://github.com/Taylor8484/outlook-for-linux/issues/3142)) ([659b81a](https://github.com/Taylor8484/outlook-for-linux/commit/659b81aecb5bf22d4c7a1d4a77be6a5364893465)), closes [#3140](https://github.com/Taylor8484/outlook-for-linux/issues/3140) [#2842](https://github.com/Taylor8484/outlook-for-linux/issues/2842)
* **config:** show deprecated options once at startup and honour nested names from CLI and env ([#3143](https://github.com/Taylor8484/outlook-for-linux/issues/3143)) ([f9f7402](https://github.com/Taylor8484/outlook-for-linux/commit/f9f7402b3abff0361f457e924e62c8159a981df7))
* **control:** declare the automation contract and generate its reference ([#3275](https://github.com/Taylor8484/outlook-for-linux/issues/3275)) ([8a1fe0a](https://github.com/Taylor8484/outlook-for-linux/commit/8a1fe0a6709a87f9ba82dc61d69c6a69684122e6))
* copy a chosen app icon into the user icon theme ([#3031](https://github.com/Taylor8484/outlook-for-linux/issues/3031)) ([f67da45](https://github.com/Taylor8484/outlook-for-linux/commit/f67da4557c54702d2e66bb6a2fc595a270cc9026))
* **dbus:** add ResetStatus to clear forced presence ([#3230](https://github.com/Taylor8484/outlook-for-linux/issues/3230)) ([b4d3e1e](https://github.com/Taylor8484/outlook-for-linux/commit/b4d3e1e80c828e42ba09fba4ba7b1d561b8b1f5d))
* **dbus:** add SetStatus presence control ([#3178](https://github.com/Taylor8484/outlook-for-linux/issues/3178)) ([5ff80b0](https://github.com/Taylor8484/outlook-for-linux/commit/5ff80b0b5fefb05e12ea2c9ade8300061d03d837))
* **dbus:** publish call participants and who is speaking ([#3214](https://github.com/Taylor8484/outlook-for-linux/issues/3214)) ([cf56d16](https://github.com/Taylor8484/outlook-for-linux/commit/cf56d165eacf3828f4cfb47fa72c79e1f104994c))
* **dbus:** support distinct service names for separate instances ([#3094](https://github.com/Taylor8484/outlook-for-linux/issues/3094)) ([8ae34ee](https://github.com/Taylor8484/outlook-for-linux/commit/8ae34ee53ef8a92adda494950d7b781c2def704d))
* **deeplink:** put the caret in the compose box after an in-page route ([#2991](https://github.com/Taylor8484/outlook-for-linux/issues/2991)) ([d4f6c7c](https://github.com/Taylor8484/outlook-for-linux/commit/d4f6c7c872877c8f22acf91f8e06d96d617560ca))
* **deps:** upgrade to Electron 44.9.0 and drop the armv7l builds ([#2995](https://github.com/Taylor8484/outlook-for-linux/issues/2995)) ([fa5b086](https://github.com/Taylor8484/outlook-for-linux/commit/fa5b086ff3566c6b7f43a87e7bcf7be82f91b1e0))
* **logging:** name slow-link chunk failures and time the initial load ([#3009](https://github.com/Taylor8484/outlook-for-linux/issues/3009)) ([207fc55](https://github.com/Taylor8484/outlook-for-linux/commit/207fc5530c66fdac6c32477ec4f8bbf5be5bbb54))
* **menu:** add Open config file and Open config folder to Settings ([#2893](https://github.com/Taylor8484/outlook-for-linux/issues/2893)) ([92d42e3](https://github.com/Taylor8484/outlook-for-linux/commit/92d42e39e2283acb6883485a6715a00e81fda8bb))
* **mqtt:** add leave command to hang up the active call ([#3002](https://github.com/Taylor8484/outlook-for-linux/issues/3002)) ([1758844](https://github.com/Taylor8484/outlook-for-linux/commit/17588444f989e34c4acf2d04daa29022a9afae46))
* **mqtt:** make calendar export over MQTT opt-in ([#3277](https://github.com/Taylor8484/outlook-for-linux/issues/3277)) ([fbf9c69](https://github.com/Taylor8484/outlook-for-linux/commit/fbf9c698b17c720439b0172abaa9ac81d65056b3))
* **mqtt:** publish the ringing call's caller to incoming-call/caller ([#3022](https://github.com/Taylor8484/outlook-for-linux/issues/3022)) ([5682444](https://github.com/Taylor8484/outlook-for-linux/commit/568244480fe166054bc6005744bf8c2eaf59a932))
* **multi-account:** a notification click switches to the profile that raised it (ADR-020 Phase 2) ([#3218](https://github.com/Taylor8484/outlook-for-linux/issues/3218)) ([0284769](https://github.com/Taylor8484/outlook-for-linux/commit/02847690d581d22d1a14cae755d27acb5a3c93eb))
* **multi-account:** aggregate unread across profiles into one tray badge (ADR-020 Phase 2) ([#2980](https://github.com/Taylor8484/outlook-for-linux/issues/2980)) ([0fa00f0](https://github.com/Taylor8484/outlook-for-linux/commit/0fa00f0845a63b5ba306fec57bae1d095abdf8c5))
* **multi-account:** attribute descendants + profile-view window-open policy (ADR-020 Phase 2) ([#2916](https://github.com/Taylor8484/outlook-for-linux/issues/2916)) ([d03f02d](https://github.com/Taylor8484/outlook-for-linux/commit/d03f02d311860cf86b331ffd2b8e508837d69983))
* **multi-account:** per-profile notification and sound switches ([#3198](https://github.com/Taylor8484/outlook-for-linux/issues/3198)) ([b6ca62e](https://github.com/Taylor8484/outlook-for-linux/commit/b6ca62e66ce54eec061ac372b103afdb5b193394))
* **multi-account:** unread indicators on the switcher pill ([#3130](https://github.com/Taylor8484/outlook-for-linux/issues/3130)) ([7adf613](https://github.com/Taylor8484/outlook-for-linux/commit/7adf613d054095f5a250336029952a70b3dae12a))
* **notifications:** size, position, margin and style options for custom toasts ([#3201](https://github.com/Taylor8484/outlook-for-linux/issues/3201)) ([13d9249](https://github.com/Taylor8484/outlook-for-linux/commit/13d9249dc39fa7ea896bab71d4a3be0b1303d4ef))
* open mailto: links in an Outlook compose window ([1d8ca56](https://github.com/Taylor8484/outlook-for-linux/commit/1d8ca56706fbcc7f1a2d93250c8f4ebc2bf7b8b7))
* run native wayland by default on deb, rpm and appimage ([#3129](https://github.com/Taylor8484/outlook-for-linux/issues/3129)) ([9b6f4eb](https://github.com/Taylor8484/outlook-for-linux/commit/9b6f4eb9236865e5de134f8c1bb2a2e90a7c07e4))
* **screen-sharing:** double-click a picker tile to start sharing ([#3036](https://github.com/Taylor8484/outlook-for-linux/issues/3036)) ([c68db5f](https://github.com/Taylor8484/outlook-for-linux/commit/c68db5f74533be23604d036838ae7a040a2d8ecf))
* **security:** refuse IPC from untrusted pages and add a navigation lock ([#3274](https://github.com/Taylor8484/outlook-for-linux/issues/3274)) ([055f2e9](https://github.com/Taylor8484/outlook-for-linux/commit/055f2e922751ee77749b0b8c81b4d6a50ccb545a))
* **tray:** overlay the presence status on the tray icon ([#3102](https://github.com/Taylor8484/outlook-for-linux/issues/3102)) ([4affa8b](https://github.com/Taylor8484/outlook-for-linux/commit/4affa8bc779a39145dda29b7888f94b7428cf00c))
* **window:** add an integrated title bar with client-side decorations ([#3174](https://github.com/Taylor8484/outlook-for-linux/issues/3174)) ([bef9b88](https://github.com/Taylor8484/outlook-for-linux/commit/bef9b88bbe6d5343d49f37200debf965a2075042))


### Bug Fixes

* **auth:** close the hidden sign-in window on every outcome ([#3333](https://github.com/Taylor8484/outlook-for-linux/issues/3333)) ([45d4549](https://github.com/Taylor8484/outlook-for-linux/commit/45d45495a8a14796b78e06d4444a6a48e426710e))
* **auth:** keep msal.cache.encryption persistent on every profile session ([#3193](https://github.com/Taylor8484/outlook-for-linux/issues/3193)) ([fa86cf0](https://github.com/Taylor8484/outlook-for-linux/commit/fa86cf029432f9cf457d64891e5b0e2024396780))
* **auth:** load teams again when sign-out lands on microsoft's signed-out page ([#3169](https://github.com/Taylor8484/outlook-for-linux/issues/3169)) ([188dd7f](https://github.com/Taylor8484/outlook-for-linux/commit/188dd7fc02c38b3814da43471a07b16130c7b9b6))
* **build:** exclude the compiled cbor-extract from the package instead of deleting it after packing ([#3209](https://github.com/Taylor8484/outlook-for-linux/issues/3209)) ([2df360e](https://github.com/Taylor8484/outlook-for-linux/commit/2df360e6a65a007356d4c5443dc4856e328be215))
* **build:** retry the snap's PipeWire package download on transient errors ([#3328](https://github.com/Taylor8484/outlook-for-linux/issues/3328)) ([b1a4381](https://github.com/Taylor8484/outlook-for-linux/commit/b1a438113475d254c8a9677b9dda2a3ab02b236f))
* **build:** ship the prebuilt cbor-extract instead of the runner-compiled copy ([#3194](https://github.com/Taylor8484/outlook-for-linux/issues/3194)) ([2247335](https://github.com/Taylor8484/outlook-for-linux/commit/22473359ddb316c81172d128cf5a628fe931c67f))
* **call:** release the screen-lock blocker when a call ends without a disconnect event ([#3339](https://github.com/Taylor8484/outlook-for-linux/issues/3339)) ([9f80a34](https://github.com/Taylor8484/outlook-for-linux/commit/9f80a3413722434659d00958c05e71b84452c453))
* cap the window icon so x11 does not drop it ([#3030](https://github.com/Taylor8484/outlook-for-linux/issues/3030)) ([e224058](https://github.com/Taylor8484/outlook-for-linux/commit/e224058999c275f3c779456ed8cd29ccbb5192b1))
* **certificate:** verify the chain and host name before accepting an allowlisted authority ([#3357](https://github.com/Taylor8484/outlook-for-linux/issues/3357)) ([83c50dc](https://github.com/Taylor8484/outlook-for-linux/commit/83c50dc7e5a8d9a7733c490835c751d3a6d3eefa))
* **config:** deep-merge object option defaults and system/user config ([#3014](https://github.com/Taylor8484/outlook-for-linux/issues/3014)) ([ab3a853](https://github.com/Taylor8484/outlook-for-linux/commit/ab3a853e56b36a1f8eaea94a33841df17bc62ea9))
* **config:** say where to find Show Updated Config in the deprecation warning ([#3217](https://github.com/Taylor8484/outlook-for-linux/issues/3217)) ([61edf0d](https://github.com/Taylor8484/outlook-for-linux/commit/61edf0d7fdd5269a2f9476c8ddbc728ad4f77d1e))
* **connection:** clear service workers after a main-frame ERR_FAILED ([#3145](https://github.com/Taylor8484/outlook-for-linux/issues/3145)) ([40bc953](https://github.com/Taylor8484/outlook-for-linux/commit/40bc953f09ea032d5f7268381336eef36f4faf5c))
* **connection:** don't reload when Teams redirects the initial load ([#3154](https://github.com/Taylor8484/outlook-for-linux/issues/3154)) ([d988e1b](https://github.com/Taylor8484/outlook-for-linux/commit/d988e1b32d9971bb21fedfc9d4fcc55c39896565)), closes [#3152](https://github.com/Taylor8484/outlook-for-linux/issues/3152)
* **custom-background:** stop downloading a background list nothing reads ([#3332](https://github.com/Taylor8484/outlook-for-linux/issues/3332)) ([7794fad](https://github.com/Taylor8484/outlook-for-linux/commit/7794fadc5e2d02014c8642978f8a2eac683ad502))
* **deeplink:** keep a running call through the fallback, on any Teams host ([#2988](https://github.com/Taylor8484/outlook-for-linux/issues/2988)) ([56e5b14](https://github.com/Taylor8484/outlook-for-linux/commit/56e5b1428e43c5ddd40825ea5add94d10150ae78))
* **deeplink:** route /meet/ links in page instead of reloading ([#3267](https://github.com/Taylor8484/outlook-for-linux/issues/3267)) ([88034dd](https://github.com/Taylor8484/outlook-for-linux/commit/88034dd57cf5c278bccc34b0ad81d2cd9768b6f3))
* **deeplink:** take a document title change as in-page route consumption ([#2985](https://github.com/Taylor8484/outlook-for-linux/issues/2985)) ([5adfcf4](https://github.com/Taylor8484/outlook-for-linux/commit/5adfcf47365a68737d739e66fc843a729cc45c47))
* **deps:** bump cross-spawn to 7.1.2 for GHSA-ghv9-86vm-4v8m ([#3298](https://github.com/Taylor8484/outlook-for-linux/issues/3298)) ([2b60b3a](https://github.com/Taylor8484/outlook-for-linux/commit/2b60b3a872ff5d30ffdf77846c0605bb420b070b))
* **deps:** bump electron to 45.3.2 to stop the screen share crash ([#3213](https://github.com/Taylor8484/outlook-for-linux/issues/3213)) ([6802c64](https://github.com/Taylor8484/outlook-for-linux/commit/6802c64189604031d438d4e4150fd2f22f397fd3))
* **deps:** override vulnerable tar, minimatch and websocket-driver ([#3336](https://github.com/Taylor8484/outlook-for-linux/issues/3336)) ([b476524](https://github.com/Taylor8484/outlook-for-linux/commit/b4765247d55b060cde71a78769f8b09c274bd3dd))
* **deps:** raise docs-site serialize-javascript override to ^7.1.3 ([#3337](https://github.com/Taylor8484/outlook-for-linux/issues/3337)) ([0873847](https://github.com/Taylor8484/outlook-for-linux/commit/0873847e8c0143c834e2214bffdc7af6d429842e))
* **docs-site:** override tinypool to 2.x for GHSA-5gmw-xhrv-c9v3 / GHSA-85c8-ppgw-ccpr ([#3104](https://github.com/Taylor8484/outlook-for-linux/issues/3104)) ([1a51275](https://github.com/Taylor8484/outlook-for-linux/commit/1a512753007fd29969652a39a66f1392d20d0718))
* fail passkey prompts fast when security key support is off ([4dd4bbe](https://github.com/Taylor8484/outlook-for-linux/commit/4dd4bbebdef847bc6bc849a0030af8fd5e0ece2e))
* **graph:** follow [@odata](https://github.com/odata).nextLink so get-calendar returns every event ([#3207](https://github.com/Taylor8484/outlook-for-linux/issues/3207)) ([a208373](https://github.com/Taylor8484/outlook-for-linux/commit/a208373506a7d61c8b6cd24a8cbfbab9fb0d1832))
* **idle:** read GNOME's idle time when powerMonitor is stuck on active ([#3279](https://github.com/Taylor8484/outlook-for-linux/issues/3279)) ([d3539ee](https://github.com/Taylor8484/outlook-for-linux/commit/d3539eeadfecc955aabb39b7e839db27a7d243fd))
* **incoming-call:** never pass caller text to the call command as an option ([#3331](https://github.com/Taylor8484/outlook-for-linux/issues/3331)) ([57f7f08](https://github.com/Taylor8484/outlook-for-linux/commit/57f7f08329e6bdf798b5d864bab8adfc80c4ce0a))
* **intune:** stop waiting on a broker that never answers ([#3255](https://github.com/Taylor8484/outlook-for-linux/issues/3255)) ([a98209a](https://github.com/Taylor8484/outlook-for-linux/commit/a98209a69043c3093f0257ee5e9834e4489acae8))
* **ipc:** contain errors thrown by IPC event listeners ([#3241](https://github.com/Taylor8484/outlook-for-linux/issues/3241)) ([76b032c](https://github.com/Taylor8484/outlook-for-linux/commit/76b032cbeee8fce0a34b2cd7838c14625c28086d))
* **ipc:** make a pending once() listener removable through the security wrapper ([#3055](https://github.com/Taylor8484/outlook-for-linux/issues/3055)) ([6c91de8](https://github.com/Taylor8484/outlook-for-linux/commit/6c91de8b3f4c1babdba9cc02b457eb12829dbbe0))
* **links:** catch openExternal rejection so unknown schemes don't exit the app ([#3049](https://github.com/Taylor8484/outlook-for-linux/issues/3049)) ([79afc94](https://github.com/Taylor8484/outlook-for-linux/commit/79afc9474f6c4cdf9c3ab0b558d096e94d087eae))
* **links:** limit links opened outside the app to web, mail, phone and Teams schemes ([#3240](https://github.com/Taylor8484/outlook-for-linux/issues/3240)) ([2104f88](https://github.com/Taylor8484/outlook-for-linux/commit/2104f88a3621bb89c7523549378ed9295dc2a77f))
* **lint:** lint the whole repo and fix the errors it surfaces ([#3015](https://github.com/Taylor8484/outlook-for-linux/issues/3015)) ([a5f8811](https://github.com/Taylor8484/outlook-for-linux/commit/a5f881169e1d14af428d4e463beb258cdea725e9))
* **logging:** disable electron-log IPC transport by default ([#3340](https://github.com/Taylor8484/outlook-for-linux/issues/3340)) ([f603dbe](https://github.com/Taylor8484/outlook-for-linux/commit/f603dbe24e517aba5712a18bc6871161c24ff9a9))
* **logging:** keep config strings, MQTT topics and link URLs out of the logs ([#3249](https://github.com/Taylor8484/outlook-for-linux/issues/3249)) ([f16cf32](https://github.com/Taylor8484/outlook-for-linux/commit/f16cf328b64ed4a5e9f1c4770300eb53873d54c8))
* **media:** give the Document PiP popup a per-launch frame name ([#3111](https://github.com/Taylor8484/outlook-for-linux/issues/3111)) ([7bf248c](https://github.com/Taylor8484/outlook-for-linux/commit/7bf248c9cc7e54831f770c7836a3fff32c801374))
* **media:** let the user resize and maximize the meeting pop-out ([#3251](https://github.com/Taylor8484/outlook-for-linux/issues/3251)) ([907566b](https://github.com/Taylor8484/outlook-for-linux/commit/907566b8dece2cb843635c335c275adcdfdd3532))
* **media:** match the PiP popup's sandbox to its opener and keep it on about:blank ([#3254](https://github.com/Taylor8484/outlook-for-linux/issues/3254)) ([a5cd536](https://github.com/Taylor8484/outlook-for-linux/commit/a5cd536202a3edfdc4fa2f09d94e183ebe52bf9e))
* **media:** restore audio-level mute detection ([#3125](https://github.com/Taylor8484/outlook-for-linux/issues/3125)) ([8aeab7c](https://github.com/Taylor8484/outlook-for-linux/commit/8aeab7c55ae39d6974603cf7e0cd498c2407c3e7))
* **media:** restore meeting pop-out by replacing Document Picture-in-Picture ([#3107](https://github.com/Taylor8484/outlook-for-linux/issues/3107)) ([7dee649](https://github.com/Taylor8484/outlook-for-linux/commit/7dee649e3a58b5e0e0d026426abef0f997f796d3)), closes [#3106](https://github.com/Taylor8484/outlook-for-linux/issues/3106)
* **menus:** use outlook-for-linux name for the theme icon manifest and desktop entry ([f12c4ab](https://github.com/Taylor8484/outlook-for-linux/commit/f12c4abbe333c081ce786f9707912e213b00b6fe))
* **mqtt:** recognize phone and call-queue calls as incoming calls ([#3021](https://github.com/Taylor8484/outlook-for-linux/issues/3021)) ([a17c77f](https://github.com/Taylor8484/outlook-for-linux/commit/a17c77fe379a3f00f3df41d8a744fc151ad06fd0)), closes [#3019](https://github.com/Taylor8484/outlook-for-linux/issues/3019)
* **mqtt:** validate commands and published values against the contract ([#3276](https://github.com/Taylor8484/outlook-for-linux/issues/3276)) ([91a9c32](https://github.com/Taylor8484/outlook-for-linux/commit/91a9c32bbeed072db4d9e2fa1fbde699ec945e64))
* **multi-account:** inject the screen-sharing script into profile views ([#2981](https://github.com/Taylor8484/outlook-for-linux/issues/2981)) ([8be6fc0](https://github.com/Taylor8484/outlook-for-linux/commit/8be6fc089fd045dfb4235269484a41abd70084d9))
* **multi-account:** keep overlay views sized to the window after maximize/restore ([#3257](https://github.com/Taylor8484/outlook-for-linux/issues/3257)) ([a2a0d4c](https://github.com/Taylor8484/outlook-for-linux/commit/a2a0d4ce8394fba07821f2f44bb5d53e96e48233))
* **multi-account:** keep profile views attached so switched-to profiles take input ([#3061](https://github.com/Taylor8484/outlook-for-linux/issues/3061)) ([a1a5ba3](https://github.com/Taylor8484/outlook-for-linux/commit/a1a5ba34b5fcece59c11490909c109f65c219bd0))
* **multi-account:** open external links and Join Meeting in the active profile ([#3262](https://github.com/Taylor8484/outlook-for-linux/issues/3262)) ([244ebb1](https://github.com/Taylor8484/outlook-for-linux/commit/244ebb1a48fa04711b85fb36776e6d791c95d6be))
* **multi-account:** refocus the active profile when the window regains focus ([#3065](https://github.com/Taylor8484/outlook-for-linux/issues/3065)) ([44579ea](https://github.com/Taylor8484/outlook-for-linux/commit/44579eae84056e8a2afefbed3e4078458b82a411))
* **multi-account:** run auth recovery on the profile that lost its session ([#3263](https://github.com/Taylor8484/outlook-for-linux/issues/3263)) ([c63494e](https://github.com/Taylor8484/outlook-for-linux/commit/c63494e5a86f48c4d4732b750117ed70874d6a4c))
* **multi-account:** window title follows the active profile ([#3069](https://github.com/Taylor8484/outlook-for-linux/issues/3069)) ([3324c0e](https://github.com/Taylor8484/outlook-for-linux/commit/3324c0edb649bd8fb659a2c38d4f7a1526795fc4))
* name nested CA option in untrusted cert log ([#3307](https://github.com/Taylor8484/outlook-for-linux/issues/3307)) ([cb94933](https://github.com/Taylor8484/outlook-for-linux/commit/cb949335744799e6648d43bdeee1ecd51afacd4f)), closes [#3305](https://github.com/Taylor8484/outlook-for-linux/issues/3305)
* **notifications:** keep electron notifications alive so clicks from the list still work ([#3126](https://github.com/Taylor8484/outlook-for-linux/issues/3126)) ([d41c13e](https://github.com/Taylor8484/outlook-for-linux/commit/d41c13efc18a88b4c20f3b19edf06e0b9814ed6b))
* **notifications:** show Teams for Linux as the notification title on Linux ([#2898](https://github.com/Taylor8484/outlook-for-linux/issues/2898)) ([e9c8795](https://github.com/Taylor8484/outlook-for-linux/commit/e9c87950380f45a76d2de7978be5605524d67eda))
* **notifications:** use options.title for web and custom paths ([#2789](https://github.com/Taylor8484/outlook-for-linux/issues/2789)) ([e9b873d](https://github.com/Taylor8484/outlook-for-linux/commit/e9b873dcaf6ca52cd8efbc12c5b182a008e286ab))
* **packaging:** declare ALSA and libgbm in the .deb Depends ([#3070](https://github.com/Taylor8484/outlook-for-linux/issues/3070)) ([29f6e9b](https://github.com/Taylor8484/outlook-for-linux/commit/29f6e9b5f3c479ecd7121b5bbb71ea0d6d494e16))
* **protocol:** handle web+msteams links from the Teams launcher ([#3162](https://github.com/Taylor8484/outlook-for-linux/issues/3162)) ([a85cef4](https://github.com/Taylor8484/outlook-for-linux/commit/a85cef4cae29675f2a41922f544bd2a4d1c3ee23))
* publish unread count over LauncherEntry with packaging-aware desktop URI (badge) ([#2970](https://github.com/Taylor8484/outlook-for-linux/issues/2970)) ([f79a179](https://github.com/Taylor8484/outlook-for-linux/commit/f79a17952f76ecfd3621c8d09254f261f4b1dc81))
* **quit:** let Teams pages unload when quitting during a call ([#3231](https://github.com/Taylor8484/outlook-for-linux/issues/3231)) ([a749fc6](https://github.com/Taylor8484/outlook-for-linux/commit/a749fc65a3fa62887f2a83fa94d86087764b4078))
* **screen-sharing:** use the full resolution when screen sharing ([#2935](https://github.com/Taylor8484/outlook-for-linux/issues/2935)) ([3f95932](https://github.com/Taylor8484/outlook-for-linux/commit/3f959320c1c010ce2adc993a5491523c812d37b6)), closes [#2933](https://github.com/Taylor8484/outlook-for-linux/issues/2933)
* **security:** block webview attach and validate sticker import bytes ([#3053](https://github.com/Taylor8484/outlook-for-linux/issues/3053)) ([9666718](https://github.com/Taylor8484/outlook-for-linux/commit/9666718a578e1171ca69f2174b5b06c2b7126c19))
* **security:** grant device permissions only to Teams, sign-in and app pages ([#3185](https://github.com/Taylor8484/outlook-for-linux/issues/3185)) ([14ffd51](https://github.com/Taylor8484/outlook-for-linux/commit/14ffd51744bdcde4bf76a9dcff219ff2692b59a3))
* **security:** harden preload modules and custom CA verification ([60b3389](https://github.com/Taylor8484/outlook-for-linux/commit/60b3389374ab3c02802b16716bdbed1162bdd823))
* **security:** harden sign-in helpers and merge upstream security fixes ([#9](https://github.com/Taylor8484/outlook-for-linux/issues/9)) ([53717df](https://github.com/Taylor8484/outlook-for-linux/commit/53717dfa90d3c680121fc3f25193842fbdd00f45))
* **security:** harden the preload IPC surface and keep credentials out of the renderer ([#3184](https://github.com/Taylor8484/outlook-for-linux/issues/3184)) ([cb1b026](https://github.com/Taylor8484/outlook-for-linux/commit/cb1b02687c114100af396c53f8f224515977eb7f))
* **security:** open untrusted in-app links outside the Teams session ([#3356](https://github.com/Taylor8484/outlook-for-linux/issues/3356)) ([9c3351c](https://github.com/Taylor8484/outlook-for-linux/commit/9c3351c2c0e57bb0696a6fdd2d60b67f9067a826))
* **security:** recognize MCAS-proxied Teams origins ([#3237](https://github.com/Taylor8484/outlook-for-linux/issues/3237)) ([f77a44f](https://github.com/Taylor8484/outlook-for-linux/commit/f77a44f90eb824b847fed99d26fbd88d38672ab6))
* **security:** run every module the preload loads in strict mode ([#3355](https://github.com/Taylor8484/outlook-for-linux/issues/3355)) ([4f7ed59](https://github.com/Taylor8484/outlook-for-linux/commit/4f7ed592dd6e871350c81866d9eafe30b758c7de))
* **security:** stop leaking ipcRenderer and pin picker IPC to app pages ([#3054](https://github.com/Taylor8484/outlook-for-linux/issues/3054)) ([ce6c9d4](https://github.com/Taylor8484/outlook-for-linux/commit/ce6c9d42b18e63dd4ac8deed296e0121c1dd591e))
* set desktopName so desktops match the window to its launcher ([17ad6e3](https://github.com/Taylor8484/outlook-for-linux/commit/17ad6e3b2a0b38635bee0d2d23e32d95234d7a08))
* set the package author email required for deb and rpm builds ([e2c42cb](https://github.com/Taylor8484/outlook-for-linux/commit/e2c42cb1984db951a0fb7c94965baeec1df73415))
* **snap:** bundle libpipewire so Wayland screen sharing uses PipeWire ([#3181](https://github.com/Taylor8484/outlook-for-linux/issues/3181)) ([bdcc638](https://github.com/Taylor8484/outlook-for-linux/commit/bdcc63896c1ecb5a8f0961c72843f123f6c21940))
* **snap:** isolate fontconfig cache to prevent square font rendering ([#3103](https://github.com/Taylor8484/outlook-for-linux/issues/3103)) ([383766c](https://github.com/Taylor8484/outlook-for-linux/commit/383766cad87da4fe163d41e770dc5efaf93048c2))
* **speakingindicator:** move the indicator above the sticker button ([#3211](https://github.com/Taylor8484/outlook-for-linux/issues/3211)) ([b1f84e0](https://github.com/Taylor8484/outlook-for-linux/commit/b1f84e05217d0c46cccf660ede102c62b593776d))
* **startup:** disable UsePortalAccentColor on Linux so the OS dark theme is followed ([#3071](https://github.com/Taylor8484/outlook-for-linux/issues/3071)) ([d308758](https://github.com/Taylor8484/outlook-for-linux/commit/d308758590cfe465bdcc6c59b185f127a9db391e)), closes [#3023](https://github.com/Taylor8484/outlook-for-linux/issues/3023)
* **stickers:** check every redirect of a URL import and ignore synthetic clicks ([#3329](https://github.com/Taylor8484/outlook-for-linux/issues/3329)) ([f5d8b57](https://github.com/Taylor8484/outlook-for-linux/commit/f5d8b57edf47a5b2fc50c170d2e94c426cb44439))
* tighten profile popups, download auto-open and HTTP auth answers ([1c520f1](https://github.com/Taylor8484/outlook-for-linux/commit/1c520f1d2bfcfeb1bbe991953eb1a8bf1948cb90))
* **webauthn:** check relayed origin and relying party ID in the main process ([56c66c4](https://github.com/Taylor8484/outlook-for-linux/commit/56c66c442318021596efcb8447a5fa4fd7da7f29))
* **webauthn:** hide webauthn from the page when no key backend will answer ([#3245](https://github.com/Taylor8484/outlook-for-linux/issues/3245)) ([b96ecaa](https://github.com/Taylor8484/outlook-for-linux/commit/b96ecaa31b2bf9b130f238e884d08ed924f5afc2))
* **webauthn:** keep native WebAuthn when a security key is plugged in ([#3264](https://github.com/Taylor8484/outlook-for-linux/issues/3264)) ([a772f22](https://github.com/Taylor8484/outlook-for-linux/commit/a772f2234d8a9d12c6f1e895d9edf0f29697d605))
* **webauthn:** log a hint when a subframe is skipped from the allowlist ([#3052](https://github.com/Taylor8484/outlook-for-linux/issues/3052)) ([e9c54ee](https://github.com/Taylor8484/outlook-for-linux/commit/e9c54eedcd3b3555fa3b8762f7b9842a5d6e339f))
* **webauthn:** skip the extraOrigins hint for Teams' own Microsoft frames ([#3341](https://github.com/Taylor8484/outlook-for-linux/issues/3341)) ([61de42f](https://github.com/Taylor8484/outlook-for-linux/commit/61de42f42cec5f6d2d47f9fecd2e41e9e52a7739)), closes [#3312](https://github.com/Taylor8484/outlook-for-linux/issues/3312)
* **webauthn:** wait for a security key instead of failing when none is plugged in ([#3168](https://github.com/Taylor8484/outlook-for-linux/issues/3168)) ([1266c3e](https://github.com/Taylor8484/outlook-for-linux/commit/1266c3e155d3cb8dd7c99ff073e1f05bc0dd5d38))
* **window:** enforce a minimum window size to prevent a 1x1 restore ([#3003](https://github.com/Taylor8484/outlook-for-linux/issues/3003)) ([d6c858c](https://github.com/Taylor8484/outlook-for-linux/commit/d6c858ca9bf1a560abea54ffd540e311f3816a38))
* **window:** show app.title in the window title to tell instances apart ([#3038](https://github.com/Taylor8484/outlook-for-linux/issues/3038)) ([7025750](https://github.com/Taylor8484/outlook-for-linux/commit/702575094a91a23a16702a5302863c09dde5e216))
* **windows:** match in-app link popups' sandbox to their opener ([#3285](https://github.com/Taylor8484/outlook-for-linux/issues/3285)) ([4e712b7](https://github.com/Taylor8484/outlook-for-linux/commit/4e712b7d5199620d5283f26e761fde5ae425ffd6))


### Code Improvements

* **ipc:** remove IPC handlers and page methods that nothing calls ([#3247](https://github.com/Taylor8484/outlook-for-linux/issues/3247)) ([8f398f9](https://github.com/Taylor8484/outlook-for-linux/commit/8f398f9899e2ed696deb93ae7d5926ccd88da56c))
* **security:** name every Teams and Microsoft host list in one module ([#3273](https://github.com/Taylor8484/outlook-for-linux/issues/3273)) ([c3ccc73](https://github.com/Taylor8484/outlook-for-linux/commit/c3ccc73f97f75dac5352927a018e413bd14568a1))
* **startup:** check disable-features tokens through a Set ([#3079](https://github.com/Taylor8484/outlook-for-linux/issues/3079)) ([afee6b1](https://github.com/Taylor8484/outlook-for-linux/commit/afee6b1e3aafc280d9ed9fd6b0512a290c494105))


### Documentation

* ADR catch-up, research index retirement and documentation sweep ([#3196](https://github.com/Taylor8484/outlook-for-linux/issues/3196)) ([ab01116](https://github.com/Taylor8484/outlook-for-linux/commit/ab011161f7f0c31051f3e6a1bcced588b1c11807))
* **adr:** add the unsandboxed popup rule to ADR-035 ([#3244](https://github.com/Taylor8484/outlook-for-linux/issues/3244)) ([7ee17b0](https://github.com/Taylor8484/outlook-for-linux/commit/7ee17b0193db3dae585d43b2d967a5f7190fd04c))
* **adr:** ADR-032 opt-in secondary window for calls, supersedes ADR-010 ([#3000](https://github.com/Taylor8484/outlook-for-linux/issues/3000)) ([b1259b9](https://github.com/Taylor8484/outlook-for-linux/commit/b1259b92a412a594ccc5036dfd4e9c4cabe81770))
* **adr:** mark ADR-018 superseded now the triage bot is retired ([#3191](https://github.com/Taylor8484/outlook-for-linux/issues/3191)) ([83e8ead](https://github.com/Taylor8484/outlook-for-linux/commit/83e8ead18d9aee4d1e27729cc0125322424b800a))
* **adr:** record why the flat-name removal moved to 2.36.0 ([#3222](https://github.com/Taylor8484/outlook-for-linux/issues/3222)) ([ec48f6c](https://github.com/Taylor8484/outlook-for-linux/commit/ec48f6c3ba9f1950618fd159321fe207294d8086))
* align the apt source file name with teamsforlinux.de ([#3177](https://github.com/Taylor8484/outlook-for-linux/issues/3177)) ([83cad6e](https://github.com/Taylor8484/outlook-for-linux/commit/83cad6e4911084a992a185e5b37d1fe5cb23f25f))
* **appimage:** note that libfuse2 is no longer required from 2.30.0 ([#3186](https://github.com/Taylor8484/outlook-for-linux/issues/3186)) ([838a12b](https://github.com/Taylor8484/outlook-for-linux/commit/838a12bfd524fbfc656599b50e99c567c9c46c5d))
* **dbus:** explain how to write a device bridge on the control API ([#3153](https://github.com/Taylor8484/outlook-for-linux/issues/3153)) ([60cd169](https://github.com/Taylor8484/outlook-for-linux/commit/60cd169e31cf48728e75d0032ef0e6654a29190b))
* describe versions relative to the release stream instead of hard-coded numbers ([#3199](https://github.com/Taylor8484/outlook-for-linux/issues/3199)) ([308b6f4](https://github.com/Taylor8484/outlook-for-linux/commit/308b6f4ee860127cdf1b92e7933e6b4c66a1fe82))
* fix dead Electron accelerator links ([#3228](https://github.com/Taylor8484/outlook-for-linux/issues/3228)) ([ca40170](https://github.com/Taylor8484/outlook-for-linux/commit/ca4017031150ec99a1cdadd07472b1ce272ddb5e))
* fix debug --logConfig flag and sample config.json ([#3306](https://github.com/Taylor8484/outlook-for-linux/issues/3306)) ([0c31d95](https://github.com/Taylor8484/outlook-for-linux/commit/0c31d95252443c93e8339c07540a0b0e10729f04))
* **flatpak:** document the TimeoutStopSec workaround for the slow shutdown ([#3223](https://github.com/Taylor8484/outlook-for-linux/issues/3223)) ([2b4119a](https://github.com/Taylor8484/outlook-for-linux/commit/2b4119a36d0ecf40a133d572b6b55ebe28ce64cb))
* link the community headset bridge and fix two shortcut rows ([#3195](https://github.com/Taylor8484/outlook-for-linux/issues/3195)) ([156aaa6](https://github.com/Taylor8484/outlook-for-linux/commit/156aaa6d27b60b72567e1e6cf7c8a8d3dabf2617))
* move CLAUDE.md to AGENTS.md (ADR-036) ([#3197](https://github.com/Taylor8484/outlook-for-linux/issues/3197)) ([c4790c0](https://github.com/Taylor8484/outlook-for-linux/commit/c4790c02562dba7136f6dfab54a5ec6234529929))
* **multiple-instances:** link a community KDE tray tool for separate instances ([#3020](https://github.com/Taylor8484/outlook-for-linux/issues/3020)) ([d8cc871](https://github.com/Taylor8484/outlook-for-linux/commit/d8cc87177cfc41ee162cfc1a8922f7fed53d208d))
* **release:** describe the automated Flathub beta bump ([#2989](https://github.com/Taylor8484/outlook-for-linux/issues/2989)) ([be313c0](https://github.com/Taylor8484/outlook-for-linux/commit/be313c07c211c7144c1ad4e950e9a8b272433c2d))
* remove Teams-only content merged from upstream ([032bd59](https://github.com/Taylor8484/outlook-for-linux/commit/032bd593707bcbcefccab55e13607b83bd9af000))
* **roadmap:** phone passkeys now work through the browser backend ([#3271](https://github.com/Taylor8484/outlook-for-linux/issues/3271)) ([26a156d](https://github.com/Taylor8484/outlook-for-linux/commit/26a156d756b866df7fa1b22c43becd854c778315))
* **roadmap:** track WebAuthn on Linux and the Flatpak libfido2 bundle ([#3024](https://github.com/Taylor8484/outlook-for-linux/issues/3024)) ([d6a427e](https://github.com/Taylor8484/outlook-for-linux/commit/d6a427e8a0bdcca167dd9f45301daaab0bc2c653)), closes [#3008](https://github.com/Taylor8484/outlook-for-linux/issues/3008)
* **security:** align the security docs with the code and drop the unused token encryption path ([#3248](https://github.com/Taylor8484/outlook-for-linux/issues/3248)) ([cbb439d](https://github.com/Taylor8484/outlook-for-linux/commit/cbb439de1e1c9a68df2214488cc47dced3ac01ec))
* **troubleshooting:** add XWayland screen sharing issue ([#3088](https://github.com/Taylor8484/outlook-for-linux/issues/3088)) ([a3dc2cb](https://github.com/Taylor8484/outlook-for-linux/commit/a3dc2cbe1e741c49899f9e55a70ae8e2d8a307b3))
* **troubleshooting:** describe the insert-key prompt on the stuck passkey screen ([#3227](https://github.com/Taylor8484/outlook-for-linux/issues/3227)) ([34e8734](https://github.com/Taylor8484/outlook-for-linux/commit/34e8734e5668ce081765a5f73dbcb1a4c5e84a70))
* **troubleshooting:** document hardware-observe fix for snap netlink denials ([#3097](https://github.com/Taylor8484/outlook-for-linux/issues/3097)) ([d1643b4](https://github.com/Taylor8484/outlook-for-linux/commit/d1643b43c74493f45df4b3f95ddc75469476408d)), closes [#3096](https://github.com/Taylor8484/outlook-for-linux/issues/3096)
* **troubleshooting:** explain the stuck passkey sign-in screen ([#3109](https://github.com/Taylor8484/outlook-for-linux/issues/3109)) ([cb6f53b](https://github.com/Taylor8484/outlook-for-linux/commit/cb6f53bad64f9e3015951cbcd76f04488a6fb5a4))
* **troubleshooting:** link browser extensions that open calendar meeting links in the app ([#3268](https://github.com/Taylor8484/outlook-for-linux/issues/3268)) ([dd92921](https://github.com/Taylor8484/outlook-for-linux/commit/dd92921a9f6d03e217d9107575b4ddb14465de3b))
* **troubleshooting:** note tenants that only accept a passkey or security key ([#3243](https://github.com/Taylor8484/outlook-for-linux/issues/3243)) ([3a8b0d4](https://github.com/Taylor8484/outlook-for-linux/commit/3a8b0d40b0523dde4031756f777093cdfd9c21a6))
* **troubleshooting:** update fontconfig cache clearing steps ([#3093](https://github.com/Taylor8484/outlook-for-linux/issues/3093)) ([2e19058](https://github.com/Taylor8484/outlook-for-linux/commit/2e19058a9b9eb517f1ce4a240c9eb82ba2f08b8f))


### CI/CD

* clear the awaiting-feedback label on inline replies from fork PRs ([#2993](https://github.com/Taylor8484/outlook-for-linux/issues/2993)) ([d1ed961](https://github.com/Taylor8484/outlook-for-linux/commit/d1ed9614297dfa80c7e1735dcb63a5bb743d26e9))
* fail the audit on high advisories in production dependencies ([#3308](https://github.com/Taylor8484/outlook-for-linux/issues/3308)) ([8851784](https://github.com/Taylor8484/outlook-for-linux/commit/885178479ea1428e13d7bac09f3e554eb7c87e11))
* **flatpak:** fix the smoke build's app module and use Flathub's builder ([#3118](https://github.com/Taylor8484/outlook-for-linux/issues/3118)) ([39ac73b](https://github.com/Taylor8484/outlook-for-linux/commit/39ac73bb0e8f113fabc8b30aed980fc12ca1166f))
* group the codeql-action bumps so init, autobuild and analyze move together ([#3313](https://github.com/Taylor8484/outlook-for-linux/issues/3313)) ([145da3e](https://github.com/Taylor8484/outlook-for-linux/commit/145da3ea0687abd0f5d78d6cb6f5073624584b2d))
* guard release-please PR output against empty step env ([#3017](https://github.com/Taylor8484/outlook-for-linux/issues/3017)) ([7de6f20](https://github.com/Taylor8484/outlook-for-linux/commit/7de6f203b7144cfd05f609157743e0d290db6f2c))
* keep release-please green when no release PR is opened ([41860ce](https://github.com/Taylor8484/outlook-for-linux/commit/41860ceff09cd94f3a117d9b8a8213986b10d19f))
* **release:** attest release artifacts and pin the remaining actions ([#3272](https://github.com/Taylor8484/outlook-for-linux/issues/3272)) ([0cbdc5b](https://github.com/Taylor8484/outlook-for-linux/commit/0cbdc5b8513c79263ed678143c313cab01c9199c))
* sign the release rpms so RPM 6 installs them ([#3316](https://github.com/Taylor8484/outlook-for-linux/issues/3316)) ([8e473c5](https://github.com/Taylor8484/outlook-for-linux/commit/8e473c519db46174df5c59276bf5407f03847ce8))
* **snap:** set the store credential only on the steps that publish ([#3246](https://github.com/Taylor8484/outlook-for-linux/issues/3246)) ([5e2cf1f](https://github.com/Taylor8484/outlook-for-linux/commit/5e2cf1ff89e72a0c6bce7b3dd8aac32e8cd46824))


### Testing

* **e2e:** match WebAuthn hiding and wait out the sign-in redirect ([d936c9f](https://github.com/Taylor8484/outlook-for-linux/commit/d936c9f02ae453864bcbcca9eda6576ff5a051f9))


### Maintenance

* bootstrap release-please at the 2.0.0 re-fork ([24a4211](https://github.com/Taylor8484/outlook-for-linux/commit/24a4211815c232861e1949bab6cee0cf2164734c))
* **config:** move the flat-name removal from 2.32.0 to 2.36.0 ([#3219](https://github.com/Taylor8484/outlook-for-linux/issues/3219)) ([f924257](https://github.com/Taylor8484/outlook-for-linux/commit/f9242577a5587a27d47e7e4406fbc86ff1a120ec))
* **deps-dev:** bump @playwright/test in the minor-and-patch group ([#2977](https://github.com/Taylor8484/outlook-for-linux/issues/2977)) ([23e32d6](https://github.com/Taylor8484/outlook-for-linux/commit/23e32d6dc848233fe6182296c224e8c6e1f1e25a))
* **deps-dev:** bump brace-expansion from 1.1.18 to 1.1.21 ([#3040](https://github.com/Taylor8484/outlook-for-linux/issues/3040)) ([f6337d0](https://github.com/Taylor8484/outlook-for-linux/commit/f6337d0fe14bc11fe6056a0feb1277af7e77c93e))
* **deps-dev:** bump electron ([#3283](https://github.com/Taylor8484/outlook-for-linux/issues/3283)) ([df16d52](https://github.com/Taylor8484/outlook-for-linux/commit/df16d524656c90fd75bd4e1a87443bfe6861cd77))
* **deps-dev:** bump electron from 44.9.0 to 44.9.1 ([#3137](https://github.com/Taylor8484/outlook-for-linux/issues/3137)) ([4b0e5fc](https://github.com/Taylor8484/outlook-for-linux/commit/4b0e5fc895c99e6f2fd96209979b3127947adcb6))
* **deps-dev:** bump eslint ([#3170](https://github.com/Taylor8484/outlook-for-linux/issues/3170)) ([a1d9a61](https://github.com/Taylor8484/outlook-for-linux/commit/a1d9a6196c45cc39ca6f48d90f62008f940dc553))
* **deps-dev:** bump follow-redirects from 1.16.0 to 1.16.1 ([#3122](https://github.com/Taylor8484/outlook-for-linux/issues/3122)) ([989086e](https://github.com/Taylor8484/outlook-for-linux/commit/989086e008d8a54c36cd79259a72944a9699fb60))
* **deps-dev:** bump follow-redirects from 1.16.1 to 1.16.2 ([#3159](https://github.com/Taylor8484/outlook-for-linux/issues/3159)) ([c10b384](https://github.com/Taylor8484/outlook-for-linux/commit/c10b3844f7939949f67dc04550131c8de2f363c9))
* **deps-dev:** bump globals ([#3062](https://github.com/Taylor8484/outlook-for-linux/issues/3062)) ([12cbfd4](https://github.com/Taylor8484/outlook-for-linux/commit/12cbfd4dcaa89980537262253e20a171ff4c7839))
* **deps-dev:** bump http-cache-semantics from 4.2.0 to 4.3.0 ([#3072](https://github.com/Taylor8484/outlook-for-linux/issues/3072)) ([3aa453c](https://github.com/Taylor8484/outlook-for-linux/commit/3aa453c0583c53266e4f981f456c0902f5ee8b8d))
* **deps-dev:** bump qs from 6.16.0 to 6.17.1 ([#3156](https://github.com/Taylor8484/outlook-for-linux/issues/3156)) ([987516b](https://github.com/Taylor8484/outlook-for-linux/commit/987516b74852e2cf6dc8efbdc595d0fdc99c84f0))
* **deps-dev:** bump the minor-and-patch group with 2 updates ([#3100](https://github.com/Taylor8484/outlook-for-linux/issues/3100)) ([275fa76](https://github.com/Taylor8484/outlook-for-linux/commit/275fa76395cb65457e80d797b223b5dbed8c6a69))
* **deps-dev:** bump the minor-and-patch group with 3 updates ([#3250](https://github.com/Taylor8484/outlook-for-linux/issues/3250)) ([a9bbc5d](https://github.com/Taylor8484/outlook-for-linux/commit/a9bbc5d71df08cbf518ca64cdffd9070c92ae14b))
* **deps-dev:** bump the minor-and-patch group with 3 updates ([#3326](https://github.com/Taylor8484/outlook-for-linux/issues/3326)) ([724d939](https://github.com/Taylor8484/outlook-for-linux/commit/724d93939d2abe93e7dcdeb45f2e248ffe5c280f))
* **deps-dev:** bump undici from 6.28.0 to 6.29.0 ([#3039](https://github.com/Taylor8484/outlook-for-linux/issues/3039)) ([ba51c8f](https://github.com/Taylor8484/outlook-for-linux/commit/ba51c8f7813d6b07550a8a2ca8ff47c3e7156f36))
* **deps-dev:** bump undici from 6.29.0 to 6.29.1 ([#3135](https://github.com/Taylor8484/outlook-for-linux/issues/3135)) ([f250e78](https://github.com/Taylor8484/outlook-for-linux/commit/f250e786940e22e1807c856cec59690a4755d78f))
* **deps:** bump actions/deploy-pages from 5.0.0 to 5.0.1 ([#3045](https://github.com/Taylor8484/outlook-for-linux/issues/3045)) ([36df800](https://github.com/Taylor8484/outlook-for-linux/commit/36df800ced5d9187f79c9935914f0aaf920e6c38))
* **deps:** bump actions/setup-node from 7.0.0 to 7.1.0 ([#3163](https://github.com/Taylor8484/outlook-for-linux/issues/3163)) ([f2cfb01](https://github.com/Taylor8484/outlook-for-linux/commit/f2cfb01d31091b4b7938a993605ab6d7f6d3477c))
* **deps:** bump actions/upload-artifact from 7.0.1 to 7.0.2 ([#3166](https://github.com/Taylor8484/outlook-for-linux/issues/3166)) ([d0d0fce](https://github.com/Taylor8484/outlook-for-linux/commit/d0d0fce6e28e42568589dee4299ef00481027466))
* **deps:** bump body-parser from 1.20.6 to 1.20.9 in /docs-site ([#3139](https://github.com/Taylor8484/outlook-for-linux/issues/3139)) ([1908d0b](https://github.com/Taylor8484/outlook-for-linux/commit/1908d0b981a853df5ebfadd58c5f7aec8edd2ae5))
* **deps:** bump brace-expansion from 5.0.9 to 5.0.12 in /docs-site ([#3041](https://github.com/Taylor8484/outlook-for-linux/issues/3041)) ([ed60305](https://github.com/Taylor8484/outlook-for-linux/commit/ed603056943300cd60632a4473390d070cfef53c))
* **deps:** bump canonical/setup-lxd ([#3046](https://github.com/Taylor8484/outlook-for-linux/issues/3046)) ([cb1e6b2](https://github.com/Taylor8484/outlook-for-linux/commit/cb1e6b24c2424a2d00a8078be45a8b585fa5721f))
* **deps:** bump canonical/setup-lxd ([#3165](https://github.com/Taylor8484/outlook-for-linux/issues/3165)) ([cb3aaec](https://github.com/Taylor8484/outlook-for-linux/commit/cb3aaec4283e2da257deb7a59c579e87574140d9))
* **deps:** bump canonical/setup-lxd ([#3291](https://github.com/Taylor8484/outlook-for-linux/issues/3291)) ([178b700](https://github.com/Taylor8484/outlook-for-linux/commit/178b70046e5a3f760e0bbfc23320b18253da9817))
* **deps:** bump compression from 1.8.1 to 1.8.2 in /docs-site ([#3073](https://github.com/Taylor8484/outlook-for-linux/issues/3073)) ([caa6c22](https://github.com/Taylor8484/outlook-for-linux/commit/caa6c2288fb85d619557c65e9cc8d6ece11e3441))
* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 in /docs-site ([#3303](https://github.com/Taylor8484/outlook-for-linux/issues/3303)) ([4aec1c1](https://github.com/Taylor8484/outlook-for-linux/commit/4aec1c138fefc695534a32ffa53ad17a9e7295ae))
* **deps:** bump dompurify from 3.4.13 to 3.4.16 in /docs-site ([#3042](https://github.com/Taylor8484/outlook-for-linux/issues/3042)) ([9124865](https://github.com/Taylor8484/outlook-for-linux/commit/91248651504fcdbb7469f47a0a933ab9a52dcc86))
* **deps:** bump dompurify from 3.4.16 to 3.4.17 in /docs-site ([#3132](https://github.com/Taylor8484/outlook-for-linux/issues/3132)) ([e49bdcf](https://github.com/Taylor8484/outlook-for-linux/commit/e49bdcf1ad1bcfa366414b81b99e4c3387fcd158))
* **deps:** bump dompurify from 3.4.17 to 3.5.1 in /docs-site ([#3320](https://github.com/Taylor8484/outlook-for-linux/issues/3320)) ([58ac37c](https://github.com/Taylor8484/outlook-for-linux/commit/58ac37c70ec764b7a584d43e6978174418513894))
* **deps:** bump electron-store from 11.0.2 to 12.0.0 ([#3115](https://github.com/Taylor8484/outlook-for-linux/issues/3115)) ([90330af](https://github.com/Taylor8484/outlook-for-linux/commit/90330af890687ced4ccd89b385d15d34dde05273))
* **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([#3131](https://github.com/Taylor8484/outlook-for-linux/issues/3131)) ([7524a5e](https://github.com/Taylor8484/outlook-for-linux/commit/7524a5e904b27b53713dceafaaedb014b3e87dfe))
* **deps:** bump fast-uri from 3.1.8 to 3.1.9 in /docs-site ([#3136](https://github.com/Taylor8484/outlook-for-linux/issues/3136)) ([4c8a7f8](https://github.com/Taylor8484/outlook-for-linux/commit/4c8a7f8ffc001f41beb7aadcd8528909c6f82d13))
* **deps:** bump fast-uri to 3.1.8 to clear Dependabot alerts ([#3051](https://github.com/Taylor8484/outlook-for-linux/issues/3051)) ([677568b](https://github.com/Taylor8484/outlook-for-linux/commit/677568b6e3a5d6e9cca67b92c060066fc567458d))
* **deps:** bump follow-redirects from 1.16.0 to 1.16.1 in /docs-site ([#3123](https://github.com/Taylor8484/outlook-for-linux/issues/3123)) ([00897f2](https://github.com/Taylor8484/outlook-for-linux/commit/00897f21775194215939c66287eaa3ef76c4a862))
* **deps:** bump follow-redirects from 1.16.1 to 1.16.2 in /docs-site ([#3160](https://github.com/Taylor8484/outlook-for-linux/issues/3160)) ([fb572a4](https://github.com/Taylor8484/outlook-for-linux/commit/fb572a4fbbd0111258910c1b0c6e2032675f1fa4))
* **deps:** bump github/codeql-action from 4.37.9 to 4.38.2 ([#3047](https://github.com/Taylor8484/outlook-for-linux/issues/3047)) ([460a962](https://github.com/Taylor8484/outlook-for-linux/commit/460a962657ba42131468a17e4dab0302facfaf41))
* **deps:** bump github/codeql-action from 4.38.2 to 4.39.1 ([#3167](https://github.com/Taylor8484/outlook-for-linux/issues/3167)) ([1c222b1](https://github.com/Taylor8484/outlook-for-linux/commit/1c222b1f83e899e01e8828f5463e7741deae9e66))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable-pr.yml ([#3043](https://github.com/Taylor8484/outlook-for-linux/issues/3043)) ([ec737c1](https://github.com/Taylor8484/outlook-for-linux/commit/ec737c1b5bfb9d12f70b2259551ad57ca4ec763b))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable-pr.yml ([#3292](https://github.com/Taylor8484/outlook-for-linux/issues/3292)) ([35806d9](https://github.com/Taylor8484/outlook-for-linux/commit/35806d9662d4e09dec21904efc1983a2f31cbb25))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable.yml ([#3044](https://github.com/Taylor8484/outlook-for-linux/issues/3044)) ([fa89472](https://github.com/Taylor8484/outlook-for-linux/commit/fa89472205246bdd6c309d1a997f5f1a9a01f3a3))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable.yml ([#3164](https://github.com/Taylor8484/outlook-for-linux/issues/3164)) ([a38355d](https://github.com/Taylor8484/outlook-for-linux/commit/a38355da1b1f53fb3fb500a419f1c53ec6e49a23))
* **deps:** bump google/osv-scanner-action/.github/workflows/osv-scanner-reusable.yml ([#3318](https://github.com/Taylor8484/outlook-for-linux/issues/3318)) ([733037a](https://github.com/Taylor8484/outlook-for-linux/commit/733037ad2c18a2cb6e4284ce02098f5da8b0d99c))
* **deps:** bump http-cache-semantics from 4.2.0 to 4.3.0 in /docs-site ([#3077](https://github.com/Taylor8484/outlook-for-linux/issues/3077)) ([9cb20f1](https://github.com/Taylor8484/outlook-for-linux/commit/9cb20f19098f81bacb757ddbe62e5a2989705f14))
* **deps:** bump http-proxy-middleware in /docs-site ([#3296](https://github.com/Taylor8484/outlook-for-linux/issues/3296)) ([90bfad1](https://github.com/Taylor8484/outlook-for-linux/commit/90bfad172e052fabed75dc4515a0520511ce390c))
* **deps:** bump image-size from 2.0.2 to 2.0.4 in /docs-site ([#3006](https://github.com/Taylor8484/outlook-for-linux/issues/3006)) ([d575b50](https://github.com/Taylor8484/outlook-for-linux/commit/d575b500dc560ea0c7437101c366ec5644025f51))
* **deps:** bump ip-address from 10.4.0 to 10.7.2 ([#3029](https://github.com/Taylor8484/outlook-for-linux/issues/3029)) ([49ba414](https://github.com/Taylor8484/outlook-for-linux/commit/49ba4148bc1f6feebf15a4767d1d152f002316be))
* **deps:** bump ip-address from 10.7.2 to 10.7.5 ([#3134](https://github.com/Taylor8484/outlook-for-linux/issues/3134)) ([c935e45](https://github.com/Taylor8484/outlook-for-linux/commit/c935e45f519710d106f122c9aa9544355868bd3a))
* **deps:** bump joi from 17.13.7 to 17.13.8 in /docs-site ([#3074](https://github.com/Taylor8484/outlook-for-linux/issues/3074)) ([b982e1c](https://github.com/Taylor8484/outlook-for-linux/commit/b982e1c05979aefd878cd42107e3fbe83bc08006))
* **deps:** bump joi from 17.13.8 to 17.13.9 in /docs-site ([#3179](https://github.com/Taylor8484/outlook-for-linux/issues/3179)) ([4e89226](https://github.com/Taylor8484/outlook-for-linux/commit/4e8922644976f5857b5323f54a0ed4dd0266e0cc))
* **deps:** bump katex and mermaid in /docs-site ([#3224](https://github.com/Taylor8484/outlook-for-linux/issues/3224)) ([da7b77c](https://github.com/Taylor8484/outlook-for-linux/commit/da7b77cf8db4de802b1a2884815c19979bf2f7b5))
* **deps:** bump launch-editor from 2.14.1 to 2.14.2 in /docs-site ([#3124](https://github.com/Taylor8484/outlook-for-linux/issues/3124)) ([ab894a8](https://github.com/Taylor8484/outlook-for-linux/commit/ab894a81cdb6d1cbc8b2f42cc14060a0b79d41b1))
* **deps:** bump minimatch from 10.2.5 to 11.0.5 in /docs-site ([#3190](https://github.com/Taylor8484/outlook-for-linux/issues/3190)) ([335b0c1](https://github.com/Taylor8484/outlook-for-linux/commit/335b0c14dae10cda9518fddbf5dd3310ebaf6c4a))
* **deps:** bump minimatch from 11.0.5 to 11.0.10 in /docs-site ([#3293](https://github.com/Taylor8484/outlook-for-linux/issues/3293)) ([a3ac7ba](https://github.com/Taylor8484/outlook-for-linux/commit/a3ac7ba64a9bc7fcd4c36550e23a9c388fa81383))
* **deps:** bump mqtt in the minor-and-patch group ([#2997](https://github.com/Taylor8484/outlook-for-linux/issues/2997)) ([a3900bf](https://github.com/Taylor8484/outlook-for-linux/commit/a3900bff1e9b5d6cabd560e6466f37de05a2ee7a))
* **deps:** bump postcss-selector-parser in /docs-site ([#3147](https://github.com/Taylor8484/outlook-for-linux/issues/3147)) ([8a5a300](https://github.com/Taylor8484/outlook-for-linux/commit/8a5a300d84452af5e78b2c32e9140e1c0d47cbe1))
* **deps:** bump proxy-addr from 2.0.7 to 2.0.8 in /docs-site ([#3076](https://github.com/Taylor8484/outlook-for-linux/issues/3076)) ([a366d61](https://github.com/Taylor8484/outlook-for-linux/commit/a366d613c72651c51d15f69d71c546a12e320f45))
* **deps:** bump qs from 6.16.0 to 6.17.1 in /docs-site ([#3157](https://github.com/Taylor8484/outlook-for-linux/issues/3157)) ([a763e38](https://github.com/Taylor8484/outlook-for-linux/commit/a763e38cb4f6701d57d1b6755979ef86b0289283))
* **deps:** bump shell-quote from 1.10.0 to 1.12.0 in /docs-site ([#3078](https://github.com/Taylor8484/outlook-for-linux/issues/3078)) ([53e3af1](https://github.com/Taylor8484/outlook-for-linux/commit/53e3af1d97f8c336a3d0727492d5667461e7e304))
* **deps:** bump source-map-js from 1.2.1 to 1.2.2 in /docs-site ([#3075](https://github.com/Taylor8484/outlook-for-linux/issues/3075)) ([64d64c1](https://github.com/Taylor8484/outlook-for-linux/commit/64d64c177b1e74db39d1cf590a71b8afd0b4ddf0))
* **deps:** bump terser from 5.46.0 to 5.51.4 in /docs-site ([#3302](https://github.com/Taylor8484/outlook-for-linux/issues/3302)) ([b0e073c](https://github.com/Taylor8484/outlook-for-linux/commit/b0e073cad90bcfadfb13a668f6a0b8ee6dc12816))
* **deps:** bump the codeql-action group with 3 updates ([#3317](https://github.com/Taylor8484/outlook-for-linux/issues/3317)) ([3de9793](https://github.com/Taylor8484/outlook-for-linux/commit/3de97934d82cc703b102c0bc597b9ea3281a33fe))
* **deps:** bump the minor-and-patch group in /docs-site with 2 updates ([#2978](https://github.com/Taylor8484/outlook-for-linux/issues/2978)) ([9482841](https://github.com/Taylor8484/outlook-for-linux/commit/94828411ceec5f1986d65dd32d7c99ef355792a8))
* **deps:** bump the minor-and-patch group in /docs-site with 2 updates ([#3116](https://github.com/Taylor8484/outlook-for-linux/issues/3116)) ([d277244](https://github.com/Taylor8484/outlook-for-linux/commit/d277244996885fb833f01c8a8ac5841815f90ae2))
* **deps:** bump the minor-and-patch group with 2 updates ([#3026](https://github.com/Taylor8484/outlook-for-linux/issues/3026)) ([fac9934](https://github.com/Taylor8484/outlook-for-linux/commit/fac9934e8424925ff3c07a7f7c834406c7c24268))
* **deps:** bump the minor-and-patch group with 2 updates ([#3146](https://github.com/Taylor8484/outlook-for-linux/issues/3146)) ([8cee421](https://github.com/Taylor8484/outlook-for-linux/commit/8cee421b3106210bc8182961e3f868f9e4c09f7b))
* **deps:** bump the minor-and-patch group with 2 updates ([#3319](https://github.com/Taylor8484/outlook-for-linux/issues/3319)) ([32dd4fb](https://github.com/Taylor8484/outlook-for-linux/commit/32dd4fb418048b00c3a754c890de0db04d52417a))
* **deps:** bump the minor-and-patch group with 3 updates ([#3114](https://github.com/Taylor8484/outlook-for-linux/issues/3114)) ([d86551f](https://github.com/Taylor8484/outlook-for-linux/commit/d86551f7943df73136941ccdc15bd64d03d46e21))
* **deps:** bump the minor-and-patch group with 3 updates ([#3205](https://github.com/Taylor8484/outlook-for-linux/issues/3205)) ([2758e3e](https://github.com/Taylor8484/outlook-for-linux/commit/2758e3ea85337c36ca38b796803a03121fcb4911))
* **deps:** bump the minor-and-patch group with 3 updates ([#3354](https://github.com/Taylor8484/outlook-for-linux/issues/3354)) ([b1aa1d3](https://github.com/Taylor8484/outlook-for-linux/commit/b1aa1d3e3c4fedf82bbb3ba4f57054c0b60790a3))
* **deps:** bump undici from 7.29.0 to 7.30.0 in /docs-site ([#3028](https://github.com/Taylor8484/outlook-for-linux/issues/3028)) ([f0aea9b](https://github.com/Taylor8484/outlook-for-linux/commit/f0aea9b8bddce2a0f080599132e01d3970da6a79))
* **deps:** bump undici from 7.30.0 to 7.30.1 in /docs-site ([#3138](https://github.com/Taylor8484/outlook-for-linux/issues/3138)) ([761fd62](https://github.com/Taylor8484/outlook-for-linux/commit/761fd62247338c5ff1f9173afdcb15002e597927))
* **deps:** bump webpack-dev-middleware in /docs-site ([#3301](https://github.com/Taylor8484/outlook-for-linux/issues/3301)) ([07d3ecd](https://github.com/Taylor8484/outlook-for-linux/commit/07d3ecd4cfa31b84605a274aa68a973216ad55ed))
* **deps:** bump ws from 7.5.11 to 7.5.14 in /docs-site ([#3300](https://github.com/Taylor8484/outlook-for-linux/issues/3300)) ([f0b09da](https://github.com/Taylor8484/outlook-for-linux/commit/f0b09dac4a8c76d999ff33f9955fad5c8e788d8d))
* **deps:** bump ws from 8.21.0 to 8.23.1 ([#3299](https://github.com/Taylor8484/outlook-for-linux/issues/3299)) ([f4f8a2d](https://github.com/Taylor8484/outlook-for-linux/commit/f4f8a2db7cc2ebcc691d4964923a0f4838e04750))
* **develop-outlook:** release 2.1.0 ([#1](https://github.com/Taylor8484/outlook-for-linux/issues/1)) ([fdf25f1](https://github.com/Taylor8484/outlook-for-linux/commit/fdf25f18254348309c6ddadc7096ed881441ffb3))
* **develop-outlook:** release 2.1.1 ([#2](https://github.com/Taylor8484/outlook-for-linux/issues/2)) ([807860f](https://github.com/Taylor8484/outlook-for-linux/commit/807860f2900c1aee56b464d40dafcac2aec1d512))
* **develop-outlook:** release 2.1.2 ([#5](https://github.com/Taylor8484/outlook-for-linux/issues/5)) ([00ab0a6](https://github.com/Taylor8484/outlook-for-linux/commit/00ab0a636b273654dda211727e962cc9d246b111))
* **develop-outlook:** release 2.2.0 ([#6](https://github.com/Taylor8484/outlook-for-linux/issues/6)) ([fc96f56](https://github.com/Taylor8484/outlook-for-linux/commit/fc96f56c803e1859bca9bb5cf5a82a759fc491a1))
* **develop-outlook:** release 2.3.0 ([#7](https://github.com/Taylor8484/outlook-for-linux/issues/7)) ([2f0ba83](https://github.com/Taylor8484/outlook-for-linux/commit/2f0ba83ece4e43f784bfccf86e650a43b3486bae))
* **main:** release 2.22.0 ([#2974](https://github.com/Taylor8484/outlook-for-linux/issues/2974)) ([88a50c5](https://github.com/Taylor8484/outlook-for-linux/commit/88a50c5fd60dc115d371b0be719f682dcaba092e))
* **main:** release 2.23.0 ([#2987](https://github.com/Taylor8484/outlook-for-linux/issues/2987)) ([69311c6](https://github.com/Taylor8484/outlook-for-linux/commit/69311c610f4a6504aa163ed736a244a50ee5cf1d))
* **main:** release 2.24.0 ([#3010](https://github.com/Taylor8484/outlook-for-linux/issues/3010)) ([38d1c43](https://github.com/Taylor8484/outlook-for-linux/commit/38d1c4319f7c8ad04125a960ef12b82086d89ec0))
* **main:** release 2.25.0 ([#3056](https://github.com/Taylor8484/outlook-for-linux/issues/3056)) ([89882ce](https://github.com/Taylor8484/outlook-for-linux/commit/89882ce6ed1a1250589e4a84d7d4876639cdf251))
* **main:** release 2.26.0 ([#3090](https://github.com/Taylor8484/outlook-for-linux/issues/3090)) ([3664820](https://github.com/Taylor8484/outlook-for-linux/commit/36648206b6a82a26debef1210c7db161de8236bf))
* **main:** release 2.27.0 ([#3110](https://github.com/Taylor8484/outlook-for-linux/issues/3110)) ([5bd62bd](https://github.com/Taylor8484/outlook-for-linux/commit/5bd62bddefb74aefe772eda6ae41353f6dd1b492))
* **main:** release 2.28.0 ([#3117](https://github.com/Taylor8484/outlook-for-linux/issues/3117)) ([3b435f5](https://github.com/Taylor8484/outlook-for-linux/commit/3b435f5644fa5dbad1c0fdd0a52bff75a5e66ff5))
* **main:** release 2.29.0 ([#3133](https://github.com/Taylor8484/outlook-for-linux/issues/3133)) ([c7a87f5](https://github.com/Taylor8484/outlook-for-linux/commit/c7a87f5346238aeb2541cf788c2de065e6597920))
* **main:** release 2.30.0 ([#3158](https://github.com/Taylor8484/outlook-for-linux/issues/3158)) ([9e34f4a](https://github.com/Taylor8484/outlook-for-linux/commit/9e34f4ac82f3375fc7754ab351112b8eb6215151))
* **main:** release 2.31.0 ([#3189](https://github.com/Taylor8484/outlook-for-linux/issues/3189)) ([c738da0](https://github.com/Taylor8484/outlook-for-linux/commit/c738da0a8586715a77bf62038f11fccec4d5fd40))
* **main:** release 2.31.1 ([#3208](https://github.com/Taylor8484/outlook-for-linux/issues/3208)) ([9b395e2](https://github.com/Taylor8484/outlook-for-linux/commit/9b395e2d5ca9122eb564aef3faa10ba775d96ddc))
* **main:** release 2.32.0 ([#3210](https://github.com/Taylor8484/outlook-for-linux/issues/3210)) ([cd48efd](https://github.com/Taylor8484/outlook-for-linux/commit/cd48efd89aeba615706170b736508f22d9ff6432))
* **main:** release 2.32.1 ([#3220](https://github.com/Taylor8484/outlook-for-linux/issues/3220)) ([2a810d2](https://github.com/Taylor8484/outlook-for-linux/commit/2a810d21a62c8e579c5bbef837ac16cc7e36519a))
* **main:** release 2.33.0 ([#3221](https://github.com/Taylor8484/outlook-for-linux/issues/3221)) ([a6a098a](https://github.com/Taylor8484/outlook-for-linux/commit/a6a098a447df700cd088dcbbd0636e7506acd4b9))
* **main:** release 2.33.1 ([#3256](https://github.com/Taylor8484/outlook-for-linux/issues/3256)) ([dfb008b](https://github.com/Taylor8484/outlook-for-linux/commit/dfb008b7fa9e6e10a2c666517efe146a74adabd4))
* **main:** release 2.34.0 ([#3270](https://github.com/Taylor8484/outlook-for-linux/issues/3270)) ([86fae46](https://github.com/Taylor8484/outlook-for-linux/commit/86fae46f0eb0416d679ae2af6b474e6f2f84d0c7))
* **main:** release 2.35.0 ([#3323](https://github.com/Taylor8484/outlook-for-linux/issues/3323)) ([c070791](https://github.com/Taylor8484/outlook-for-linux/commit/c0707914d7b60771adf20d0b2f1232e8ac3ab84b))
* merge develop-outlook release 2.3.0 into the security branch ([60fbf14](https://github.com/Taylor8484/outlook-for-linux/commit/60fbf14ef5233a732f4a02055b2af27dc9abd23e))
* merge upstream teams-for-linux v2.35 security fixes ([6481df8](https://github.com/Taylor8484/outlook-for-linux/commit/6481df8807630f5f22d15e6103ffbcd5bfe5db13))
* merge upstream teams-for-linux v2.35.0 ([e7ac676](https://github.com/Taylor8484/outlook-for-linux/commit/e7ac676564592bb1daef57647b628431771052ca))
* merge upstream teams-for-linux v2.35.0 ([#4](https://github.com/Taylor8484/outlook-for-linux/issues/4)) ([12ac1ad](https://github.com/Taylor8484/outlook-for-linux/commit/12ac1adbda9c9ec01389f1c806f524129213f091))
* reconnect develop-outlook to the teams-for-linux history ([6442822](https://github.com/Taylor8484/outlook-for-linux/commit/64428228e4a0dfc48ee66382c6d0023fc80ebc93))
* reconnect develop-outlook to the teams-for-linux history ([e2eec96](https://github.com/Taylor8484/outlook-for-linux/commit/e2eec96598d622120b14a281ad03305d4aa08c15))
* remove the finished smartcard PIN spike script ([#3200](https://github.com/Taylor8484/outlook-for-linux/issues/3200)) ([e630b24](https://github.com/Taylor8484/outlook-for-linux/commit/e630b2459908e47f31cfe35d21b2b0ae32b8e635))
* stop committing .claude/settings.local.json ([#3280](https://github.com/Taylor8484/outlook-for-linux/issues/3280)) ([d635681](https://github.com/Taylor8484/outlook-for-linux/commit/d6356814a8ce361f787e8acd725c757eca688b11))

### Thanks

Big thanks to @app/github-actions for contributing to this release.

## [2.3.0](https://github.com/Taylor8484/outlook-for-linux/compare/v2.2.0...v2.3.0) (2026-12-14)


### Features

* open mailto: links in an Outlook compose window ([1d8ca56](https://github.com/Taylor8484/outlook-for-linux/commit/1d8ca56706fbcc7f1a2d93250c8f4ebc2bf7b8b7))


### Bug Fixes

* fail passkey prompts fast when security key support is off ([4dd4bbe](https://github.com/Taylor8484/outlook-for-linux/commit/4dd4bbebdef847bc6bc849a0030af8fd5e0ece2e))
* set desktopName so desktops match the window to its launcher ([17ad6e3](https://github.com/Taylor8484/outlook-for-linux/commit/17ad6e3b2a0b38635bee0d2d23e32d95234d7a08))
* set the package author email required for deb and rpm builds ([e2c42cb](https://github.com/Taylor8484/outlook-for-linux/commit/e2c42cb1984db951a0fb7c94965baeec1df73415))


### CI/CD

* keep release-please green when no release PR is opened ([41860ce](https://github.com/Taylor8484/outlook-for-linux/commit/41860ceff09cd94f3a117d9b8a8213986b10d19f))


### Maintenance

* bootstrap release-please at the 2.0.0 re-fork ([24a4211](https://github.com/Taylor8484/outlook-for-linux/commit/24a4211815c232861e1949bab6cee0cf2164734c))
* **develop-outlook:** release 2.1.0 ([#1](https://github.com/Taylor8484/outlook-for-linux/issues/1)) ([fdf25f1](https://github.com/Taylor8484/outlook-for-linux/commit/fdf25f18254348309c6ddadc7096ed881441ffb3))
* **develop-outlook:** release 2.1.1 ([#2](https://github.com/Taylor8484/outlook-for-linux/issues/2)) ([807860f](https://github.com/Taylor8484/outlook-for-linux/commit/807860f2900c1aee56b464d40dafcac2aec1d512))
* **develop-outlook:** release 2.1.2 ([#5](https://github.com/Taylor8484/outlook-for-linux/issues/5)) ([00ab0a6](https://github.com/Taylor8484/outlook-for-linux/commit/00ab0a636b273654dda211727e962cc9d246b111))
* **develop-outlook:** release 2.2.0 ([#6](https://github.com/Taylor8484/outlook-for-linux/issues/6)) ([fc96f56](https://github.com/Taylor8484/outlook-for-linux/commit/fc96f56c803e1859bca9bb5cf5a82a759fc491a1))
* merge upstream teams-for-linux v2.35.0 ([#4](https://github.com/Taylor8484/outlook-for-linux/issues/4)) ([12ac1ad](https://github.com/Taylor8484/outlook-for-linux/commit/12ac1adbda9c9ec01389f1c806f524129213f091))

### Thanks

Big thanks to @app/github-actions for contributing to this release.

## [2.2.0](https://github.com/Taylor8484/outlook-for-linux/compare/v2.1.2...v2.2.0) (2026-12-14)


### Features

* open mailto: links in an Outlook compose window ([1d8ca56](https://github.com/Taylor8484/outlook-for-linux/commit/1d8ca56706fbcc7f1a2d93250c8f4ebc2bf7b8b7))


### Bug Fixes

* fail passkey prompts fast when security key support is off ([4dd4bbe](https://github.com/Taylor8484/outlook-for-linux/commit/4dd4bbebdef847bc6bc849a0030af8fd5e0ece2e))
* set desktopName so desktops match the window to its launcher ([17ad6e3](https://github.com/Taylor8484/outlook-for-linux/commit/17ad6e3b2a0b38635bee0d2d23e32d95234d7a08))
* set the package author email required for deb and rpm builds ([e2c42cb](https://github.com/Taylor8484/outlook-for-linux/commit/e2c42cb1984db951a0fb7c94965baeec1df73415))


### CI/CD

* keep release-please green when no release PR is opened ([41860ce](https://github.com/Taylor8484/outlook-for-linux/commit/41860ceff09cd94f3a117d9b8a8213986b10d19f))


### Maintenance

* bootstrap release-please at the 2.0.0 re-fork ([24a4211](https://github.com/Taylor8484/outlook-for-linux/commit/24a4211815c232861e1949bab6cee0cf2164734c))
* **develop-outlook:** release 2.1.0 ([#1](https://github.com/Taylor8484/outlook-for-linux/issues/1)) ([fdf25f1](https://github.com/Taylor8484/outlook-for-linux/commit/fdf25f18254348309c6ddadc7096ed881441ffb3))
* **develop-outlook:** release 2.1.1 ([#2](https://github.com/Taylor8484/outlook-for-linux/issues/2)) ([807860f](https://github.com/Taylor8484/outlook-for-linux/commit/807860f2900c1aee56b464d40dafcac2aec1d512))
* **develop-outlook:** release 2.1.2 ([#5](https://github.com/Taylor8484/outlook-for-linux/issues/5)) ([00ab0a6](https://github.com/Taylor8484/outlook-for-linux/commit/00ab0a636b273654dda211727e962cc9d246b111))
* merge upstream teams-for-linux v2.35.0 ([#4](https://github.com/Taylor8484/outlook-for-linux/issues/4)) ([12ac1ad](https://github.com/Taylor8484/outlook-for-linux/commit/12ac1adbda9c9ec01389f1c806f524129213f091))

### Thanks

Big thanks to @app/github-actions for contributing to this release.

## [2.1.2](https://github.com/Taylor8484/outlook-for-linux/compare/v2.1.1...v2.1.2) (2026-12-13)


### Maintenance

* merge upstream teams-for-linux v2.35.0 ([#4](https://github.com/Taylor8484/outlook-for-linux/issues/4)) ([12ac1ad](https://github.com/Taylor8484/outlook-for-linux/commit/12ac1adbda9c9ec01389f1c806f524129213f091))

## [2.1.1](https://github.com/Taylor8484/outlook-for-linux/compare/v2.1.0...v2.1.1) (2026-09-13)


### Bug Fixes

* fail passkey prompts fast when security key support is off ([4dd4bbe](https://github.com/Taylor8484/outlook-for-linux/commit/4dd4bbebdef847bc6bc849a0030af8fd5e0ece2e))

## [2.1.0](https://github.com/Taylor8484/outlook-for-linux/compare/v2.0.0...v2.1.0) (2026-09-13)


### Features

* open mailto: links in an Outlook compose window ([1d8ca56](https://github.com/Taylor8484/outlook-for-linux/commit/1d8ca56706fbcc7f1a2d93250c8f4ebc2bf7b8b7))


### Bug Fixes

* set desktopName so desktops match the window to its launcher ([17ad6e3](https://github.com/Taylor8484/outlook-for-linux/commit/17ad6e3b2a0b38635bee0d2d23e32d95234d7a08))


### CI/CD

* keep release-please green when no release PR is opened ([41860ce](https://github.com/Taylor8484/outlook-for-linux/commit/41860ceff09cd94f3a117d9b8a8213986b10d19f))

## 2.0.0 (2026-09-13)

First release of the re-forked outlook-for-linux.

### Features

* Rebased on [teams-for-linux](https://github.com/IsmaelMartinez/teams-for-linux) 2.21.0 (Electron 43)
* Multiple accounts through profiles
* FIDO2 security key and Intune single sign-on support
* Download notifications
* AppImage auto-update

### Removed

* Teams-only features: calls, screen sharing, MQTT, quick chat, custom backgrounds and stickers

### Earlier history

Changes before 2.0.0 are recorded in the
[teams-for-linux changelog](https://github.com/IsmaelMartinez/teams-for-linux/blob/main/CHANGELOG.md)
and in the original 2023
[outlook-for-linux fork](https://github.com/mahmoudbahaa/outlook-for-linux).
