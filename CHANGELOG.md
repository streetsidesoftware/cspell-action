# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [10.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v9.3.0...v10.0.0) (2026-12-10)


### ⚠ BREAKING CHANGES

* When `config` names a configuration file, the action no longer loads the CSpell configuration files in `root` (the working directory by default) or in the directories above it. Configuration files in subdirectories still apply. To keep using a configuration file from `root`, do one of these:
    - List it in `config` before the file you name, one file per line. It then applies to every file checked.
    - Import it from the file you name with `"import": ["./cspell.json"]`.

### Documentation

* Describe the Release Please flow in the run book ([#2817](https://github.com/streetsidesoftware/cspell-action/issues/2817)) ([5cc7589](https://github.com/streetsidesoftware/cspell-action/commit/5cc7589ac336fad8ac9730327885b235f1dddcf4))
* Generate the README usage from `action.yaml` ([#2820](https://github.com/streetsidesoftware/cspell-action/issues/2820)) ([fc00ce0](https://github.com/streetsidesoftware/cspell-action/commit/fc00ce0c3397273faca3f30bc7ed42754b38b1ca))
* Keep README action version current with release-please ([#2804](https://github.com/streetsidesoftware/cspell-action/issues/2804)) ([108a9f3](https://github.com/streetsidesoftware/cspell-action/commit/108a9f324ab2caffd01daed6f5270acf9e6cf57f))
* Keep README examples current with inject-markdown and Dependabot ([#2809](https://github.com/streetsidesoftware/cspell-action/issues/2809)) ([57cd4f8](https://github.com/streetsidesoftware/cspell-action/commit/57cd4f8b88fc8797dc7410153db92c18093402b1))
* Move the published examples to `public-examples` ([#2822](https://github.com/streetsidesoftware/cspell-action/issues/2822)) ([d1cec19](https://github.com/streetsidesoftware/cspell-action/commit/d1cec19c737b6cf33295c9afcdae2681131ba869))
* Publish an example workflow in `public-examples` ([#2823](https://github.com/streetsidesoftware/cspell-action/issues/2823)) ([dec99a3](https://github.com/streetsidesoftware/cspell-action/commit/dec99a3ed7c5cb7604e730d3285d2b6860d42a3a))


### Features

* Add the `config_search` input ([#2805](https://github.com/streetsidesoftware/cspell-action/issues/2805)) ([00b3f80](https://github.com/streetsidesoftware/cspell-action/commit/00b3f80f3e39083ddf70604f6ef1398628b50ebf))
* Add the `trust_config` input ([#2819](https://github.com/streetsidesoftware/cspell-action/issues/2819)) ([92e2cc6](https://github.com/streetsidesoftware/cspell-action/commit/92e2cc672a84f5909f6292a3d581080c43e9bb6f))
* Update CSpell to 10.7.0 and accept multiple files in `config` ([#2803](https://github.com/streetsidesoftware/cspell-action/issues/2803)) ([0b23efd](https://github.com/streetsidesoftware/cspell-action/commit/0b23efd570c2e19f32f204c5990ceb97901594c9))


### Updates and Bug Fixes

* Report results when the CSpell configuration names reporters ([#2826](https://github.com/streetsidesoftware/cspell-action/issues/2826)) ([2e50f76](https://github.com/streetsidesoftware/cspell-action/commit/2e50f76c6654c259a62b389ea3f19f7c86b74a16))
* Workflow Bot -- Update ALL Dependencies (main) ([#2797](https://github.com/streetsidesoftware/cspell-action/issues/2797)) ([063eecf](https://github.com/streetsidesoftware/cspell-action/commit/063eecfb42f7e67450b1eb189221bfc233989193))
* Workflow Bot -- Update ALL Dependencies (main) ([#2813](https://github.com/streetsidesoftware/cspell-action/issues/2813)) ([0fe0144](https://github.com/streetsidesoftware/cspell-action/commit/0fe01440c1dd30e79066bb3cbdaeb7bcca176eda))

## [9.3.0](https://github.com/streetsidesoftware/cspell-action/compare/v9.2.0...v9.3.0) (2026-11-27)


### Features

* Update CSpell version (10.5.2) ([#2792](https://github.com/streetsidesoftware/cspell-action/issues/2792)) ([2ea45e1](https://github.com/streetsidesoftware/cspell-action/commit/2ea45e1b1c72a27b3eef79d4310d4b86021df06c))


### Updates and Bug Fixes

* Update CSpell version (10.4.1) ([#2783](https://github.com/streetsidesoftware/cspell-action/issues/2783)) ([daf37c6](https://github.com/streetsidesoftware/cspell-action/commit/daf37c62cc8a658f682f449cfd9c422d64d835c5))
* Update Dictionaries and Dependencies ([#2779](https://github.com/streetsidesoftware/cspell-action/issues/2779)) ([82a5fd4](https://github.com/streetsidesoftware/cspell-action/commit/82a5fd4ece632188f0d218a0c595acb677cf761c))
* Workflow Bot -- Update ALL Dependencies (main) ([#2775](https://github.com/streetsidesoftware/cspell-action/issues/2775)) ([43f8c0d](https://github.com/streetsidesoftware/cspell-action/commit/43f8c0dabb6ce7fe979f0aabf91267fe6be58177))
* Workflow Bot -- Update ALL Dependencies (main) ([#2782](https://github.com/streetsidesoftware/cspell-action/issues/2782)) ([6e68f8c](https://github.com/streetsidesoftware/cspell-action/commit/6e68f8c7ef81d20980ed7b27231a13f854b837ce))

## [9.2.0](https://github.com/streetsidesoftware/cspell-action/compare/v9.1.0...v9.2.0) (2026-10-14)


### Features

* Update CSpell version (10.4.0) ([#2765](https://github.com/streetsidesoftware/cspell-action/issues/2765)) ([7c68ec4](https://github.com/streetsidesoftware/cspell-action/commit/7c68ec4c710270edb5685f42edffcd0a5448a1bd))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies (main) ([#2760](https://github.com/streetsidesoftware/cspell-action/issues/2760)) ([21cf57f](https://github.com/streetsidesoftware/cspell-action/commit/21cf57f25ec63723e256a5c7ade321214be71558))

## [9.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v9.0.1...v9.1.0) (2026-09-04)


### Features

* Update CSpell version (10.1.0) ([#2746](https://github.com/streetsidesoftware/cspell-action/issues/2746)) ([16fdd45](https://github.com/streetsidesoftware/cspell-action/commit/16fdd45f618b08e6e497fc74990ba33bd9e4edbd))
* Update CSpell version (10.2.0) ([#2755](https://github.com/streetsidesoftware/cspell-action/issues/2755)) ([61bcff2](https://github.com/streetsidesoftware/cspell-action/commit/61bcff295209ec5c244d49dce35d9ff9c474c113))


### Updates and Bug Fixes

* Update CSpell version (10.1.1) ([#2748](https://github.com/streetsidesoftware/cspell-action/issues/2748)) ([705b9d5](https://github.com/streetsidesoftware/cspell-action/commit/705b9d52721577e2d52605a9a49edab7fe99f25d))
* Update CSpell version (10.2.1) ([#2756](https://github.com/streetsidesoftware/cspell-action/issues/2756)) ([ff193e1](https://github.com/streetsidesoftware/cspell-action/commit/ff193e1f0fdf2a5b3393c02b514c1017785cd857))
* Update CSpell version (10.2.2) ([#2758](https://github.com/streetsidesoftware/cspell-action/issues/2758)) ([86da7af](https://github.com/streetsidesoftware/cspell-action/commit/86da7af2624e76aba6ec5aa3918d0fda114c2736))
* Update Dictionaries and Dependencies ([#2743](https://github.com/streetsidesoftware/cspell-action/issues/2743)) ([13f222e](https://github.com/streetsidesoftware/cspell-action/commit/13f222eac06bee3a9b1dd3b082279e7443c6d717))
* Update Dictionaries and Dependencies ([#2753](https://github.com/streetsidesoftware/cspell-action/issues/2753)) ([2f47bea](https://github.com/streetsidesoftware/cspell-action/commit/2f47bea1da38cdf1c52eacfd8c697663e411e713))
* Workflow Bot -- Update ALL Dependencies (main) ([#2747](https://github.com/streetsidesoftware/cspell-action/issues/2747)) ([388fa3e](https://github.com/streetsidesoftware/cspell-action/commit/388fa3e76a267621a4429f1f9fde48065a3582b2))
* Workflow Bot -- Update ALL Dependencies (main) ([#2752](https://github.com/streetsidesoftware/cspell-action/issues/2752)) ([c0b97ad](https://github.com/streetsidesoftware/cspell-action/commit/c0b97ad0173f0b318a0255b4276e9c3e413f4c55))

## [9.0.1](https://github.com/streetsidesoftware/cspell-action/compare/v9.0.0...v9.0.1) (2026-08-15)


### Updates and Bug Fixes

* make sure the dictionaries are up to date. ([#2733](https://github.com/streetsidesoftware/cspell-action/issues/2733)) ([ed61a9e](https://github.com/streetsidesoftware/cspell-action/commit/ed61a9ef501ef10e1857a1a852506743cc79913c))

## [9.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v8.4.0...v9.0.0) (2026-08-15)


### ⚠ BREAKING CHANGES

* Update CSpell version (10.0.0) ([#2675](https://github.com/streetsidesoftware/cspell-action/issues/2675))

### Features

* Update CSpell version (10.0.0) ([#2675](https://github.com/streetsidesoftware/cspell-action/issues/2675)) ([ad2c881](https://github.com/streetsidesoftware/cspell-action/commit/ad2c8811c41452c03875e40778bfffb824c5b46e))


### Updates and Bug Fixes

* Update CSpell version (10.0.1) ([#2711](https://github.com/streetsidesoftware/cspell-action/issues/2711)) ([27dd4ca](https://github.com/streetsidesoftware/cspell-action/commit/27dd4ca8ca703e4358a6d6359f28135cc2522eeb))
* Update Dictionaries and Dependencies ([#2717](https://github.com/streetsidesoftware/cspell-action/issues/2717)) ([7f801da](https://github.com/streetsidesoftware/cspell-action/commit/7f801dad894c9650fe1448adae011f10488c7319))
* Update Dictionaries and Dependencies ([#2729](https://github.com/streetsidesoftware/cspell-action/issues/2729)) ([7a30246](https://github.com/streetsidesoftware/cspell-action/commit/7a3024662c158b069170d64f5961cf5bfcfba8a5))
* Workflow Bot -- Update ALL Dependencies (main) ([#2676](https://github.com/streetsidesoftware/cspell-action/issues/2676)) ([927b1b4](https://github.com/streetsidesoftware/cspell-action/commit/927b1b484eb0b1a5d60be86898b3a3d37b768b60))
* Workflow Bot -- Update ALL Dependencies (main) ([#2683](https://github.com/streetsidesoftware/cspell-action/issues/2683)) ([1130633](https://github.com/streetsidesoftware/cspell-action/commit/1130633c547e1a54423f755c13eb5ad32ad6cd84))
* Workflow Bot -- Update ALL Dependencies (main) ([#2694](https://github.com/streetsidesoftware/cspell-action/issues/2694)) ([ec37533](https://github.com/streetsidesoftware/cspell-action/commit/ec37533c2a3b3538c99017b53454ff5a5e06abd3))
* Workflow Bot -- Update ALL Dependencies (main) ([#2695](https://github.com/streetsidesoftware/cspell-action/issues/2695)) ([7dcf120](https://github.com/streetsidesoftware/cspell-action/commit/7dcf1206fe16820657ebc51459e6292c3e9efc96))
* Workflow Bot -- Update ALL Dependencies (main) ([#2696](https://github.com/streetsidesoftware/cspell-action/issues/2696)) ([d552416](https://github.com/streetsidesoftware/cspell-action/commit/d552416f18f877a6508e5de33265bd6bbf1f51be))
* Workflow Bot -- Update ALL Dependencies (main) ([#2710](https://github.com/streetsidesoftware/cspell-action/issues/2710)) ([f433a62](https://github.com/streetsidesoftware/cspell-action/commit/f433a6252b1c9302284d950de2a903b9b372e03b))

## [8.4.0](https://github.com/streetsidesoftware/cspell-action/compare/v8.3.0...v8.4.0) (2026-04-05)


### Features

* Update CSpell version (9.8.0) ([#2674](https://github.com/streetsidesoftware/cspell-action/issues/2674)) ([fdcf3ba](https://github.com/streetsidesoftware/cspell-action/commit/fdcf3bab72b55ae5d9444f987b8d596960c093cc))


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#2628](https://github.com/streetsidesoftware/cspell-action/issues/2628)) ([356d6ad](https://github.com/streetsidesoftware/cspell-action/commit/356d6ad5a4f6dbd9411e5af7a97b4fb6f8a2401d))
* Update Dictionaries and Dependencies ([#2634](https://github.com/streetsidesoftware/cspell-action/issues/2634)) ([4d2f4fd](https://github.com/streetsidesoftware/cspell-action/commit/4d2f4fd6311e34b3ae1c4b95bbff649cf8cead85))
* Update Dictionaries and Dependencies ([#2642](https://github.com/streetsidesoftware/cspell-action/issues/2642)) ([21dee0c](https://github.com/streetsidesoftware/cspell-action/commit/21dee0c4a9988af996af6aaea4d5a74292acf071))
* Update Dictionaries and Dependencies ([#2657](https://github.com/streetsidesoftware/cspell-action/issues/2657)) ([3f8d667](https://github.com/streetsidesoftware/cspell-action/commit/3f8d667b78425b21b07f87f8e3e94bf3e7e484d6))
* Update Dictionaries and Dependencies ([#2661](https://github.com/streetsidesoftware/cspell-action/issues/2661)) ([e15595b](https://github.com/streetsidesoftware/cspell-action/commit/e15595b0eac2f375846ab553ba1deae0868e24a6))
* Update Dictionaries and Dependencies ([#2668](https://github.com/streetsidesoftware/cspell-action/issues/2668)) ([d58ab56](https://github.com/streetsidesoftware/cspell-action/commit/d58ab56ef7fe64fb65f634e97f7b65e1c733dc58))
* Workflow Bot -- Update ALL Dependencies (main) ([#2633](https://github.com/streetsidesoftware/cspell-action/issues/2633)) ([8adf80d](https://github.com/streetsidesoftware/cspell-action/commit/8adf80d571deb673a4d7cf303f924cc8031b6e50))
* Workflow Bot -- Update ALL Dependencies (main) ([#2637](https://github.com/streetsidesoftware/cspell-action/issues/2637)) ([6fe080d](https://github.com/streetsidesoftware/cspell-action/commit/6fe080d97a017716733f1e169d80869db40ef1dc))
* Workflow Bot -- Update ALL Dependencies (main) ([#2650](https://github.com/streetsidesoftware/cspell-action/issues/2650)) ([164c120](https://github.com/streetsidesoftware/cspell-action/commit/164c1202382abb4ae24f35df458729dbef116c04))
* Workflow Bot -- Update ALL Dependencies (main) ([#2652](https://github.com/streetsidesoftware/cspell-action/issues/2652)) ([dca5a81](https://github.com/streetsidesoftware/cspell-action/commit/dca5a813f7e560c963a4610f011d6c1d998d5628))
* Workflow Bot -- Update ALL Dependencies (main) ([#2656](https://github.com/streetsidesoftware/cspell-action/issues/2656)) ([1afd36f](https://github.com/streetsidesoftware/cspell-action/commit/1afd36f9ab08e8f74ba3c5b629c924315ac13fd5))
* Workflow Bot -- Update ALL Dependencies (main) ([#2663](https://github.com/streetsidesoftware/cspell-action/issues/2663)) ([a327cce](https://github.com/streetsidesoftware/cspell-action/commit/a327cce57ea14b84006db94c3f2ba4340670e233))

## [8.3.0](https://github.com/streetsidesoftware/cspell-action/compare/v8.2.0...v8.3.0) (2026-02-23)


### Features

* Update CSpell version (9.7.0) ([#2623](https://github.com/streetsidesoftware/cspell-action/issues/2623)) ([c133e41](https://github.com/streetsidesoftware/cspell-action/commit/c133e41e408e4cf02c7d3d86b98e5e16caccd3f0))


### Updates and Bug Fixes

* drop dependency upon `@actions/github` to get the context. ([#2594](https://github.com/streetsidesoftware/cspell-action/issues/2594)) ([8e0bc6f](https://github.com/streetsidesoftware/cspell-action/commit/8e0bc6fefa607865d06289ab27980236bbc75961))
* remove direct dependency upon @actions/core ([#2590](https://github.com/streetsidesoftware/cspell-action/issues/2590)) ([f599087](https://github.com/streetsidesoftware/cspell-action/commit/f59908714ba4a0d5d12a8a4e9c8684d2146d2685))
* Switch action to ESM using tsdown ([#2595](https://github.com/streetsidesoftware/cspell-action/issues/2595)) ([382af06](https://github.com/streetsidesoftware/cspell-action/commit/382af060a7ef0fbd94d2993b099ddc3e45cca481))
* Update CSpell version (9.6.4) ([#2598](https://github.com/streetsidesoftware/cspell-action/issues/2598)) ([c7a5b0d](https://github.com/streetsidesoftware/cspell-action/commit/c7a5b0db3db00a0a474d7a733e782447af7842ab))
* Update Dictionaries and Dependencies ([#2610](https://github.com/streetsidesoftware/cspell-action/issues/2610)) ([0b7f004](https://github.com/streetsidesoftware/cspell-action/commit/0b7f004e09e2b2dff1f08551803d79df7fd56333))
* Update Dictionaries and Dependencies ([#2613](https://github.com/streetsidesoftware/cspell-action/issues/2613)) ([b8b230a](https://github.com/streetsidesoftware/cspell-action/commit/b8b230ace7aa1f15bc2d786d79c7843ad80d0cb1))
* Update Dictionaries and Dependencies ([#2624](https://github.com/streetsidesoftware/cspell-action/issues/2624)) ([445d7c5](https://github.com/streetsidesoftware/cspell-action/commit/445d7c5ca72c2768ddcf24f3236da285340b9b88))
* Workflow Bot -- Update ALL Dependencies (main) ([#2597](https://github.com/streetsidesoftware/cspell-action/issues/2597)) ([405b6ec](https://github.com/streetsidesoftware/cspell-action/commit/405b6ec7ce9e24e6f3ae95dfe64f5bbb53876b12))

## [8.2.0](https://github.com/streetsidesoftware/cspell-action/compare/v8.1.2...v8.2.0) (2026-01-27)


### Features

* Update CSpell version (9.6.0) ([#2579](https://github.com/streetsidesoftware/cspell-action/issues/2579)) ([3b93a9d](https://github.com/streetsidesoftware/cspell-action/commit/3b93a9dd6046db94507162a46f5a2bf306e208e8))


### Updates and Bug Fixes

* Update CSpell version (9.6.1) ([#2583](https://github.com/streetsidesoftware/cspell-action/issues/2583)) ([e4206b2](https://github.com/streetsidesoftware/cspell-action/commit/e4206b25233cb24538facc2b15847de05ff97412))
* Update CSpell version (9.6.2) ([#2585](https://github.com/streetsidesoftware/cspell-action/issues/2585)) ([8611279](https://github.com/streetsidesoftware/cspell-action/commit/8611279637e223429e30fa7f29ed5d38dc993770))
* Update Dictionaries and Dependencies ([#2574](https://github.com/streetsidesoftware/cspell-action/issues/2574)) ([3d523d4](https://github.com/streetsidesoftware/cspell-action/commit/3d523d43db4105216082eb77a43914534f73c925))
* Workflow Bot -- Update ALL Dependencies (main) ([#2570](https://github.com/streetsidesoftware/cspell-action/issues/2570)) ([0d9fe36](https://github.com/streetsidesoftware/cspell-action/commit/0d9fe36eb65d3935077f62121271379c328ec6ea))

## [8.1.2](https://github.com/streetsidesoftware/cspell-action/compare/v8.1.1...v8.1.2) (2026-01-05)


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#2556](https://github.com/streetsidesoftware/cspell-action/issues/2556)) ([33ea783](https://github.com/streetsidesoftware/cspell-action/commit/33ea7832c5cbb7608fd92fb4e181efb0ff2b931f))
* Update Dictionaries and Dependencies ([#2563](https://github.com/streetsidesoftware/cspell-action/issues/2563)) ([11704ac](https://github.com/streetsidesoftware/cspell-action/commit/11704ac87f8e35742f6c0b75f4a8b085bbf9ad3f))
* Update Dictionaries and Dependencies ([#2569](https://github.com/streetsidesoftware/cspell-action/issues/2569)) ([afee6a9](https://github.com/streetsidesoftware/cspell-action/commit/afee6a93ac636cf6eb314e65f62be534d3cfdf98))
* Workflow Bot -- Update ALL Dependencies (main) ([#2559](https://github.com/streetsidesoftware/cspell-action/issues/2559)) ([7ed0362](https://github.com/streetsidesoftware/cspell-action/commit/7ed0362f1f319a88ce32aeffdb5631e7bcb11691))
* Workflow Bot -- Update ALL Dependencies (main) ([#2560](https://github.com/streetsidesoftware/cspell-action/issues/2560)) ([f5c420c](https://github.com/streetsidesoftware/cspell-action/commit/f5c420c9d4a82af88309e71f0239fdc7c4e375c9))

## [8.1.1](https://github.com/streetsidesoftware/cspell-action/compare/v8.1.0...v8.1.1) (2025-12-10)


### Updates and Bug Fixes

* Fix publishing step ([18eb68e](https://github.com/streetsidesoftware/cspell-action/commit/18eb68ecec6022ff335d12e6f77167fe7eaa864d))

## [8.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v8.0.0...v8.1.0) (2025-12-10)


### Documentation

* Upgrade checkout and cspell-action versions ([#2501](https://github.com/streetsidesoftware/cspell-action/issues/2501)) ([8d0a18b](https://github.com/streetsidesoftware/cspell-action/commit/8d0a18b2ef71a9fb9578843ac89efb47c067f6d9))


### Features

* Add summary option ([#2549](https://github.com/streetsidesoftware/cspell-action/issues/2549)) ([873ff5f](https://github.com/streetsidesoftware/cspell-action/commit/873ff5f29da239f4e704dd72bc2dd9c0517f4893))
* Update CSpell version (9.4.0) ([#2544](https://github.com/streetsidesoftware/cspell-action/issues/2544)) ([2e8603d](https://github.com/streetsidesoftware/cspell-action/commit/2e8603d01d4b32558bb365b99f8c08a14a776b7e))


### Updates and Bug Fixes

* Set esbuild target to node24 ([#2510](https://github.com/streetsidesoftware/cspell-action/issues/2510)) ([14af53b](https://github.com/streetsidesoftware/cspell-action/commit/14af53ba0aa8a7d3ac534bfade96334454ae95ce))
* Update CSpell version (9.3.1) ([#2508](https://github.com/streetsidesoftware/cspell-action/issues/2508)) ([a879e6e](https://github.com/streetsidesoftware/cspell-action/commit/a879e6e724cfd2968a7d8cdde46443e39dc75df5))
* Update CSpell version (9.3.2) ([#2516](https://github.com/streetsidesoftware/cspell-action/issues/2516)) ([c176300](https://github.com/streetsidesoftware/cspell-action/commit/c1763001699fb6909cd77ed50c0e921469f7159b))
* Update Dictionaries and Dependencies ([#2514](https://github.com/streetsidesoftware/cspell-action/issues/2514)) ([ccd54f7](https://github.com/streetsidesoftware/cspell-action/commit/ccd54f75f1b6666c147ab314041a8fe09fd79f1e))
* Update Dictionaries and Dependencies ([#2522](https://github.com/streetsidesoftware/cspell-action/issues/2522)) ([d4e5a6d](https://github.com/streetsidesoftware/cspell-action/commit/d4e5a6dc6902a76c699e177238bcf84ac3a5d537))
* Update Dictionaries and Dependencies ([#2527](https://github.com/streetsidesoftware/cspell-action/issues/2527)) ([aadf274](https://github.com/streetsidesoftware/cspell-action/commit/aadf2742bc05cf6e7c260f3efc92d36f0b3660bb))
* Update Dictionaries and Dependencies ([#2535](https://github.com/streetsidesoftware/cspell-action/issues/2535)) ([50b7781](https://github.com/streetsidesoftware/cspell-action/commit/50b7781a2760418b620f75d38b0cd48c1110089b))
* Update Dictionaries and Dependencies ([#2537](https://github.com/streetsidesoftware/cspell-action/issues/2537)) ([272b283](https://github.com/streetsidesoftware/cspell-action/commit/272b2830688e15c203a173e976661170287eb3cb))
* Workflow Bot -- Update ALL Dependencies (main) ([#2509](https://github.com/streetsidesoftware/cspell-action/issues/2509)) ([0c3c972](https://github.com/streetsidesoftware/cspell-action/commit/0c3c9727372f99314cd329eb06d8186099424441))
* Workflow Bot -- Update ALL Dependencies (main) ([#2511](https://github.com/streetsidesoftware/cspell-action/issues/2511)) ([98131f7](https://github.com/streetsidesoftware/cspell-action/commit/98131f74e9c9cdd1dd70e9f6fe1983f30c0fea3d))
* Workflow Bot -- Update ALL Dependencies (main) ([#2534](https://github.com/streetsidesoftware/cspell-action/issues/2534)) ([17d6e4f](https://github.com/streetsidesoftware/cspell-action/commit/17d6e4f8d5d4d8db751165ee656a578f8abdc6b8))
* Workflow Bot -- Update ALL Dependencies (main) ([#2539](https://github.com/streetsidesoftware/cspell-action/issues/2539)) ([e00d8fa](https://github.com/streetsidesoftware/cspell-action/commit/e00d8fa25d685c264b0587f71d9beb371c3a6e06))

## [8.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v7.2.1...v8.0.0) (2025-11-08)


### ⚠ BREAKING CHANGES

* Use node24 runner ([#2494](https://github.com/streetsidesoftware/cspell-action/issues/2494))

### Features

* Update CSpell version (9.3.0) ([#2487](https://github.com/streetsidesoftware/cspell-action/issues/2487)) ([cfa07c9](https://github.com/streetsidesoftware/cspell-action/commit/cfa07c9545a31a50c965724d805fc557de84811f))
* Use node24 runner ([#2494](https://github.com/streetsidesoftware/cspell-action/issues/2494)) ([10ce4d6](https://github.com/streetsidesoftware/cspell-action/commit/10ce4d6fd27fa311fa795ffc0ce4e26ed989693f))


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#2477](https://github.com/streetsidesoftware/cspell-action/issues/2477)) ([fcec23c](https://github.com/streetsidesoftware/cspell-action/commit/fcec23c887e161bf9bcd18a3ec37432c56807e31))

## [7.2.1](https://github.com/streetsidesoftware/cspell-action/compare/v7.2.0...v7.2.1) (2025-10-26)


### Updates and Bug Fixes

* empty report setting will use the value in a config file if it is defined, otherwise use `all` ([374c805](https://github.com/streetsidesoftware/cspell-action/commit/374c8056af660bd043cb1b2c9ce40fb840b90557))
* Make sure the report default is undefined ([#2475](https://github.com/streetsidesoftware/cspell-action/issues/2475)) ([33d4ba9](https://github.com/streetsidesoftware/cspell-action/commit/33d4ba9b613b6176aeee83a9560b56f0af47ba78))
* Update CSpell version (9.2.1) ([#2426](https://github.com/streetsidesoftware/cspell-action/issues/2426)) ([c7313f0](https://github.com/streetsidesoftware/cspell-action/commit/c7313f0c7dae0d3da5d5e0a1966c7266368c9fb1))
* Update CSpell version (9.2.2) ([#2460](https://github.com/streetsidesoftware/cspell-action/issues/2460)) ([f604f36](https://github.com/streetsidesoftware/cspell-action/commit/f604f36bd3d403de34fb7f4ec04ff0e61e35caf6))
* Update Dictionaries and Dependencies ([#2404](https://github.com/streetsidesoftware/cspell-action/issues/2404)) ([42b73be](https://github.com/streetsidesoftware/cspell-action/commit/42b73beb1ce1fe80ececca2bdecbf3906a9ba794))
* Update Dictionaries and Dependencies ([#2416](https://github.com/streetsidesoftware/cspell-action/issues/2416)) ([b7f60aa](https://github.com/streetsidesoftware/cspell-action/commit/b7f60aa26ff0d0c1607896edab39f2128ffd08b0))
* Update Dictionaries and Dependencies ([#2419](https://github.com/streetsidesoftware/cspell-action/issues/2419)) ([12aaed9](https://github.com/streetsidesoftware/cspell-action/commit/12aaed967a9aaf6cc6e11a6e7eaccf8b8e9cede9))
* Update Dictionaries and Dependencies ([#2433](https://github.com/streetsidesoftware/cspell-action/issues/2433)) ([910b662](https://github.com/streetsidesoftware/cspell-action/commit/910b66295380d239263a5fd4eb1919cb7db8d9d7))
* Update Dictionaries and Dependencies ([#2435](https://github.com/streetsidesoftware/cspell-action/issues/2435)) ([904b6fc](https://github.com/streetsidesoftware/cspell-action/commit/904b6fc4a2a7eee484b4c3851f1353d793096d90))
* Workflow Bot -- Update ALL Dependencies (main) ([#2403](https://github.com/streetsidesoftware/cspell-action/issues/2403)) ([22b01fb](https://github.com/streetsidesoftware/cspell-action/commit/22b01fb8e9a528ee5fd6583347d6fc77852dda91))
* Workflow Bot -- Update ALL Dependencies (main) ([#2417](https://github.com/streetsidesoftware/cspell-action/issues/2417)) ([db2a037](https://github.com/streetsidesoftware/cspell-action/commit/db2a0370ad532243186721d589c3512c7a952bcf))
* Workflow Bot -- Update ALL Dependencies (main) ([#2434](https://github.com/streetsidesoftware/cspell-action/issues/2434)) ([cb25c56](https://github.com/streetsidesoftware/cspell-action/commit/cb25c5649f2b7cbacb608b841b3bf3e41f8b9cec))
* Workflow Bot -- Update ALL Dependencies (main) ([#2446](https://github.com/streetsidesoftware/cspell-action/issues/2446)) ([b54e668](https://github.com/streetsidesoftware/cspell-action/commit/b54e668902b4a358cd497c12a1e6fc425b440807))
* Workflow Bot -- Update ALL Dependencies (main) ([#2448](https://github.com/streetsidesoftware/cspell-action/issues/2448)) ([72ae91e](https://github.com/streetsidesoftware/cspell-action/commit/72ae91e90fa38f2335a60e233a847a6d00a9f221))
* Workflow Bot -- Update ALL Dependencies (main) ([#2451](https://github.com/streetsidesoftware/cspell-action/issues/2451)) ([5ebb234](https://github.com/streetsidesoftware/cspell-action/commit/5ebb234d550e2a1f042a7eab0a8e9f435c065ad1))

## [7.2.0](https://github.com/streetsidesoftware/cspell-action/compare/v7.1.2...v7.2.0) (2025-07-26)


### Features

* Update CSpell version (9.2.0) ([#2391](https://github.com/streetsidesoftware/cspell-action/issues/2391)) ([7b25076](https://github.com/streetsidesoftware/cspell-action/commit/7b25076b62cd8a910c77b2734b8004ce6125cdf4))


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#2394](https://github.com/streetsidesoftware/cspell-action/issues/2394)) ([fc07b1d](https://github.com/streetsidesoftware/cspell-action/commit/fc07b1dea49a1fa2f5b2cc0878fe4c8dd060f190))

## [7.1.2](https://github.com/streetsidesoftware/cspell-action/compare/v7.1.1...v7.1.2) (2025-07-13)


### Updates and Bug Fixes

* Update CSpell version (9.1.5) ([#2389](https://github.com/streetsidesoftware/cspell-action/issues/2389)) ([47fec0d](https://github.com/streetsidesoftware/cspell-action/commit/47fec0d74e8005471f57aeaa4b86ae2bc5197de1))
* Update Dictionaries and Dependencies ([#2385](https://github.com/streetsidesoftware/cspell-action/issues/2385)) ([b8baba1](https://github.com/streetsidesoftware/cspell-action/commit/b8baba18fc56d1bd8b64f0b96cab31978c2e802c))

## [7.1.1](https://github.com/streetsidesoftware/cspell-action/compare/v7.1.0...v7.1.1) (2025-07-08)


### Updates and Bug Fixes

* Update CSpell version (9.1.3) ([#2379](https://github.com/streetsidesoftware/cspell-action/issues/2379)) ([eea88e2](https://github.com/streetsidesoftware/cspell-action/commit/eea88e2027d7fc06674cd07e7de6900bbabb7e14))
* Update Dictionaries and Dependencies ([#2381](https://github.com/streetsidesoftware/cspell-action/issues/2381)) ([b20f418](https://github.com/streetsidesoftware/cspell-action/commit/b20f418665bd5e3d6ff63cd693178ce53fffd3e4))

## [7.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v7.0.1...v7.1.0) (2025-07-03)


### Features

* expose the `report` argument via the action inputs ([#2373](https://github.com/streetsidesoftware/cspell-action/issues/2373)) ([e874b8c](https://github.com/streetsidesoftware/cspell-action/commit/e874b8c631e636f80da2bb9a6482b1f9aadc25e3))
* Update CSpell version (9.1.1) ([#2349](https://github.com/streetsidesoftware/cspell-action/issues/2349)) ([dafdece](https://github.com/streetsidesoftware/cspell-action/commit/dafdecea11fc19e66214f84274d37fe4cb2a4eaf))


### Updates and Bug Fixes

* Update CSpell version (9.1.2) ([#2358](https://github.com/streetsidesoftware/cspell-action/issues/2358)) ([4082801](https://github.com/streetsidesoftware/cspell-action/commit/4082801fef050a36832116fc91253dc99581fc67))
* Update Dictionaries and Dependencies ([#2341](https://github.com/streetsidesoftware/cspell-action/issues/2341)) ([366bfc1](https://github.com/streetsidesoftware/cspell-action/commit/366bfc1caa7b4630d15720d5eca25e3999557e5e))
* Update Dictionaries and Dependencies ([#2345](https://github.com/streetsidesoftware/cspell-action/issues/2345)) ([0c9416c](https://github.com/streetsidesoftware/cspell-action/commit/0c9416cecf6c064a91a379dec294680ee50a0477))
* Update Dictionaries and Dependencies ([#2348](https://github.com/streetsidesoftware/cspell-action/issues/2348)) ([acadf5d](https://github.com/streetsidesoftware/cspell-action/commit/acadf5d06be20fb20edbf721ee9413f07a396704))
* Update Dictionaries and Dependencies ([#2355](https://github.com/streetsidesoftware/cspell-action/issues/2355)) ([1493194](https://github.com/streetsidesoftware/cspell-action/commit/1493194a86d1cabc4f5b030fc383a0fcb4710542))
* Update Dictionaries and Dependencies ([#2363](https://github.com/streetsidesoftware/cspell-action/issues/2363)) ([806cff9](https://github.com/streetsidesoftware/cspell-action/commit/806cff988bb291083f108acdbda7a8ef6e2bf3a2))
* Update Dictionaries and Dependencies ([#2372](https://github.com/streetsidesoftware/cspell-action/issues/2372)) ([b343c10](https://github.com/streetsidesoftware/cspell-action/commit/b343c1031a2167562f1eda3cb757678589e4999d))
* Workflow Bot -- Update ALL Dependencies (main) ([#2335](https://github.com/streetsidesoftware/cspell-action/issues/2335)) ([1d972ad](https://github.com/streetsidesoftware/cspell-action/commit/1d972adc57b4cfe67aeeba47dd836897afbe8926))

## [7.0.1](https://github.com/streetsidesoftware/cspell-action/compare/v7.0.0...v7.0.1) (2025-05-28)


### Updates and Bug Fixes

* Update CSpell version (9.0.2) ([#2314](https://github.com/streetsidesoftware/cspell-action/issues/2314)) ([d51b087](https://github.com/streetsidesoftware/cspell-action/commit/d51b0875e0a39d684e34d7a1479c59835efd51a1))
* Update Dictionaries and Dependencies ([#2308](https://github.com/streetsidesoftware/cspell-action/issues/2308)) ([dc9cd08](https://github.com/streetsidesoftware/cspell-action/commit/dc9cd08ea27609025cda2a0e0999ffa940ff1b94))
* Update Dictionaries and Dependencies ([#2312](https://github.com/streetsidesoftware/cspell-action/issues/2312)) ([f65dd69](https://github.com/streetsidesoftware/cspell-action/commit/f65dd6967b2a277400b41b2112ab666f696641bb))
* update output to include "errors" ([#2327](https://github.com/streetsidesoftware/cspell-action/issues/2327)) ([7e8e40b](https://github.com/streetsidesoftware/cspell-action/commit/7e8e40b09c5b7ddfca9b4e4f285b3c1222f54ea4))
* Workflow Bot -- Update ALL Dependencies (main) ([#2303](https://github.com/streetsidesoftware/cspell-action/issues/2303)) ([1158e1f](https://github.com/streetsidesoftware/cspell-action/commit/1158e1fa6a21a0c6f5983a146b0cf08176720cf7))
* Workflow Bot -- Update ALL Dependencies (main) ([#2320](https://github.com/streetsidesoftware/cspell-action/issues/2320)) ([337260e](https://github.com/streetsidesoftware/cspell-action/commit/337260e33baea41d66488a2a64500dda590e40b2))
* Workflow Bot -- Update ALL Dependencies (main) ([#2321](https://github.com/streetsidesoftware/cspell-action/issues/2321)) ([6387b34](https://github.com/streetsidesoftware/cspell-action/commit/6387b344b9f82a846f7d9a0e4fce9baad9c112a5))

## [7.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.11.1...v7.0.0) (2025-05-08)


### ⚠ BREAKING CHANGES

* Update CSpell version (9.0.0) ([#2278](https://github.com/streetsidesoftware/cspell-action/issues/2278))

### Documentation

* Update README ([#2288](https://github.com/streetsidesoftware/cspell-action/issues/2288)) ([874818f](https://github.com/streetsidesoftware/cspell-action/commit/874818fc043f81ef068810cc6c3d5d5bd7a94aef))


### Features

* Update CSpell version (9.0.0) ([#2278](https://github.com/streetsidesoftware/cspell-action/issues/2278)) ([8a41d2d](https://github.com/streetsidesoftware/cspell-action/commit/8a41d2d43de001a26ce606d82c8a0cce4d90de48))


### Updates and Bug Fixes

* Update CSpell version (9.0.1) ([#2297](https://github.com/streetsidesoftware/cspell-action/issues/2297)) ([2fc8537](https://github.com/streetsidesoftware/cspell-action/commit/2fc853798181f6133fda13a62324b40e1d324b6d))
* Update Dictionaries and Dependencies ([#2289](https://github.com/streetsidesoftware/cspell-action/issues/2289)) ([3d94181](https://github.com/streetsidesoftware/cspell-action/commit/3d9418150143826bdd0a80467557d15e9e0e9d6d))
* Update Dictionaries and Dependencies ([#2290](https://github.com/streetsidesoftware/cspell-action/issues/2290)) ([01d5d65](https://github.com/streetsidesoftware/cspell-action/commit/01d5d652329040e6f79c0ca92a1239d40ad2ec6e))
* Update Dictionaries and Dependencies ([#2296](https://github.com/streetsidesoftware/cspell-action/issues/2296)) ([e04f0dd](https://github.com/streetsidesoftware/cspell-action/commit/e04f0ddf5a3f40ed0ec18bf8fbe4e99bda55654d))
* Workflow Bot -- Update ALL Dependencies (main) ([#2291](https://github.com/streetsidesoftware/cspell-action/issues/2291)) ([4e70dd3](https://github.com/streetsidesoftware/cspell-action/commit/4e70dd32dbf67853058af45bfdaba3baefda8dbc))

## [6.11.1](https://github.com/streetsidesoftware/cspell-action/compare/v6.11.0...v6.11.1) (2025-05-05)


### Updates and Bug Fixes

* Update CSpell version (8.19.2) ([#2255](https://github.com/streetsidesoftware/cspell-action/issues/2255)) ([912aab8](https://github.com/streetsidesoftware/cspell-action/commit/912aab83a18fc7868b3b5437d51acf84f5522f1e))
* Update CSpell version (8.19.3) ([#2267](https://github.com/streetsidesoftware/cspell-action/issues/2267)) ([d320968](https://github.com/streetsidesoftware/cspell-action/commit/d3209683d040134ed95c6b34713f232a19413ef6))
* Update CSpell version (8.19.4) ([#2275](https://github.com/streetsidesoftware/cspell-action/issues/2275)) ([4b43f0b](https://github.com/streetsidesoftware/cspell-action/commit/4b43f0b35e509a0373278f3ece96c9ee1cf7e8fc))
* Update Dictionaries and Dependencies ([#2263](https://github.com/streetsidesoftware/cspell-action/issues/2263)) ([be1658b](https://github.com/streetsidesoftware/cspell-action/commit/be1658b35f1c49805128ae0905153d9ed00d22fa))
* Update Dictionaries and Dependencies ([#2276](https://github.com/streetsidesoftware/cspell-action/issues/2276)) ([d060e9c](https://github.com/streetsidesoftware/cspell-action/commit/d060e9cf1b7eeeff0e1aaa5fcd0cb96e584df517))

## [6.11.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.10.1...v6.11.0) (2025-04-19)


### Features

* Update CSpell version (8.18.0) ([#2219](https://github.com/streetsidesoftware/cspell-action/issues/2219)) ([e4ca5f4](https://github.com/streetsidesoftware/cspell-action/commit/e4ca5f4b33a007e2dbed0e57738b333fe19d43d7))
* Update CSpell version (8.19.0) ([#2240](https://github.com/streetsidesoftware/cspell-action/issues/2240)) ([8b92eac](https://github.com/streetsidesoftware/cspell-action/commit/8b92eacab7f2112b77b0c07969f757509ca01bec))


### Updates and Bug Fixes

* Update CSpell version (8.18.1) ([#2221](https://github.com/streetsidesoftware/cspell-action/issues/2221)) ([5b9c4fd](https://github.com/streetsidesoftware/cspell-action/commit/5b9c4fd9fe8b7300944a52d3b9b4535d9cb11c3d))
* Update CSpell version (8.19.1) ([#2247](https://github.com/streetsidesoftware/cspell-action/issues/2247)) ([8b55c6f](https://github.com/streetsidesoftware/cspell-action/commit/8b55c6ff0bab889f111e0094ae694ea0c273bb61))
* Update Dictionaries and Dependencies ([#2198](https://github.com/streetsidesoftware/cspell-action/issues/2198)) ([2923113](https://github.com/streetsidesoftware/cspell-action/commit/2923113f14f176b00ba7c0af3c408ed9840b6ee4))
* Update Dictionaries and Dependencies ([#2200](https://github.com/streetsidesoftware/cspell-action/issues/2200)) ([89a4777](https://github.com/streetsidesoftware/cspell-action/commit/89a47774a5341b3c342a92e7380862d17cf55362))
* Update Dictionaries and Dependencies ([#2205](https://github.com/streetsidesoftware/cspell-action/issues/2205)) ([e7716fd](https://github.com/streetsidesoftware/cspell-action/commit/e7716fde1e1ae9cc05b5d3f676b6cf5175d0b04e))
* Update Dictionaries and Dependencies ([#2227](https://github.com/streetsidesoftware/cspell-action/issues/2227)) ([2f9e15e](https://github.com/streetsidesoftware/cspell-action/commit/2f9e15e69c07c6133d68d48cb1a29fce8faaa709))
* Update Dictionaries and Dependencies ([#2229](https://github.com/streetsidesoftware/cspell-action/issues/2229)) ([a15a02c](https://github.com/streetsidesoftware/cspell-action/commit/a15a02c3ef914f0f8550513b8380e00994d693c4))
* Update Dictionaries and Dependencies ([#2234](https://github.com/streetsidesoftware/cspell-action/issues/2234)) ([129162e](https://github.com/streetsidesoftware/cspell-action/commit/129162e8f2a8f2e3a42f5aa8c0707b93fef17012))
* Update Dictionaries and Dependencies ([#2239](https://github.com/streetsidesoftware/cspell-action/issues/2239)) ([6ac40a8](https://github.com/streetsidesoftware/cspell-action/commit/6ac40a8b3c287cabb6f3eebd552fc4c15968067c))
* Workflow Bot -- Update ALL Dependencies (main) ([#2202](https://github.com/streetsidesoftware/cspell-action/issues/2202)) ([f5a93e8](https://github.com/streetsidesoftware/cspell-action/commit/f5a93e8989e8f0e0d6eb23749067278cfe21fbbf))
* Workflow Bot -- Update ALL Dependencies (main) ([#2222](https://github.com/streetsidesoftware/cspell-action/issues/2222)) ([db38a6c](https://github.com/streetsidesoftware/cspell-action/commit/db38a6c1e0427172ec92662ee8cf64e72a453e56))
* Workflow Bot -- Update ALL Dependencies (main) ([#2253](https://github.com/streetsidesoftware/cspell-action/issues/2253)) ([1c59b73](https://github.com/streetsidesoftware/cspell-action/commit/1c59b737696d47c6879dadd4a80b7a90fe9cfaca))

## [6.10.1](https://github.com/streetsidesoftware/cspell-action/compare/v6.10.0...v6.10.1) (2025-03-09)


### Updates and Bug Fixes

* Update CSpell version (8.17.2) ([#2123](https://github.com/streetsidesoftware/cspell-action/issues/2123)) ([e2af10b](https://github.com/streetsidesoftware/cspell-action/commit/e2af10b5d7b127a0e8e6817df4e2c06d3dad001e))
* Update CSpell version (8.17.3) ([#2143](https://github.com/streetsidesoftware/cspell-action/issues/2143)) ([7e2972a](https://github.com/streetsidesoftware/cspell-action/commit/7e2972ab28bfd2d2a0e5f1fd1bf5af96ee21b34e))
* Update CSpell version (8.17.4) ([#2165](https://github.com/streetsidesoftware/cspell-action/issues/2165)) ([32c6b31](https://github.com/streetsidesoftware/cspell-action/commit/32c6b3112c165155646f311d42af16430c4cf08a))
* Update CSpell version (8.17.5) ([#2172](https://github.com/streetsidesoftware/cspell-action/issues/2172)) ([57085e7](https://github.com/streetsidesoftware/cspell-action/commit/57085e7d349fe8523a3874f9a46230ec868c2e13))
* Update Dictionaries and Dependencies ([#2102](https://github.com/streetsidesoftware/cspell-action/issues/2102)) ([cab8097](https://github.com/streetsidesoftware/cspell-action/commit/cab8097b70be422a9391fc5e1fd8bb8079f3e530))
* Update Dictionaries and Dependencies ([#2105](https://github.com/streetsidesoftware/cspell-action/issues/2105)) ([a221622](https://github.com/streetsidesoftware/cspell-action/commit/a221622a423a6a77ebda1e0278f1f461f62e301b))
* Update Dictionaries and Dependencies ([#2110](https://github.com/streetsidesoftware/cspell-action/issues/2110)) ([e15e2a6](https://github.com/streetsidesoftware/cspell-action/commit/e15e2a6478e0b54bd305d04a09d2e250cf201a73))
* Update Dictionaries and Dependencies ([#2111](https://github.com/streetsidesoftware/cspell-action/issues/2111)) ([bb7954c](https://github.com/streetsidesoftware/cspell-action/commit/bb7954c72a309cd0b551550ebe7220946be417f0))
* Update Dictionaries and Dependencies ([#2114](https://github.com/streetsidesoftware/cspell-action/issues/2114)) ([8f4e6d4](https://github.com/streetsidesoftware/cspell-action/commit/8f4e6d431d69aaad5b76ad16b5af2ff0893be660))
* Update Dictionaries and Dependencies ([#2116](https://github.com/streetsidesoftware/cspell-action/issues/2116)) ([cdf4be0](https://github.com/streetsidesoftware/cspell-action/commit/cdf4be03b10e5bc290f23aa763a8f73e95b459ee))
* Update Dictionaries and Dependencies ([#2124](https://github.com/streetsidesoftware/cspell-action/issues/2124)) ([bfc01af](https://github.com/streetsidesoftware/cspell-action/commit/bfc01af2e934177db8b9cace39f4bd5e1a329b71))
* Update Dictionaries and Dependencies ([#2138](https://github.com/streetsidesoftware/cspell-action/issues/2138)) ([5a6fbb9](https://github.com/streetsidesoftware/cspell-action/commit/5a6fbb9c25c5bcfa133cd47cdee4717a69b23b5e))
* Update Dictionaries and Dependencies ([#2153](https://github.com/streetsidesoftware/cspell-action/issues/2153)) ([266170c](https://github.com/streetsidesoftware/cspell-action/commit/266170c6acc3e9bfe92d1d35f917277e9e44b3b5))
* Update Dictionaries and Dependencies ([#2155](https://github.com/streetsidesoftware/cspell-action/issues/2155)) ([92d247f](https://github.com/streetsidesoftware/cspell-action/commit/92d247fb1dc732db4f6597e4e4a7599f62d0d63b))
* Update Dictionaries and Dependencies ([#2171](https://github.com/streetsidesoftware/cspell-action/issues/2171)) ([6aeda12](https://github.com/streetsidesoftware/cspell-action/commit/6aeda1272a9858369899bdc67123969a931935e1))
* Update Dictionaries and Dependencies ([#2179](https://github.com/streetsidesoftware/cspell-action/issues/2179)) ([5d0af97](https://github.com/streetsidesoftware/cspell-action/commit/5d0af97837831267063330efd6c9519d6cc84288))
* Update Dictionaries and Dependencies ([#2180](https://github.com/streetsidesoftware/cspell-action/issues/2180)) ([0c9f39d](https://github.com/streetsidesoftware/cspell-action/commit/0c9f39d39837eb5d78ee6d69fd8271b715eb8297))
* Update Dictionaries and Dependencies ([#2181](https://github.com/streetsidesoftware/cspell-action/issues/2181)) ([a840118](https://github.com/streetsidesoftware/cspell-action/commit/a840118c256ebb530a1dc7dc9a351b51e980155b))
* Workflow Bot -- Update ALL Dependencies (main) ([#2096](https://github.com/streetsidesoftware/cspell-action/issues/2096)) ([09a0346](https://github.com/streetsidesoftware/cspell-action/commit/09a03469db6ea39d1ed16b89dbeb1ba5dc5c80bb))
* Workflow Bot -- Update ALL Dependencies (main) ([#2100](https://github.com/streetsidesoftware/cspell-action/issues/2100)) ([e4e6343](https://github.com/streetsidesoftware/cspell-action/commit/e4e634336f8bf28991d19df90db0efb9454db440))
* Workflow Bot -- Update ALL Dependencies (main) ([#2107](https://github.com/streetsidesoftware/cspell-action/issues/2107)) ([7ea6c27](https://github.com/streetsidesoftware/cspell-action/commit/7ea6c27f22ab49deee3cfd18b247d01f7cbfe3ff))
* Workflow Bot -- Update ALL Dependencies (main) ([#2109](https://github.com/streetsidesoftware/cspell-action/issues/2109)) ([e236a8e](https://github.com/streetsidesoftware/cspell-action/commit/e236a8ea0d11777f3a844eb15d90fb5e18ff8070))
* Workflow Bot -- Update ALL Dependencies (main) ([#2115](https://github.com/streetsidesoftware/cspell-action/issues/2115)) ([61d59f7](https://github.com/streetsidesoftware/cspell-action/commit/61d59f705d60891ab1cc81c357389c99771cb9ee))
* Workflow Bot -- Update ALL Dependencies (main) ([#2136](https://github.com/streetsidesoftware/cspell-action/issues/2136)) ([fde3fcb](https://github.com/streetsidesoftware/cspell-action/commit/fde3fcb087c586a4cfab62125de606da6f6cfd2f))
* Workflow Bot -- Update ALL Dependencies (main) ([#2147](https://github.com/streetsidesoftware/cspell-action/issues/2147)) ([ee6f5c0](https://github.com/streetsidesoftware/cspell-action/commit/ee6f5c024799e30bf6d1d6c4564039b093ba75a4))
* Workflow Bot -- Update ALL Dependencies (main) ([#2159](https://github.com/streetsidesoftware/cspell-action/issues/2159)) ([f06d7f0](https://github.com/streetsidesoftware/cspell-action/commit/f06d7f0aa344b05475b4561d63816215c71923d3))
* Workflow Bot -- Update ALL Dependencies (main) ([#2164](https://github.com/streetsidesoftware/cspell-action/issues/2164)) ([110b056](https://github.com/streetsidesoftware/cspell-action/commit/110b0565c036fb7848ec6da32fd288196d31cfd8))
* Workflow Bot -- Update ALL Dependencies (main) ([#2175](https://github.com/streetsidesoftware/cspell-action/issues/2175)) ([3771b80](https://github.com/streetsidesoftware/cspell-action/commit/3771b80513149627cacc70cec19bce5ccece78d2))

## [6.10.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.9.0...v6.10.0) (2024-12-17)


### Features

* Update CSpell version (8.16.0) ([#2038](https://github.com/streetsidesoftware/cspell-action/issues/2038)) ([3b90e5a](https://github.com/streetsidesoftware/cspell-action/commit/3b90e5a5ff609ad35176d3813b4454ada67cd3f8))
* Update CSpell version (8.17.1) ([#2090](https://github.com/streetsidesoftware/cspell-action/issues/2090)) ([d2f25b7](https://github.com/streetsidesoftware/cspell-action/commit/d2f25b781c37b627466c7eee98633dff239d7830))


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#2049](https://github.com/streetsidesoftware/cspell-action/issues/2049)) ([95aeedc](https://github.com/streetsidesoftware/cspell-action/commit/95aeedca29aa8569cdf090f0a4ac7872a2c11417))
* Update Dictionaries and Dependencies ([#2057](https://github.com/streetsidesoftware/cspell-action/issues/2057)) ([25f6b96](https://github.com/streetsidesoftware/cspell-action/commit/25f6b9680256c47354dd04cdef56f550c00b6685))
* Update Dictionaries and Dependencies ([#2059](https://github.com/streetsidesoftware/cspell-action/issues/2059)) ([5363fc8](https://github.com/streetsidesoftware/cspell-action/commit/5363fc8ea0ede6039b3f80cfab3253f3cefaaf7b))
* Update Dictionaries and Dependencies ([#2065](https://github.com/streetsidesoftware/cspell-action/issues/2065)) ([74e4b99](https://github.com/streetsidesoftware/cspell-action/commit/74e4b999f5e5f945fc2fe75ea63e0d55b81b7b23))
* Update Dictionaries and Dependencies ([#2074](https://github.com/streetsidesoftware/cspell-action/issues/2074)) ([f872d14](https://github.com/streetsidesoftware/cspell-action/commit/f872d14d6468d53fdab365da704fed8aba1326c5))
* Update Dictionaries and Dependencies ([#2085](https://github.com/streetsidesoftware/cspell-action/issues/2085)) ([f4339a9](https://github.com/streetsidesoftware/cspell-action/commit/f4339a94997679e190f2f6f74986dbd28a318032))
* Workflow Bot -- Update ALL Dependencies (main) ([#2058](https://github.com/streetsidesoftware/cspell-action/issues/2058)) ([f1a3efb](https://github.com/streetsidesoftware/cspell-action/commit/f1a3efbcc7d5be2f315b7c49cbec06078c6697e1))
* Workflow Bot -- Update ALL Dependencies (main) ([#2060](https://github.com/streetsidesoftware/cspell-action/issues/2060)) ([857edaf](https://github.com/streetsidesoftware/cspell-action/commit/857edaf1ebd992ff0356996d16d85b94cb9170e6))
* Workflow Bot -- Update ALL Dependencies (main) ([#2069](https://github.com/streetsidesoftware/cspell-action/issues/2069)) ([128111e](https://github.com/streetsidesoftware/cspell-action/commit/128111efe7a9a9b9fb492c0d52199e9d0f2f7fff))

## [6.9.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.8.1...v6.9.0) (2024-11-04)


### Features

* Update CSpell version (8.14.1) ([#1908](https://github.com/streetsidesoftware/cspell-action/issues/1908)) ([91cd27c](https://github.com/streetsidesoftware/cspell-action/commit/91cd27cc361261545cb69fc36e06bf8c0c81764c))
* Update CSpell version (8.15.1) ([#1978](https://github.com/streetsidesoftware/cspell-action/issues/1978)) ([b5869a4](https://github.com/streetsidesoftware/cspell-action/commit/b5869a41983486958566ebd4cac0a8df953368b7))


### Updates and Bug Fixes

* Update CSpell version (8.14.2) ([#1914](https://github.com/streetsidesoftware/cspell-action/issues/1914)) ([afe2444](https://github.com/streetsidesoftware/cspell-action/commit/afe2444deb897ed72efa26f0899ef7bef20dffbe))
* Update CSpell version (8.14.4) ([#1948](https://github.com/streetsidesoftware/cspell-action/issues/1948)) ([985a0d8](https://github.com/streetsidesoftware/cspell-action/commit/985a0d880dc7b16cc4f47623eb2a84c84dccfb3b))
* Update CSpell version (8.15.2) ([#1985](https://github.com/streetsidesoftware/cspell-action/issues/1985)) ([7f227a0](https://github.com/streetsidesoftware/cspell-action/commit/7f227a09689ec8ab4b5d443fa7d2b474475fc74e))
* Update CSpell version (8.15.3) ([#1997](https://github.com/streetsidesoftware/cspell-action/issues/1997)) ([6220e8e](https://github.com/streetsidesoftware/cspell-action/commit/6220e8e7648faee34ce47f82dfc1bbae273a1050))
* Update CSpell version (8.15.4) ([#1999](https://github.com/streetsidesoftware/cspell-action/issues/1999)) ([116c5e5](https://github.com/streetsidesoftware/cspell-action/commit/116c5e588c1b0580b73b12ff7ef4b887f4319b0a))
* Update CSpell version (8.15.5) ([#2027](https://github.com/streetsidesoftware/cspell-action/issues/2027)) ([48545bb](https://github.com/streetsidesoftware/cspell-action/commit/48545bb5a02bc8e7536490258198231bdbd0a1b6))
* Update CSpell version (8.15.7) ([#2031](https://github.com/streetsidesoftware/cspell-action/issues/2031)) ([550f91e](https://github.com/streetsidesoftware/cspell-action/commit/550f91e70abaa315c2f793391f9819fade20c67f))
* Update Dictionaries and Dependencies ([#1916](https://github.com/streetsidesoftware/cspell-action/issues/1916)) ([3c4a8f9](https://github.com/streetsidesoftware/cspell-action/commit/3c4a8f9963b6bc9e1d327e1596b517d11783aa4a))
* Update Dictionaries and Dependencies ([#1917](https://github.com/streetsidesoftware/cspell-action/issues/1917)) ([6de7a36](https://github.com/streetsidesoftware/cspell-action/commit/6de7a36085282724ae87d57711d9b3f73ed3923d))
* Update Dictionaries and Dependencies ([#1920](https://github.com/streetsidesoftware/cspell-action/issues/1920)) ([5e139b3](https://github.com/streetsidesoftware/cspell-action/commit/5e139b3a782bf1ee28b2a4ae39965ac30d7832bc))
* Update Dictionaries and Dependencies ([#1922](https://github.com/streetsidesoftware/cspell-action/issues/1922)) ([5b7183f](https://github.com/streetsidesoftware/cspell-action/commit/5b7183fb768ca7471244660795a8daf8a213a8b1))
* Update Dictionaries and Dependencies ([#1924](https://github.com/streetsidesoftware/cspell-action/issues/1924)) ([5091d30](https://github.com/streetsidesoftware/cspell-action/commit/5091d30b095bad3c4864dbf3f4126a8fb0e2330b))
* Update Dictionaries and Dependencies ([#1926](https://github.com/streetsidesoftware/cspell-action/issues/1926)) ([df0b7e0](https://github.com/streetsidesoftware/cspell-action/commit/df0b7e04bddb5779f21e9468a39b3ac81ca05bd5))
* Update Dictionaries and Dependencies ([#1951](https://github.com/streetsidesoftware/cspell-action/issues/1951)) ([6039b42](https://github.com/streetsidesoftware/cspell-action/commit/6039b429eedcbea545eeb6ca480363ccfbab655e))
* Update Dictionaries and Dependencies ([#1955](https://github.com/streetsidesoftware/cspell-action/issues/1955)) ([efa0e0a](https://github.com/streetsidesoftware/cspell-action/commit/efa0e0abffe95a018b13510ba6051a422002912d))
* Update Dictionaries and Dependencies ([#1969](https://github.com/streetsidesoftware/cspell-action/issues/1969)) ([345dc0c](https://github.com/streetsidesoftware/cspell-action/commit/345dc0cee718d09053f0ecec547832054cc69907))
* Update Dictionaries and Dependencies ([#1974](https://github.com/streetsidesoftware/cspell-action/issues/1974)) ([c8a0d37](https://github.com/streetsidesoftware/cspell-action/commit/c8a0d3736885bb87655db28e4c084acc4eb4cbf7))
* Update Dictionaries and Dependencies ([#1975](https://github.com/streetsidesoftware/cspell-action/issues/1975)) ([2798f59](https://github.com/streetsidesoftware/cspell-action/commit/2798f59c7dee9b28f7591e83d022ee12ba0adfd3))
* Update Dictionaries and Dependencies ([#2009](https://github.com/streetsidesoftware/cspell-action/issues/2009)) ([c961b71](https://github.com/streetsidesoftware/cspell-action/commit/c961b710335023d000511c8c6e5906dadb6a8872))
* Update Dictionaries and Dependencies ([#2015](https://github.com/streetsidesoftware/cspell-action/issues/2015)) ([fe4f7b4](https://github.com/streetsidesoftware/cspell-action/commit/fe4f7b4e096a7a08eaf655cf04e0b11f7c033a68))
* Update Dictionaries and Dependencies ([#2034](https://github.com/streetsidesoftware/cspell-action/issues/2034)) ([a1df913](https://github.com/streetsidesoftware/cspell-action/commit/a1df9139fb4812e5c5e504d7e98bd5484417cbd8))
* Workflow Bot -- Update ALL Dependencies (main) ([#1906](https://github.com/streetsidesoftware/cspell-action/issues/1906)) ([e5a7002](https://github.com/streetsidesoftware/cspell-action/commit/e5a700204bd68ecd72eee598e8a3250c6e8f6b24))
* Workflow Bot -- Update ALL Dependencies (main) ([#1912](https://github.com/streetsidesoftware/cspell-action/issues/1912)) ([cabf11c](https://github.com/streetsidesoftware/cspell-action/commit/cabf11cf15bf9b683de613a067731b36396492b4))
* Workflow Bot -- Update ALL Dependencies (main) ([#1932](https://github.com/streetsidesoftware/cspell-action/issues/1932)) ([80c4084](https://github.com/streetsidesoftware/cspell-action/commit/80c40849e6891e8f5e5045c85d085fe855f7d608))
* Workflow Bot -- Update ALL Dependencies (main) ([#1968](https://github.com/streetsidesoftware/cspell-action/issues/1968)) ([50628ff](https://github.com/streetsidesoftware/cspell-action/commit/50628ffd3b95593036815842851152f9c0b34aea))
* Workflow Bot -- Update ALL Dependencies (main) ([#1977](https://github.com/streetsidesoftware/cspell-action/issues/1977)) ([e762210](https://github.com/streetsidesoftware/cspell-action/commit/e762210f78fd7b3ffe9f75b06e9afa3b37b591d6))
* Workflow Bot -- Update ALL Dependencies (main) ([#1991](https://github.com/streetsidesoftware/cspell-action/issues/1991)) ([966292d](https://github.com/streetsidesoftware/cspell-action/commit/966292d8cf0e93c856183d3b8a29c60fcc876672))
* Workflow Bot -- Update ALL Dependencies (main) ([#2008](https://github.com/streetsidesoftware/cspell-action/issues/2008)) ([9e4fcdb](https://github.com/streetsidesoftware/cspell-action/commit/9e4fcdb45395b169248d4b68b20cf5057d3b58c3))

## [6.8.1](https://github.com/streetsidesoftware/cspell-action/compare/v6.8.0...v6.8.1) (2024-08-12)


### Updates and Bug Fixes

* Fail the action if there are errors ([#1902](https://github.com/streetsidesoftware/cspell-action/issues/1902)) ([d979ffd](https://github.com/streetsidesoftware/cspell-action/commit/d979ffd15daedb095eaeb6249b91f7f0c7ea554d))
* Update CSpell version (8.13.2) ([#1894](https://github.com/streetsidesoftware/cspell-action/issues/1894)) ([c368c41](https://github.com/streetsidesoftware/cspell-action/commit/c368c411784b37f639d007a8fe07743a72259e3a))
* Update CSpell version (8.13.3) ([#1903](https://github.com/streetsidesoftware/cspell-action/issues/1903)) ([f48c158](https://github.com/streetsidesoftware/cspell-action/commit/f48c1581b9c6ea17e955856140e03e83c20023ff))
* Update Dictionaries and Dependencies ([#1883](https://github.com/streetsidesoftware/cspell-action/issues/1883)) ([3dfff3f](https://github.com/streetsidesoftware/cspell-action/commit/3dfff3f708988a84f16802c20979fe0556342aeb))
* Update Dictionaries and Dependencies ([#1886](https://github.com/streetsidesoftware/cspell-action/issues/1886)) ([33f6e64](https://github.com/streetsidesoftware/cspell-action/commit/33f6e64c712b9e0ceb9eea3e44a49916e17d0d29))
* Update Dictionaries and Dependencies ([#1890](https://github.com/streetsidesoftware/cspell-action/issues/1890)) ([9e04952](https://github.com/streetsidesoftware/cspell-action/commit/9e04952e47d75fc31d1c8163b18f168d6e468f89))
* Update Dictionaries and Dependencies ([#1896](https://github.com/streetsidesoftware/cspell-action/issues/1896)) ([38b9280](https://github.com/streetsidesoftware/cspell-action/commit/38b92802283e601651713be8fb990a0fd4c0d307))
* Workflow Bot -- Update ALL Dependencies (main) ([#1901](https://github.com/streetsidesoftware/cspell-action/issues/1901)) ([741dbfa](https://github.com/streetsidesoftware/cspell-action/commit/741dbfa9389f4ab1402c7c15f475e5d43703a528))

## [6.8.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.7.1...v6.8.0) (2024-08-02)


### Features

* Update CSpell version (8.13.0) ([#1877](https://github.com/streetsidesoftware/cspell-action/issues/1877)) ([715bb5b](https://github.com/streetsidesoftware/cspell-action/commit/715bb5bc7469f23108868999516a473e3d142517))


### Updates and Bug Fixes

* Update CSpell version (8.13.1) ([#1881](https://github.com/streetsidesoftware/cspell-action/issues/1881)) ([fdd2fdb](https://github.com/streetsidesoftware/cspell-action/commit/fdd2fdbb5f44082df3c196c0c1f73d02e1d86640))
* Update Dictionaries and Dependencies ([#1868](https://github.com/streetsidesoftware/cspell-action/issues/1868)) ([7f7b117](https://github.com/streetsidesoftware/cspell-action/commit/7f7b11761d1e1fce5bade4c3040dddd88de734dd))
* Workflow Bot -- Update ALL Dependencies (main) ([#1864](https://github.com/streetsidesoftware/cspell-action/issues/1864)) ([4cb63fa](https://github.com/streetsidesoftware/cspell-action/commit/4cb63fa22c527d3b1f989d07d2325f2c6b4ef128))

## [6.7.1](https://github.com/streetsidesoftware/cspell-action/compare/v6.7.0...v6.7.1) (2024-07-23)


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#1865](https://github.com/streetsidesoftware/cspell-action/issues/1865)) ([9fb3c71](https://github.com/streetsidesoftware/cspell-action/commit/9fb3c716f1c8d4c725b0fa347ed6f3b05a3fcf95))

## [6.7.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.6.0...v6.7.0) (2024-07-23)


### Features

* Update CSpell version (8.11.0) ([#1857](https://github.com/streetsidesoftware/cspell-action/issues/1857)) ([ac7d231](https://github.com/streetsidesoftware/cspell-action/commit/ac7d2316774074546304dd93a14f0931c1d50e93))
* Update CSpell version (8.12.1) ([#1863](https://github.com/streetsidesoftware/cspell-action/issues/1863)) ([8b71108](https://github.com/streetsidesoftware/cspell-action/commit/8b711081f3648da18832a6222fb4d9987ab0b3a8))


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#1839](https://github.com/streetsidesoftware/cspell-action/issues/1839)) ([9edf12d](https://github.com/streetsidesoftware/cspell-action/commit/9edf12d48cdd683028078df0f34395ccba4b9ecb))
* Update Dictionaries and Dependencies ([#1850](https://github.com/streetsidesoftware/cspell-action/issues/1850)) ([3f679e4](https://github.com/streetsidesoftware/cspell-action/commit/3f679e4cda1f3db1cf01c1b6ca2bec9cf64e0569))
* Update Dictionaries and Dependencies ([#1858](https://github.com/streetsidesoftware/cspell-action/issues/1858)) ([16fe768](https://github.com/streetsidesoftware/cspell-action/commit/16fe7681c5a7ee8ec70c473d5c71b43821b6ba5a))

## [6.6.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.5.0...v6.6.0) (2024-07-06)


### Features

* Update CSpell version (8.10.0) ([#1827](https://github.com/streetsidesoftware/cspell-action/issues/1827)) ([415cd90](https://github.com/streetsidesoftware/cspell-action/commit/415cd90934bb849b6653c4cda9d5aebaf122ed45))


### Updates and Bug Fixes

* Update CSpell version (8.10.1) ([#1828](https://github.com/streetsidesoftware/cspell-action/issues/1828)) ([8b3009e](https://github.com/streetsidesoftware/cspell-action/commit/8b3009e713803c72c89fc17c83068ab1302ba1b9))
* Update CSpell version (8.10.4) ([#1833](https://github.com/streetsidesoftware/cspell-action/issues/1833)) ([71e3691](https://github.com/streetsidesoftware/cspell-action/commit/71e3691b0c4b67c51a29a5fc030673c8ecf2168c))
* Update Dictionaries and Dependencies ([#1816](https://github.com/streetsidesoftware/cspell-action/issues/1816)) ([4586408](https://github.com/streetsidesoftware/cspell-action/commit/45864084002e33d866e7c50e7821d662c3152dd8))

## [6.5.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.4.0...v6.5.0) (2024-07-01)


### Features

* Add ability to treat flagged words as errors ([#1814](https://github.com/streetsidesoftware/cspell-action/issues/1814)) ([66d5354](https://github.com/streetsidesoftware/cspell-action/commit/66d53546d02d0e28bfcb1c4f58a9c2062d6c0460))
* Support suggestions ([#1812](https://github.com/streetsidesoftware/cspell-action/issues/1812)) ([80487bb](https://github.com/streetsidesoftware/cspell-action/commit/80487bb5383232ef69de1b02f74b8f5792dbeccf))


### Updates and Bug Fixes

* Update CSpell version (8.9.1) ([#1800](https://github.com/streetsidesoftware/cspell-action/issues/1800)) ([4458fd0](https://github.com/streetsidesoftware/cspell-action/commit/4458fd0182d24dbcf33f16f3e4ca34656cf4a5e3))
* Update Dictionaries and Dependencies ([#1803](https://github.com/streetsidesoftware/cspell-action/issues/1803)) ([676dd88](https://github.com/streetsidesoftware/cspell-action/commit/676dd8858a78f7007e2a94b58ba8bff0f5f62d73))

## [6.4.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.3.0...v6.4.0) (2024-06-20)


### Features

* Update CSpell version (8.9.0) ([#1788](https://github.com/streetsidesoftware/cspell-action/issues/1788)) ([b02f14f](https://github.com/streetsidesoftware/cspell-action/commit/b02f14ff89e70bbbf7240a118b0d32d667831113))


### Updates and Bug Fixes

* Update CSpell version (8.8.2) ([#1738](https://github.com/streetsidesoftware/cspell-action/issues/1738)) ([0930989](https://github.com/streetsidesoftware/cspell-action/commit/093098944f252a7cd0138bf441a780e852b257c6))
* Update CSpell version (8.8.3) ([#1743](https://github.com/streetsidesoftware/cspell-action/issues/1743)) ([8ef7183](https://github.com/streetsidesoftware/cspell-action/commit/8ef718382f35a51d68daeebaf6f70abc451ab82a))
* Update CSpell version (8.8.4) ([#1766](https://github.com/streetsidesoftware/cspell-action/issues/1766)) ([70c6018](https://github.com/streetsidesoftware/cspell-action/commit/70c6018c65ca709f2aa822fb1531c55aca716617))
* Update Dictionaries and Dependencies ([#1726](https://github.com/streetsidesoftware/cspell-action/issues/1726)) ([625b456](https://github.com/streetsidesoftware/cspell-action/commit/625b45618098a0217270979d03dc9b2928a4e9c4))
* Update Dictionaries and Dependencies ([#1733](https://github.com/streetsidesoftware/cspell-action/issues/1733)) ([cbb4e6f](https://github.com/streetsidesoftware/cspell-action/commit/cbb4e6fcf3fde7f4dd953c674be228944ebd594e))
* Update Dictionaries and Dependencies ([#1749](https://github.com/streetsidesoftware/cspell-action/issues/1749)) ([c844349](https://github.com/streetsidesoftware/cspell-action/commit/c844349726f1197653d765a86054a3138b6725e7))
* Update Dictionaries and Dependencies ([#1751](https://github.com/streetsidesoftware/cspell-action/issues/1751)) ([e57ad9d](https://github.com/streetsidesoftware/cspell-action/commit/e57ad9d90cf86a5b7732727df057de2e6c2ff0ba))
* Update Dictionaries and Dependencies ([#1753](https://github.com/streetsidesoftware/cspell-action/issues/1753)) ([9f2aabc](https://github.com/streetsidesoftware/cspell-action/commit/9f2aabcaa8980bcf117ac2e53e6ba8d5dfa1603d))
* Update Dictionaries and Dependencies ([#1759](https://github.com/streetsidesoftware/cspell-action/issues/1759)) ([ad02eb6](https://github.com/streetsidesoftware/cspell-action/commit/ad02eb659cfd341f04003d2d58a79ee614b7ef55))
* Update Dictionaries and Dependencies ([#1771](https://github.com/streetsidesoftware/cspell-action/issues/1771)) ([c064532](https://github.com/streetsidesoftware/cspell-action/commit/c06453261a1f341dda6957cb64a1ab3eeb5265ec))
* Update Dictionaries and Dependencies ([#1777](https://github.com/streetsidesoftware/cspell-action/issues/1777)) ([3f372da](https://github.com/streetsidesoftware/cspell-action/commit/3f372da95d431bf2001aeafc0d7b7dea61d459d1))
* Update Dictionaries and Dependencies ([#1779](https://github.com/streetsidesoftware/cspell-action/issues/1779)) ([3dc13e9](https://github.com/streetsidesoftware/cspell-action/commit/3dc13e968aeb180abd9cc7d2b796a0353c0418c6))
* Update Dictionaries and Dependencies ([#1787](https://github.com/streetsidesoftware/cspell-action/issues/1787)) ([83fedde](https://github.com/streetsidesoftware/cspell-action/commit/83fedde681bb0a8d9e88ea37c6f3c33987cb27ee))
* Workflow Bot -- Update ALL Dependencies (main) ([#1736](https://github.com/streetsidesoftware/cspell-action/issues/1736)) ([4a016c5](https://github.com/streetsidesoftware/cspell-action/commit/4a016c5b82afc177b2b9240c4c6741931c6980f6))
* Workflow Bot -- Update ALL Dependencies (main) ([#1750](https://github.com/streetsidesoftware/cspell-action/issues/1750)) ([9c033d2](https://github.com/streetsidesoftware/cspell-action/commit/9c033d24fdd9bb9c01c2bb59c2ccd47b634581d2))
* Workflow Bot -- Update ALL Dependencies (main) ([#1767](https://github.com/streetsidesoftware/cspell-action/issues/1767)) ([22d0426](https://github.com/streetsidesoftware/cspell-action/commit/22d04267d0df2379c9513df6fc4c6cb5aae859a8))

## [6.3.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.2.0...v6.3.0) (2024-05-10)


### Features

* Update CSpell version (8.8.0) ([#1704](https://github.com/streetsidesoftware/cspell-action/issues/1704)) ([d598785](https://github.com/streetsidesoftware/cspell-action/commit/d598785edd589843609e763aedc9d2d4674c3466))


### Updates and Bug Fixes

* Update CSpell version (8.8.1) ([#1715](https://github.com/streetsidesoftware/cspell-action/issues/1715)) ([efd1f06](https://github.com/streetsidesoftware/cspell-action/commit/efd1f061b5b1392753804e45c23c67aace333d11))
* Update Dictionaries and Dependencies ([#1675](https://github.com/streetsidesoftware/cspell-action/issues/1675)) ([2e40991](https://github.com/streetsidesoftware/cspell-action/commit/2e409914978e53b3f38bee97ddca0d703d4ae099))
* Update Dictionaries and Dependencies ([#1680](https://github.com/streetsidesoftware/cspell-action/issues/1680)) ([687fe47](https://github.com/streetsidesoftware/cspell-action/commit/687fe47bd88e5f5f19fea596361febca44a91f11))
* Update Dictionaries and Dependencies ([#1681](https://github.com/streetsidesoftware/cspell-action/issues/1681)) ([348d29e](https://github.com/streetsidesoftware/cspell-action/commit/348d29eb0460f57b6cd987e2ddf9572de8b03ba2))
* Update Dictionaries and Dependencies ([#1694](https://github.com/streetsidesoftware/cspell-action/issues/1694)) ([348299a](https://github.com/streetsidesoftware/cspell-action/commit/348299abc475d82d55964b75786a9fedbaab7598))
* Workflow Bot -- Update ALL Dependencies (main) ([#1682](https://github.com/streetsidesoftware/cspell-action/issues/1682)) ([00c3a7c](https://github.com/streetsidesoftware/cspell-action/commit/00c3a7c051fb98f86909d251393eea35c966876b))

## [6.2.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.1.0...v6.2.0) (2024-04-11)


### Features

* Update CSpell version (8.7.0) ([#1670](https://github.com/streetsidesoftware/cspell-action/issues/1670)) ([10f5944](https://github.com/streetsidesoftware/cspell-action/commit/10f59442a0216115037e026f2cfeb416482ce4e8))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies (main) ([#1649](https://github.com/streetsidesoftware/cspell-action/issues/1649)) ([b36e1ce](https://github.com/streetsidesoftware/cspell-action/commit/b36e1cee35c5cc3c30dcf39d0a6845a6ce0d5b1a))

## [6.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v6.0.0...v6.1.0) (2024-03-26)


### Features

* Update CSpell version (8.6.0) ([#1621](https://github.com/streetsidesoftware/cspell-action/issues/1621)) ([8692805](https://github.com/streetsidesoftware/cspell-action/commit/8692805c7f5fb63bb11848be4ea03f372058e268))


### Updates and Bug Fixes

* Update CSpell version (8.6.1) ([#1643](https://github.com/streetsidesoftware/cspell-action/issues/1643)) ([371d543](https://github.com/streetsidesoftware/cspell-action/commit/371d543d76b7460fd5acf1209788f2714132ff78))
* Workflow Bot -- Update ALL Dependencies (main) ([#1612](https://github.com/streetsidesoftware/cspell-action/issues/1612)) ([fd638a2](https://github.com/streetsidesoftware/cspell-action/commit/fd638a231726ffb99c64658268f1f0031184cac9))
* Workflow Bot -- Update ALL Dependencies (main) ([#1622](https://github.com/streetsidesoftware/cspell-action/issues/1622)) ([f83222a](https://github.com/streetsidesoftware/cspell-action/commit/f83222a4352d84572dc6d55cba4a712f1de8d2d7))

## [6.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v5.4.0...v6.0.0) (2024-03-03)


### ⚠ BREAKING CHANGES

* Use locally installed `git` to determine file changes. ([#1596](https://github.com/streetsidesoftware/cspell-action/issues/1596))

### Features

* Support `config.files` filtering. ([#1605](https://github.com/streetsidesoftware/cspell-action/issues/1605)) ([3589070](https://github.com/streetsidesoftware/cspell-action/commit/3589070a40c6f8f991fea4bf6928668260813fb6))
* Update CSpell version (8.5.0) ([#1610](https://github.com/streetsidesoftware/cspell-action/issues/1610)) ([377b602](https://github.com/streetsidesoftware/cspell-action/commit/377b6020d08cc5aa908a65fdaa96d0ceaa29c168))
* Use locally installed `git` to determine file changes. ([#1596](https://github.com/streetsidesoftware/cspell-action/issues/1596)) ([5d97173](https://github.com/streetsidesoftware/cspell-action/commit/5d9717389b2b4df98a9c824c5f74f6971eeb431f))


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#1599](https://github.com/streetsidesoftware/cspell-action/issues/1599)) ([f10d619](https://github.com/streetsidesoftware/cspell-action/commit/f10d61907fe69979fa07317e7338edc355890abd))
* Update Octokit/core to v6 ([#1595](https://github.com/streetsidesoftware/cspell-action/issues/1595)) ([0ab9d54](https://github.com/streetsidesoftware/cspell-action/commit/0ab9d5479b053735a59405cf2f9f938c09e8405f))
* Workflow Bot -- Update ALL Dependencies (main) ([#1582](https://github.com/streetsidesoftware/cspell-action/issues/1582)) ([234423e](https://github.com/streetsidesoftware/cspell-action/commit/234423edd54c01aff0bd979c9bcc7cc30d267268))
* Workflow Bot -- Update ALL Dependencies (main) ([#1597](https://github.com/streetsidesoftware/cspell-action/issues/1597)) ([7962af3](https://github.com/streetsidesoftware/cspell-action/commit/7962af3264eb1721b0b5111febb30a599c3eac03))
* Workflow Bot -- Update ALL Dependencies (main) ([#1604](https://github.com/streetsidesoftware/cspell-action/issues/1604)) ([56026f8](https://github.com/streetsidesoftware/cspell-action/commit/56026f8f79b6711e0652d89107733f43e4e7a405))

## [5.4.0](https://github.com/streetsidesoftware/cspell-action/compare/v5.3.0...v5.4.0) (2024-02-21)


### Features

* Update CSpell version (8.4.0) ([#1573](https://github.com/streetsidesoftware/cspell-action/issues/1573)) ([eadadef](https://github.com/streetsidesoftware/cspell-action/commit/eadadef4da7f55b1f9b0fc1246f875b6ffa488b0))


### Updates and Bug Fixes

* Update CSpell version (8.4.1) ([#1574](https://github.com/streetsidesoftware/cspell-action/issues/1574)) ([4d09489](https://github.com/streetsidesoftware/cspell-action/commit/4d09489867661b703da44e7098760e61c41bb473))
* Update Dictionaries and Dependencies ([#1525](https://github.com/streetsidesoftware/cspell-action/issues/1525)) ([97f9d38](https://github.com/streetsidesoftware/cspell-action/commit/97f9d386e90d3a5795c0475d975af4348efa8812))
* Update Dictionaries and Dependencies ([#1543](https://github.com/streetsidesoftware/cspell-action/issues/1543)) ([a980a6f](https://github.com/streetsidesoftware/cspell-action/commit/a980a6fd9ac98116c25897b3e4b6a7edd102dccd))
* Update Dictionaries and Dependencies ([#1545](https://github.com/streetsidesoftware/cspell-action/issues/1545)) ([82a6799](https://github.com/streetsidesoftware/cspell-action/commit/82a67998072020a17592673fae215ba3459605c1))
* Update Dictionaries and Dependencies ([#1557](https://github.com/streetsidesoftware/cspell-action/issues/1557)) ([345a536](https://github.com/streetsidesoftware/cspell-action/commit/345a536fc7098c82ab78bad710571a7022b63321))
* Update Dictionaries and Dependencies ([#1561](https://github.com/streetsidesoftware/cspell-action/issues/1561)) ([f67b75c](https://github.com/streetsidesoftware/cspell-action/commit/f67b75c4143405fc284bdbd75c8c7a79160abd67))
* Update Dictionaries and Dependencies ([#1567](https://github.com/streetsidesoftware/cspell-action/issues/1567)) ([9653b3a](https://github.com/streetsidesoftware/cspell-action/commit/9653b3ae80fe711be2884be5fc1bf625695f6d64))
* Workflow Bot -- Update ALL Dependencies (main) ([#1539](https://github.com/streetsidesoftware/cspell-action/issues/1539)) ([38e968b](https://github.com/streetsidesoftware/cspell-action/commit/38e968bd05fa7dea8ebaa4063728facd58b8638c))
* Workflow Bot -- Update ALL Dependencies (main) ([#1549](https://github.com/streetsidesoftware/cspell-action/issues/1549)) ([356704b](https://github.com/streetsidesoftware/cspell-action/commit/356704bdde6369ce4e7e13fcf1e38f9efec1d8d0))
* Workflow Bot -- Update ALL Dependencies (main) ([#1552](https://github.com/streetsidesoftware/cspell-action/issues/1552)) ([41faf80](https://github.com/streetsidesoftware/cspell-action/commit/41faf8075da58513ab997a779074758599693452))
* Workflow Bot -- Update ALL Dependencies (main) ([#1562](https://github.com/streetsidesoftware/cspell-action/issues/1562)) ([3ab9391](https://github.com/streetsidesoftware/cspell-action/commit/3ab9391f2b428b4385576a930f5b9a617b52d028))
* Workflow Bot -- Update ALL Dependencies (main) ([#1576](https://github.com/streetsidesoftware/cspell-action/issues/1576)) ([435cf43](https://github.com/streetsidesoftware/cspell-action/commit/435cf4364d988b8efaa63076b5d6e5b8152e4254))
* Workflow Bot -- Update ALL Dependencies (main) ([#1579](https://github.com/streetsidesoftware/cspell-action/issues/1579)) ([646fc21](https://github.com/streetsidesoftware/cspell-action/commit/646fc21ca1558b8d993d6c2b0f17dd0cf9c5b57e))

## [5.3.0](https://github.com/streetsidesoftware/cspell-action/compare/v5.2.0...v5.3.0) (2024-01-03)


### Features

* Update CSpell version (8.3.2) ([#1516](https://github.com/streetsidesoftware/cspell-action/issues/1516)) ([74904fb](https://github.com/streetsidesoftware/cspell-action/commit/74904fb5e44901502e10de92a183128b06ae5345))


### Updates and Bug Fixes

* Update CSpell version (8.2.4) ([#1510](https://github.com/streetsidesoftware/cspell-action/issues/1510)) ([36d1d84](https://github.com/streetsidesoftware/cspell-action/commit/36d1d84f46e39423cf07e76cff4fb18ffef94c78))
* Update Dictionaries and Dependencies ([#1521](https://github.com/streetsidesoftware/cspell-action/issues/1521)) ([1c3d326](https://github.com/streetsidesoftware/cspell-action/commit/1c3d3269f979e96e5a7b631a50f5200fb3afa0cb))
* Workflow Bot -- Update ALL Dependencies (main) ([#1506](https://github.com/streetsidesoftware/cspell-action/issues/1506)) ([6009df3](https://github.com/streetsidesoftware/cspell-action/commit/6009df3a61ec7b7b989e7ae41895bf1851b78591))

## [5.2.0](https://github.com/streetsidesoftware/cspell-action/compare/v5.1.0...v5.2.0) (2023-12-22)


### Features

* Update CSpell version (8.2.1) ([#1505](https://github.com/streetsidesoftware/cspell-action/issues/1505)) ([3d1b111](https://github.com/streetsidesoftware/cspell-action/commit/3d1b1110c5f8daead054034a0a41fc4ee2abe4a0))


### Updates and Bug Fixes

* Update CSpell version (8.2.3) ([#1507](https://github.com/streetsidesoftware/cspell-action/issues/1507)) ([9110761](https://github.com/streetsidesoftware/cspell-action/commit/9110761a91500ef025a8f3ba89c3e1d06464f6c1))
* Update Dictionaries and Dependencies ([#1487](https://github.com/streetsidesoftware/cspell-action/issues/1487)) ([d32dba7](https://github.com/streetsidesoftware/cspell-action/commit/d32dba7d4f3e297b419a483e3e5a291ca0a3fd01))
* Update Dictionaries and Dependencies ([#1492](https://github.com/streetsidesoftware/cspell-action/issues/1492)) ([25c77bb](https://github.com/streetsidesoftware/cspell-action/commit/25c77bba055bdf81221bed8267778560eb63ab63))
* Update Dictionaries and Dependencies ([#1495](https://github.com/streetsidesoftware/cspell-action/issues/1495)) ([d74975f](https://github.com/streetsidesoftware/cspell-action/commit/d74975fb70fef6c0995a777a9f8984ed2a082ce6))

## [5.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v5.0.1...v5.1.0) (2023-12-07)


### Features

* Update CSpell version (8.1.0) ([#1468](https://github.com/streetsidesoftware/cspell-action/issues/1468)) ([6365681](https://github.com/streetsidesoftware/cspell-action/commit/636568170bf1df026ddab768f0f9e45894424790))


### Updates and Bug Fixes

* Update CSpell version (8.1.1) ([#1470](https://github.com/streetsidesoftware/cspell-action/issues/1470)) ([b50ae27](https://github.com/streetsidesoftware/cspell-action/commit/b50ae27755bb0d9fca70feb88f08b70e7ee98d20))
* Update CSpell version (8.1.2) ([#1477](https://github.com/streetsidesoftware/cspell-action/issues/1477)) ([491b1fa](https://github.com/streetsidesoftware/cspell-action/commit/491b1facf8cf803c3c44161066502ca2b4f26330))
* Update CSpell version (8.1.3) ([#1481](https://github.com/streetsidesoftware/cspell-action/issues/1481)) ([1f626c8](https://github.com/streetsidesoftware/cspell-action/commit/1f626c884b5380d8f340f5313251a97874990843))
* Update Dictionaries and Dependencies ([#1480](https://github.com/streetsidesoftware/cspell-action/issues/1480)) ([c9cdf0b](https://github.com/streetsidesoftware/cspell-action/commit/c9cdf0b065406a15306d8e65810c9a268cdf9693))
* Workflow Bot -- Update ALL Dependencies (main) ([#1467](https://github.com/streetsidesoftware/cspell-action/issues/1467)) ([ad85468](https://github.com/streetsidesoftware/cspell-action/commit/ad85468ea9d4f1d8cd9b1d92e2bd35b0ea957bd2))

## [5.0.1](https://github.com/streetsidesoftware/cspell-action/compare/v5.0.0...v5.0.1) (2023-12-01)


### Documentation

* Update README.md ([9e513e4](https://github.com/streetsidesoftware/cspell-action/commit/9e513e47530a64f5e5cd68b9548203850e1122f2))


### Updates and Bug Fixes

* Update Dictionaries and Dependencies ([#1449](https://github.com/streetsidesoftware/cspell-action/issues/1449)) ([4f0ad51](https://github.com/streetsidesoftware/cspell-action/commit/4f0ad5156e5d4e01e63944839a5a8f4901e2ad61))
* Workflow Bot -- Update ALL Dependencies (main) ([#1447](https://github.com/streetsidesoftware/cspell-action/issues/1447)) ([b38483c](https://github.com/streetsidesoftware/cspell-action/commit/b38483c1b1ded3aa24b2d96aaffe4122f39c1657))
* Workflow Bot -- Update ALL Dependencies (main) ([#1456](https://github.com/streetsidesoftware/cspell-action/issues/1456)) ([cf545db](https://github.com/streetsidesoftware/cspell-action/commit/cf545db95cf69f0e30438eea36a811a949071530))

## [5.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v4.0.1...v5.0.0) (2023-11-14)


### ⚠ BREAKING CHANGES

* Update to CSpell version (8.0.0)

### Features

* Update to CSpell version (8.0.0) ([22ab0ea](https://github.com/streetsidesoftware/cspell-action/commit/22ab0eabb86357581615888dcb654ff6267cb6e1))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies ([bb7b0e7](https://github.com/streetsidesoftware/cspell-action/commit/bb7b0e78e4d55f1b8d48f19d9d4586518628aadd))
* Workflow Bot -- Update ALL Dependencies ([8cd560b](https://github.com/streetsidesoftware/cspell-action/commit/8cd560bd422c8522fdc2a0281a101a56b5046516))

## [4.0.1](https://github.com/streetsidesoftware/cspell-action/compare/v4.0.0...v4.0.1) (2023-11-07)


### Documentation

* Update README with correct version number ([#1413](https://github.com/streetsidesoftware/cspell-action/issues/1413)) ([bebf297](https://github.com/streetsidesoftware/cspell-action/commit/bebf297efeebdce6d35d4d75689e3de7a17ce89b))


### Updates and Bug Fixes

* Update CSpell to (7.3.8) (main) ([#1416](https://github.com/streetsidesoftware/cspell-action/issues/1416)) ([e18f86f](https://github.com/streetsidesoftware/cspell-action/commit/e18f86f3a627e3d38db4b9eb4e7dd23ce9d4e490))
* Update CSpell version (7.3.9) ([#1432](https://github.com/streetsidesoftware/cspell-action/issues/1432)) ([0dcf179](https://github.com/streetsidesoftware/cspell-action/commit/0dcf1798042a34143f3aa026af01b8acf884d171))
* Update Dictionaries and Dependencies ([#1418](https://github.com/streetsidesoftware/cspell-action/issues/1418)) ([cd23ee9](https://github.com/streetsidesoftware/cspell-action/commit/cd23ee90847fac9c9d2c57fef6c8efd335cb5734))
* Update Dictionaries and Dependencies ([#1425](https://github.com/streetsidesoftware/cspell-action/issues/1425)) ([2050223](https://github.com/streetsidesoftware/cspell-action/commit/2050223243b4be73564ecc8d7fa0d34f9203a707))
* Workflow Bot -- Update ALL Dependencies (main) ([#1419](https://github.com/streetsidesoftware/cspell-action/issues/1419)) ([4dc9d4b](https://github.com/streetsidesoftware/cspell-action/commit/4dc9d4bdf3974ed26d6f2e973c1e168edff47d80))
* Workflow Bot -- Update ALL Dependencies (main) ([#1422](https://github.com/streetsidesoftware/cspell-action/issues/1422)) ([f49c955](https://github.com/streetsidesoftware/cspell-action/commit/f49c955d58e3e8ad98d148fe44091de8211eaf30))
* Workflow Bot -- Update ALL Dependencies (main) ([#1428](https://github.com/streetsidesoftware/cspell-action/issues/1428)) ([aa54903](https://github.com/streetsidesoftware/cspell-action/commit/aa549031a58f9540d55b5bbea49da9a8ea899814))

## [4.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v3.1.0...v4.0.0) (2023-10-19)


### ⚠ BREAKING CHANGES

* Require Node20 ([#1400](https://github.com/streetsidesoftware/cspell-action/issues/1400))

### Features

* Require Node20 ([#1400](https://github.com/streetsidesoftware/cspell-action/issues/1400)) ([78e59d1](https://github.com/streetsidesoftware/cspell-action/commit/78e59d184109fd5ab62f46ae403a5ec7aa6781a9))
* Upgrade octokit/core and actions ([#1404](https://github.com/streetsidesoftware/cspell-action/issues/1404)) ([6bff88c](https://github.com/streetsidesoftware/cspell-action/commit/6bff88c616dd5a49f1c2dc0408a8188a82fff293))


### Updates and Bug Fixes

* Update ALL Dictionaries ([#1379](https://github.com/streetsidesoftware/cspell-action/issues/1379)) ([f752e88](https://github.com/streetsidesoftware/cspell-action/commit/f752e88a76a3f67d50c1813112483a2ab58acf0d))
* Update CSpell to (7.3.3) (main) ([#1367](https://github.com/streetsidesoftware/cspell-action/issues/1367)) ([63ab694](https://github.com/streetsidesoftware/cspell-action/commit/63ab694b3b6fa34f8056274f4f2567b45251df1a))
* Update CSpell to (7.3.5) (main) ([#1369](https://github.com/streetsidesoftware/cspell-action/issues/1369)) ([13cc2eb](https://github.com/streetsidesoftware/cspell-action/commit/13cc2ebef378e33b3d103e9f91a26ed33c9a7e76))
* Update CSpell to (7.3.6) (main) ([#1377](https://github.com/streetsidesoftware/cspell-action/issues/1377)) ([85b43c4](https://github.com/streetsidesoftware/cspell-action/commit/85b43c4ac1052e311af32e69baf08880e1c83cf0))
* Update CSpell to (7.3.7) (main) ([#1388](https://github.com/streetsidesoftware/cspell-action/issues/1388)) ([3db77ad](https://github.com/streetsidesoftware/cspell-action/commit/3db77ad5a3c987b1f5da6727ea775f5f7e1129d6))
* Update CSpell to (7.3.8) (main) ([#1397](https://github.com/streetsidesoftware/cspell-action/issues/1397)) ([17d0f33](https://github.com/streetsidesoftware/cspell-action/commit/17d0f334a4773283a0963fabb378015171546c0c))
* Update CSpell to (7.3.8) (main) ([#1410](https://github.com/streetsidesoftware/cspell-action/issues/1410)) ([b03cfeb](https://github.com/streetsidesoftware/cspell-action/commit/b03cfeb13164836979d29d2c6bd908e5f000f7ab))
* Workflow Bot -- Update ALL Dependencies (main) ([#1360](https://github.com/streetsidesoftware/cspell-action/issues/1360)) ([c1cc4c6](https://github.com/streetsidesoftware/cspell-action/commit/c1cc4c67fd0c4719fc9dbec8e55fa67403b1e4fe))
* Workflow Bot -- Update ALL Dependencies (main) ([#1370](https://github.com/streetsidesoftware/cspell-action/issues/1370)) ([a3eaabc](https://github.com/streetsidesoftware/cspell-action/commit/a3eaabc84912619e6fcbfc5d9e52b8eba7a75864))
* Workflow Bot -- Update ALL Dependencies (main) ([#1378](https://github.com/streetsidesoftware/cspell-action/issues/1378)) ([ba58048](https://github.com/streetsidesoftware/cspell-action/commit/ba5804894053f88fa7c5269d1cb56bffd1188dc9))
* Workflow Bot -- Update ALL Dependencies (main) ([#1383](https://github.com/streetsidesoftware/cspell-action/issues/1383)) ([d5ae157](https://github.com/streetsidesoftware/cspell-action/commit/d5ae157a38d06c5d97f8cbabd14c35f60e6ac37d))
* Workflow Bot -- Update ALL Dependencies (main) ([#1389](https://github.com/streetsidesoftware/cspell-action/issues/1389)) ([913845e](https://github.com/streetsidesoftware/cspell-action/commit/913845e622c15b0fd556d39b0ad5eb8c5a3acdf1))
* Workflow Bot -- Update ALL Dependencies (main) ([#1392](https://github.com/streetsidesoftware/cspell-action/issues/1392)) ([fa4ab36](https://github.com/streetsidesoftware/cspell-action/commit/fa4ab3683f9d20c7a38137a6cffef2f0d8b3c7cf))
* Workflow Bot -- Update ALL Dependencies (main) ([#1412](https://github.com/streetsidesoftware/cspell-action/issues/1412)) ([359c9ce](https://github.com/streetsidesoftware/cspell-action/commit/359c9ce2cc29aedee9cc18e5ec4738be3c9a915d))

## [3.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v3.0.0...v3.1.0) (2023-09-01)


### Features

* Update CSpell to (7.3.2) (main) ([#1354](https://github.com/streetsidesoftware/cspell-action/issues/1354)) ([d8e0cb5](https://github.com/streetsidesoftware/cspell-action/commit/d8e0cb59aacf816a93b4604cb06abba0a4a99558))


### Updates and Bug Fixes

* Update Dictionary `companies` ([0e512f1](https://github.com/streetsidesoftware/cspell-action/commit/0e512f1884e81da24b7a678a497af1cf83c37451))

## [3.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.26.3...v3.0.0) (2023-08-21)


### ⚠ BREAKING CHANGES

* Update CSpell to (7.0.0) (main) ([#1333](https://github.com/streetsidesoftware/cspell-action/issues/1333))

### Features

* Update CSpell to (7.0.0) (main) ([#1333](https://github.com/streetsidesoftware/cspell-action/issues/1333)) ([0ece0f5](https://github.com/streetsidesoftware/cspell-action/commit/0ece0f5ab5ed7c96f57fbac9b0a604bfa6622189))


### Updates and Bug Fixes

* Update CSpell to (6.31.3) (main) ([#1331](https://github.com/streetsidesoftware/cspell-action/issues/1331)) ([f21ebc4](https://github.com/streetsidesoftware/cspell-action/commit/f21ebc42fa6a2095c4bcb41a9fb8a5fb45f387bd))
* Update CSpell to (7.0.1) (main) ([#1341](https://github.com/streetsidesoftware/cspell-action/issues/1341)) ([e2d54f5](https://github.com/streetsidesoftware/cspell-action/commit/e2d54f50f162218a126af5a0c61b3738cc10dd46))
* Update CSpell to (7.0.1) (main) ([#1344](https://github.com/streetsidesoftware/cspell-action/issues/1344)) ([5426c55](https://github.com/streetsidesoftware/cspell-action/commit/5426c55de434c0cb3dcf253cff34a4dc97ec8908))
* Workflow Bot -- Update ALL Dependencies (main) ([#1330](https://github.com/streetsidesoftware/cspell-action/issues/1330)) ([ef5923e](https://github.com/streetsidesoftware/cspell-action/commit/ef5923ed868c54327b52d69f515662a48c270260))
* Workflow Bot -- Update ALL Dependencies (main) ([#1337](https://github.com/streetsidesoftware/cspell-action/issues/1337)) ([72c2023](https://github.com/streetsidesoftware/cspell-action/commit/72c2023c2c8ca365062b660acb3fd22afd7a7bf5))
* Workflow Bot -- Update ALL Dependencies (main) ([#1345](https://github.com/streetsidesoftware/cspell-action/issues/1345)) ([16628ca](https://github.com/streetsidesoftware/cspell-action/commit/16628ca8fc88b764184d928dee7930e0b97fec4e))
* Workflow Bot -- Update ALL Dependencies (main) ([#1346](https://github.com/streetsidesoftware/cspell-action/issues/1346)) ([dcc4061](https://github.com/streetsidesoftware/cspell-action/commit/dcc4061e7a69ab082955d7e6ccd8adbf8f3d410f))


### Miscellaneous

* Improve package update ([9fc2378](https://github.com/streetsidesoftware/cspell-action/commit/9fc2378a2457e894d1df78955e855dde932aee1d))
* try to format release-please change log ([2b9e3f6](https://github.com/streetsidesoftware/cspell-action/commit/2b9e3f6ccfba9a5ac47080cfb462037677cfe4f9))
* Update dictionaries with CSpell ([e3041d5](https://github.com/streetsidesoftware/cspell-action/commit/e3041d54ef7797e4ced40a9bb1df826e9a7fbd11))
* use `esbuild` to reduce the size of the action ([#1334](https://github.com/streetsidesoftware/cspell-action/issues/1334)) ([dd47421](https://github.com/streetsidesoftware/cspell-action/commit/dd47421bf531b11c8470fd6f1940cf25b06716ac))
* Use vitest instead of jest ([#1335](https://github.com/streetsidesoftware/cspell-action/issues/1335)) ([8e9c948](https://github.com/streetsidesoftware/cspell-action/commit/8e9c948504bb13442171af38ce8c3cc7fbf083ce))


### Tests

* add code coverage report ([#1336](https://github.com/streetsidesoftware/cspell-action/issues/1336)) ([2761a13](https://github.com/streetsidesoftware/cspell-action/commit/2761a139fd1b18d650d78e5888f7b852bfaab240))

## [2.26.3](https://github.com/streetsidesoftware/cspell-action/compare/v2.26.2...v2.26.3) (2023-07-20)


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1283](https://github.com/streetsidesoftware/cspell-action/issues/1283)) ([bb139f5](https://github.com/streetsidesoftware/cspell-action/commit/bb139f5a688677bd831b21123bbd0774c7d43131))
* Workflow Bot -- Update ALL Dependencies (main) ([#1285](https://github.com/streetsidesoftware/cspell-action/issues/1285)) ([34fcfff](https://github.com/streetsidesoftware/cspell-action/commit/34fcfffa330a256ad774520d33bbc5f49469cde2))


### Miscellaneous

* **deps-dev:** bump @tsconfig/node12 from 1.0.11 to 12.1.0 ([#1315](https://github.com/streetsidesoftware/cspell-action/issues/1315)) ([e93ca2d](https://github.com/streetsidesoftware/cspell-action/commit/e93ca2d678a8f2cf693f2ba9356def835da37807))
* **deps-dev:** bump prettier from 2.8.8 to 3.0.0 ([#1325](https://github.com/streetsidesoftware/cspell-action/issues/1325)) ([20fab3c](https://github.com/streetsidesoftware/cspell-action/commit/20fab3c92fe1cdd43a764471721fd15015990581))
* for now limit dependency upgrade to patch ([1f41185](https://github.com/streetsidesoftware/cspell-action/commit/1f4118550406c0d3f12362ca38de07ff6d58ea84))
* lock `@octokit/plugin-rest-endpoint-methods@7.1.3` ([#1293](https://github.com/streetsidesoftware/cspell-action/issues/1293)) ([be4395b](https://github.com/streetsidesoftware/cspell-action/commit/be4395b173378ab8d402a813f1fb9b37e944496f))


### Updates and Bug Fixes

* Update CSpell to (6.31.2) (main) ([#1326](https://github.com/streetsidesoftware/cspell-action/issues/1326)) ([fe77614](https://github.com/streetsidesoftware/cspell-action/commit/fe776142b6a5f234e289457f7b4a1a0029a33ac2))
* Workflow Bot -- Update ALL Dependencies (main) ([#1271](https://github.com/streetsidesoftware/cspell-action/issues/1271)) ([c78aaeb](https://github.com/streetsidesoftware/cspell-action/commit/c78aaebfe98a457f9a3c02fc0f7c54209b04d389))
* Workflow Bot -- Update ALL Dependencies (main) ([#1277](https://github.com/streetsidesoftware/cspell-action/issues/1277)) ([54d2985](https://github.com/streetsidesoftware/cspell-action/commit/54d29858c1fae859e78a2cf9fc7691ad21df8711))
* Workflow Bot -- Update ALL Dependencies (main) ([#1286](https://github.com/streetsidesoftware/cspell-action/issues/1286)) ([da988f4](https://github.com/streetsidesoftware/cspell-action/commit/da988f4ea7cf88ea23ce493d98e2a265081c53db))
* Workflow Bot -- Update ALL Dependencies (main) ([#1297](https://github.com/streetsidesoftware/cspell-action/issues/1297)) ([9d11cc2](https://github.com/streetsidesoftware/cspell-action/commit/9d11cc24725a208bb2277575ee73ad657d2cadbb))
* Workflow Bot -- Update ALL Dependencies (main) ([#1298](https://github.com/streetsidesoftware/cspell-action/issues/1298)) ([4be82fe](https://github.com/streetsidesoftware/cspell-action/commit/4be82fe4bea8cb50ac6f026713f319add566ae66))
* Workflow Bot -- Update ALL Dependencies (main) ([#1313](https://github.com/streetsidesoftware/cspell-action/issues/1313)) ([95b2422](https://github.com/streetsidesoftware/cspell-action/commit/95b2422708047f68b324356d691766d81f64b986))
* Workflow Bot -- Update ALL Dependencies (main) ([#1327](https://github.com/streetsidesoftware/cspell-action/issues/1327)) ([de77ed0](https://github.com/streetsidesoftware/cspell-action/commit/de77ed082e6b17b9d0cd3d106f7bf451c7d3bdcc))

## [2.26.2](https://github.com/streetsidesoftware/cspell-action/compare/v2.26.1...v2.26.2) (2023-05-17)


### Miscellaneous

* **deps:** bump peter-evans/create-pull-request from 4 to 5 ([#1245](https://github.com/streetsidesoftware/cspell-action/issues/1245)) ([aa59219](https://github.com/streetsidesoftware/cspell-action/commit/aa5921965a43044b961a8af329c2eaa6c8e41f11))
* Update Dependencies ([#1269](https://github.com/streetsidesoftware/cspell-action/issues/1269)) ([fe1f344](https://github.com/streetsidesoftware/cspell-action/commit/fe1f34499e8982b08d8ecadab4384d36432ad062))
* Update packages ([#1262](https://github.com/streetsidesoftware/cspell-action/issues/1262)) ([455248f](https://github.com/streetsidesoftware/cspell-action/commit/455248f3adf3190283170d1b6c16c3fb56a99514))


### Updates and Bug Fixes

* Update dictionaries ([#1270](https://github.com/streetsidesoftware/cspell-action/issues/1270)) ([3c18700](https://github.com/streetsidesoftware/cspell-action/commit/3c18700f8f8d0ac398f191d62ccef493822222bd))
* Workflow Bot -- Update ALL Dependencies (main) ([#1264](https://github.com/streetsidesoftware/cspell-action/issues/1264)) ([f298d72](https://github.com/streetsidesoftware/cspell-action/commit/f298d72df67f3bcdc7c87be3993518ce0b925d62))
* Workflow Bot -- Update ALL Dependencies (main) ([#1265](https://github.com/streetsidesoftware/cspell-action/issues/1265)) ([d688fe8](https://github.com/streetsidesoftware/cspell-action/commit/d688fe8a6ef8adcab5170ed1c10f3acdf1b169b6))

## [2.26.1](https://github.com/streetsidesoftware/cspell-action/compare/v2.26.0...v2.26.1) (2023-04-05)


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies (main) ([#1236](https://github.com/streetsidesoftware/cspell-action/issues/1236)) ([6036a8d](https://github.com/streetsidesoftware/cspell-action/commit/6036a8dd1c4e4f08423add7310d186de2faba5dc))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1232](https://github.com/streetsidesoftware/cspell-action/issues/1232)) ([89a3d2a](https://github.com/streetsidesoftware/cspell-action/commit/89a3d2a1044cf36e0fe5fa11b54fd2232015b081))
* Workflow Bot -- Update ALL Dependencies (main) ([#1239](https://github.com/streetsidesoftware/cspell-action/issues/1239)) ([ad87685](https://github.com/streetsidesoftware/cspell-action/commit/ad8768577ea6bde6963b1e807b1c3ed4f4ccf69d))

## [2.26.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.25.0...v2.26.0) (2023-03-26)


### Features

* Update CSpell to (6.31.1) (main) ([#1228](https://github.com/streetsidesoftware/cspell-action/issues/1228)) ([4096624](https://github.com/streetsidesoftware/cspell-action/commit/40966245a0bdb4fe0c76603532536980b7f89d8a))


### Miscellaneous

* **deps-dev:** bump typescript from 4.9.5 to 5.0.2 ([#1221](https://github.com/streetsidesoftware/cspell-action/issues/1221)) ([3bb32cd](https://github.com/streetsidesoftware/cspell-action/commit/3bb32cd283c15ae5a19697ccd14dcd90f85e4a40))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1224](https://github.com/streetsidesoftware/cspell-action/issues/1224)) ([e5e0afd](https://github.com/streetsidesoftware/cspell-action/commit/e5e0afd034f8e93b6217101a5c11da3ac263b158))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies (main) ([#1218](https://github.com/streetsidesoftware/cspell-action/issues/1218)) ([6a0d021](https://github.com/streetsidesoftware/cspell-action/commit/6a0d021159ae8275d6cd828518f319ef17955bb0))
* Workflow Bot -- Update ALL Dependencies (main) ([#1226](https://github.com/streetsidesoftware/cspell-action/issues/1226)) ([0e956d9](https://github.com/streetsidesoftware/cspell-action/commit/0e956d91d469ee3bef479230fcca06ef2cf607e2))
* Workflow Bot -- Update ALL Dependencies (main) ([#1227](https://github.com/streetsidesoftware/cspell-action/issues/1227)) ([d17024a](https://github.com/streetsidesoftware/cspell-action/commit/d17024a633d77dbcc30a9edec3a46f7a8e5e23c0))

## [2.25.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.24.0...v2.25.0) (2023-03-19)


### Features

* Update CSpell to (6.30.1) (main) ([#1214](https://github.com/streetsidesoftware/cspell-action/issues/1214)) ([9bc9cec](https://github.com/streetsidesoftware/cspell-action/commit/9bc9cec8d426139ca743ce945986be3316dc120a))


### Updates and Bug Fixes

* Update CSpell to (6.30.2) (main) ([#1217](https://github.com/streetsidesoftware/cspell-action/issues/1217)) ([845fde5](https://github.com/streetsidesoftware/cspell-action/commit/845fde59ab0da3ef7f4ec9c250c15906423a607f))
* Workflow Bot -- Update ALL Dependencies (main) ([#1201](https://github.com/streetsidesoftware/cspell-action/issues/1201)) ([949cbc0](https://github.com/streetsidesoftware/cspell-action/commit/949cbc048bedb01c154ab7e72e0b925b66eb07ee))

## [2.24.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.23.0...v2.24.0) (2023-03-14)


### Features

* Update CSpell to (6.29.1) (main) ([#1202](https://github.com/streetsidesoftware/cspell-action/issues/1202)) ([a567e48](https://github.com/streetsidesoftware/cspell-action/commit/a567e482cccb702721b61db716545b3523ce29d3))


### Updates and Bug Fixes

* Update CSpell to (6.29.3) (main) ([#1211](https://github.com/streetsidesoftware/cspell-action/issues/1211)) ([0c317d8](https://github.com/streetsidesoftware/cspell-action/commit/0c317d8ab7412c806080c98c456972dad500809f))

## [2.23.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.22.0...v2.23.0) (2023-03-04)


### Features

* Update CSpell to (6.28.0) (main) ([#1197](https://github.com/streetsidesoftware/cspell-action/issues/1197)) ([5e4751e](https://github.com/streetsidesoftware/cspell-action/commit/5e4751e660cf7df6b396d35dff534de9f671a56a))


### Miscellaneous

* Use nice icon for workflow ([53b85c0](https://github.com/streetsidesoftware/cspell-action/commit/53b85c02e1a8537b26234be5ab0e80fa8e254e55))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies (main) ([#1193](https://github.com/streetsidesoftware/cspell-action/issues/1193)) ([7da2f05](https://github.com/streetsidesoftware/cspell-action/commit/7da2f0531068fa72ff799b510526ea3e39ca9a4e))

## [2.22.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.21.0...v2.22.0) (2023-02-27)


### Features

* Update CSpell to (6.27.0) (main) ([#1190](https://github.com/streetsidesoftware/cspell-action/issues/1190)) ([5d87836](https://github.com/streetsidesoftware/cspell-action/commit/5d87836d4a25e55af80e16dedc15817557dcbc87))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies (main) ([#1184](https://github.com/streetsidesoftware/cspell-action/issues/1184)) ([be92b6c](https://github.com/streetsidesoftware/cspell-action/commit/be92b6c0f691c28ec77c856e0abc55b178c98449))
* Workflow Bot -- Update ALL Dependencies (main) ([#1188](https://github.com/streetsidesoftware/cspell-action/issues/1188)) ([4aad393](https://github.com/streetsidesoftware/cspell-action/commit/4aad39349717c3ee478f7f1cef4c8e8e654b2901))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1189](https://github.com/streetsidesoftware/cspell-action/issues/1189)) ([5ece28a](https://github.com/streetsidesoftware/cspell-action/commit/5ece28a375e72841aceac5e6725cbcc82c3c3e0f))

## [2.21.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.20.0...v2.21.0) (2023-02-17)


### Features

* Update CSpell to (6.26.1) (main) ([#1176](https://github.com/streetsidesoftware/cspell-action/issues/1176)) ([d2cb20a](https://github.com/streetsidesoftware/cspell-action/commit/d2cb20a185071fe4e32ef0452bc0890f25ab83ce))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1175](https://github.com/streetsidesoftware/cspell-action/issues/1175)) ([3aae949](https://github.com/streetsidesoftware/cspell-action/commit/3aae949defecc1c40deb91b7f369bc0d967ac9fe))


### Updates and Bug Fixes

* Update CSpell to (6.26.3) (main) ([#1181](https://github.com/streetsidesoftware/cspell-action/issues/1181)) ([a2338f0](https://github.com/streetsidesoftware/cspell-action/commit/a2338f0350d34349493f2b33eeb7b92c6869fb13))
* Workflow Bot -- Update ALL Dependencies (main) ([#1180](https://github.com/streetsidesoftware/cspell-action/issues/1180)) ([033896c](https://github.com/streetsidesoftware/cspell-action/commit/033896cbff7c6c9fad32a1d7cbf9cd9bf9aee51c))

## [2.20.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.19.0...v2.20.0) (2023-02-12)


### Features

* Update CSpell to (6.23.0) (main) ([#1169](https://github.com/streetsidesoftware/cspell-action/issues/1169)) ([d386316](https://github.com/streetsidesoftware/cspell-action/commit/d386316468426c842bc506ceb9b2fb25c5389a41))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1161](https://github.com/streetsidesoftware/cspell-action/issues/1161)) ([66ca75a](https://github.com/streetsidesoftware/cspell-action/commit/66ca75ac6f53309198e82b91d3ff027f76f4289e))
* Workflow Bot -- Update ALL Dependencies (main) ([#1167](https://github.com/streetsidesoftware/cspell-action/issues/1167)) ([214f71c](https://github.com/streetsidesoftware/cspell-action/commit/214f71cf8499612e00798c774908f59ad020bb4c))


### Updates and Bug Fixes

* Update CSpell to (6.23.1) (main) ([#1170](https://github.com/streetsidesoftware/cspell-action/issues/1170)) ([cf9040b](https://github.com/streetsidesoftware/cspell-action/commit/cf9040b4a5a1ee7816c243805c278711115dab20))
* Workflow Bot -- Update ALL Dependencies (main) ([#1166](https://github.com/streetsidesoftware/cspell-action/issues/1166)) ([9bb5d03](https://github.com/streetsidesoftware/cspell-action/commit/9bb5d03caa8449fe1abd3b2679e1e35b2a34801c))

## [2.19.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.18.0...v2.19.0) (2023-02-06)


### Features

* Update CSpell to (6.22.0) (main) ([#1159](https://github.com/streetsidesoftware/cspell-action/issues/1159)) ([57673b3](https://github.com/streetsidesoftware/cspell-action/commit/57673b3e1d0e7599e478f900e82b3c638cb06309))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1158](https://github.com/streetsidesoftware/cspell-action/issues/1158)) ([587efdc](https://github.com/streetsidesoftware/cspell-action/commit/587efdc270fde517fa94de19993dd3dd4efdd2de))

## [2.18.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.17.0...v2.18.0) (2023-02-03)


### Features

* Update CSpell to (6.21.0) (main) ([#1156](https://github.com/streetsidesoftware/cspell-action/issues/1156)) ([73f2073](https://github.com/streetsidesoftware/cspell-action/commit/73f2073d22d9009bcc3054ecb3ddabd6ec583e38))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1155](https://github.com/streetsidesoftware/cspell-action/issues/1155)) ([c695b58](https://github.com/streetsidesoftware/cspell-action/commit/c695b588b85e46ce3bfd26af00218187fc7bb315))

## [2.17.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.16.0...v2.17.0) (2023-02-02)


### Features

* Update CSpell to (6.20.0) (main) ([#1151](https://github.com/streetsidesoftware/cspell-action/issues/1151)) ([b4ffcae](https://github.com/streetsidesoftware/cspell-action/commit/b4ffcaedca5b84133dd556d62ed894522ddc94ba))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies (main) ([#1144](https://github.com/streetsidesoftware/cspell-action/issues/1144)) ([cb18068](https://github.com/streetsidesoftware/cspell-action/commit/cb180684e558e9d25856a2acfdef790eb904343e))


### Miscellaneous

* **deps:** bump @octokit/plugin-rest-endpoint-methods from 6.7.0 to 7.0.1 ([#1134](https://github.com/streetsidesoftware/cspell-action/issues/1134)) ([ff21481](https://github.com/streetsidesoftware/cspell-action/commit/ff21481b84f80ab7e3ba6568bed52cd1f52a70dd))
* Use shx to delete files. ([#1138](https://github.com/streetsidesoftware/cspell-action/issues/1138)) ([23f7ad6](https://github.com/streetsidesoftware/cspell-action/commit/23f7ad6f3484e34ea9677d951ac872b390453ca5))


### Updates and Bug Fixes

* Update CSpell to (6.20.1) (main) ([#1154](https://github.com/streetsidesoftware/cspell-action/issues/1154)) ([a30ccc3](https://github.com/streetsidesoftware/cspell-action/commit/a30ccc3b7dbf547ac5e654cb2b8c6c6dfa4a840b))
* Workflow Bot -- Update ALL Dependencies (main) ([#1135](https://github.com/streetsidesoftware/cspell-action/issues/1135)) ([1cc3ef7](https://github.com/streetsidesoftware/cspell-action/commit/1cc3ef7db6a38aed175563376177c526cc8949aa))
* Workflow Bot -- Update ALL Dependencies (main) ([#1137](https://github.com/streetsidesoftware/cspell-action/issues/1137)) ([36d06ec](https://github.com/streetsidesoftware/cspell-action/commit/36d06ec244cadd5961a16e49ead2070baf6b377a))
* Workflow Bot -- Update ALL Dependencies (main) ([#1141](https://github.com/streetsidesoftware/cspell-action/issues/1141)) ([d5f1b06](https://github.com/streetsidesoftware/cspell-action/commit/d5f1b06cf5c26bbb83bc8c8191f5c853fa886cb9))
* Workflow Bot -- Update ALL Dependencies (main) ([#1145](https://github.com/streetsidesoftware/cspell-action/issues/1145)) ([610801a](https://github.com/streetsidesoftware/cspell-action/commit/610801a2d7d938569f5d2756c1cbfa2f128512c3))
* Workflow Bot -- Update ALL Dependencies (main) ([#1146](https://github.com/streetsidesoftware/cspell-action/issues/1146)) ([3d979c6](https://github.com/streetsidesoftware/cspell-action/commit/3d979c6255e24060cc784d7663c0ff5958d9b902))

## [2.16.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.15.1...v2.16.0) (2023-01-19)


### Features

* Update CSpell to (6.19.2) (main) ([#1132](https://github.com/streetsidesoftware/cspell-action/issues/1132)) ([7bf4210](https://github.com/streetsidesoftware/cspell-action/commit/7bf421053e65027aadf134cb87253a89bfd35938))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies (main) ([#1116](https://github.com/streetsidesoftware/cspell-action/issues/1116)) ([4f26405](https://github.com/streetsidesoftware/cspell-action/commit/4f264050f3eba023a8e66fd4763befd7e1215d4c))
* Workflow Bot -- Update ALL Dependencies (main) ([#1118](https://github.com/streetsidesoftware/cspell-action/issues/1118)) ([2ae8fa4](https://github.com/streetsidesoftware/cspell-action/commit/2ae8fa4755a9f414e668fc87ef41901d5682449e))

## [2.15.1](https://github.com/streetsidesoftware/cspell-action/compare/v2.15.0...v2.15.1) (2022-12-30)


### Updates and Bug Fixes

* Update CSpell to (6.18.1) ([0505333](https://github.com/streetsidesoftware/cspell-action/commit/0505333a31b31fc25c47e8b2e82092cd2262a8e0))
* Update CSpell to (6.18.1) (main) ([#1115](https://github.com/streetsidesoftware/cspell-action/issues/1115)) ([0505333](https://github.com/streetsidesoftware/cspell-action/commit/0505333a31b31fc25c47e8b2e82092cd2262a8e0))
* Workflow Bot -- Update ALL Dependencies ([9798df0](https://github.com/streetsidesoftware/cspell-action/commit/9798df0211ce94dcc06693eb23ac1368e98a8af0))
* Workflow Bot -- Update ALL Dependencies (main) ([#1109](https://github.com/streetsidesoftware/cspell-action/issues/1109)) ([9798df0](https://github.com/streetsidesoftware/cspell-action/commit/9798df0211ce94dcc06693eb23ac1368e98a8af0))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([3ca5553](https://github.com/streetsidesoftware/cspell-action/commit/3ca555397be356fadd8530b9de2ad42e7f5c1b41))
* Workflow Bot -- Update ALL Dependencies ([1058fad](https://github.com/streetsidesoftware/cspell-action/commit/1058fadac0b08f66480e4c173f3f2af0a40605b9))
* Workflow Bot -- Update ALL Dependencies (main) ([#1107](https://github.com/streetsidesoftware/cspell-action/issues/1107)) ([1058fad](https://github.com/streetsidesoftware/cspell-action/commit/1058fadac0b08f66480e4c173f3f2af0a40605b9))
* Workflow Bot -- Update ALL Dependencies (main) ([#1112](https://github.com/streetsidesoftware/cspell-action/issues/1112)) ([3ca5553](https://github.com/streetsidesoftware/cspell-action/commit/3ca555397be356fadd8530b9de2ad42e7f5c1b41))

## [2.15.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.14.0...v2.15.0) (2022-12-21)


### Features

* Update CSpell to (6.17.0) ([446f47c](https://github.com/streetsidesoftware/cspell-action/commit/446f47c2815f55fb70fd3766c803fc92090211e3))
* Update CSpell to (6.17.0) (main) ([#1090](https://github.com/streetsidesoftware/cspell-action/issues/1090)) ([446f47c](https://github.com/streetsidesoftware/cspell-action/commit/446f47c2815f55fb70fd3766c803fc92090211e3))
* Update CSpell to (6.18.0) ([a3f002c](https://github.com/streetsidesoftware/cspell-action/commit/a3f002c1f776c96096890ae21a6d30c59640664b))
* Update CSpell to (6.18.0) (main) ([#1106](https://github.com/streetsidesoftware/cspell-action/issues/1106)) ([a3f002c](https://github.com/streetsidesoftware/cspell-action/commit/a3f002c1f776c96096890ae21a6d30c59640664b))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([8ab8c33](https://github.com/streetsidesoftware/cspell-action/commit/8ab8c3397cfcd5f647808e07550328e11633f72d))
* Workflow Bot -- Update ALL Dependencies ([d52c64a](https://github.com/streetsidesoftware/cspell-action/commit/d52c64ab9454c7870bf19111a2ad56e0341e4412))
* Workflow Bot -- Update ALL Dependencies ([13c370c](https://github.com/streetsidesoftware/cspell-action/commit/13c370c5772fe2e1ce7565d6201526ea2be2f004))
* Workflow Bot -- Update ALL Dependencies (main) ([#1092](https://github.com/streetsidesoftware/cspell-action/issues/1092)) ([13c370c](https://github.com/streetsidesoftware/cspell-action/commit/13c370c5772fe2e1ce7565d6201526ea2be2f004))
* Workflow Bot -- Update ALL Dependencies (main) ([#1094](https://github.com/streetsidesoftware/cspell-action/issues/1094)) ([d52c64a](https://github.com/streetsidesoftware/cspell-action/commit/d52c64ab9454c7870bf19111a2ad56e0341e4412))
* Workflow Bot -- Update ALL Dependencies (main) ([#1097](https://github.com/streetsidesoftware/cspell-action/issues/1097)) ([8ab8c33](https://github.com/streetsidesoftware/cspell-action/commit/8ab8c3397cfcd5f647808e07550328e11633f72d))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies ([98c90c7](https://github.com/streetsidesoftware/cspell-action/commit/98c90c74db1abb4506d5b12e90fd7b8a2222f974))
* Workflow Bot -- Update ALL Dependencies ([b6fde56](https://github.com/streetsidesoftware/cspell-action/commit/b6fde565c7fbec7f86afa30035a58549d23b5c03))
* Workflow Bot -- Update ALL Dependencies (main) ([#1096](https://github.com/streetsidesoftware/cspell-action/issues/1096)) ([8d5252e](https://github.com/streetsidesoftware/cspell-action/commit/8d5252ea47ba8ff949d19b5fe09afc7572022ff7))
* Workflow Bot -- Update ALL Dependencies (main) ([#1100](https://github.com/streetsidesoftware/cspell-action/issues/1100)) ([b6fde56](https://github.com/streetsidesoftware/cspell-action/commit/b6fde565c7fbec7f86afa30035a58549d23b5c03))
* Workflow Bot -- Update ALL Dependencies (main) ([#1102](https://github.com/streetsidesoftware/cspell-action/issues/1102)) ([9eb16d0](https://github.com/streetsidesoftware/cspell-action/commit/9eb16d0aa00f49bb0165834c51e1cba6441e07db))
* Workflow Bot -- Update ALL Dependencies (main) ([#1103](https://github.com/streetsidesoftware/cspell-action/issues/1103)) ([98c90c7](https://github.com/streetsidesoftware/cspell-action/commit/98c90c74db1abb4506d5b12e90fd7b8a2222f974))

## [2.14.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.13.0...v2.14.0) (2022-12-05)


### Features

* Update CSpell to (6.16.0) ([d42459c](https://github.com/streetsidesoftware/cspell-action/commit/d42459c2795b12258056604fdd9b22fd35106813))
* Update CSpell to (6.16.0) (main) ([#1084](https://github.com/streetsidesoftware/cspell-action/issues/1084)) ([d42459c](https://github.com/streetsidesoftware/cspell-action/commit/d42459c2795b12258056604fdd9b22fd35106813))


### Updates and Bug Fixes

* Update CSpell to (6.15.1) ([171e191](https://github.com/streetsidesoftware/cspell-action/commit/171e191d27fdbbba88818ddad4859b77ae45113a))
* Update CSpell to (6.15.1) (main) ([#1080](https://github.com/streetsidesoftware/cspell-action/issues/1080)) ([171e191](https://github.com/streetsidesoftware/cspell-action/commit/171e191d27fdbbba88818ddad4859b77ae45113a))
* Workflow Bot -- Update ALL Dependencies ([bf85ea2](https://github.com/streetsidesoftware/cspell-action/commit/bf85ea2fa3b6c8c14cf9f97dddc0e1f663133b68))
* Workflow Bot -- Update ALL Dependencies (main) ([#1077](https://github.com/streetsidesoftware/cspell-action/issues/1077)) ([bf85ea2](https://github.com/streetsidesoftware/cspell-action/commit/bf85ea2fa3b6c8c14cf9f97dddc0e1f663133b68))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([10cbcef](https://github.com/streetsidesoftware/cspell-action/commit/10cbcefe7e0591916efb4f224f01c69a63ea165f))
* Workflow Bot -- Update ALL Dependencies (main) ([#1085](https://github.com/streetsidesoftware/cspell-action/issues/1085)) ([10cbcef](https://github.com/streetsidesoftware/cspell-action/commit/10cbcefe7e0591916efb4f224f01c69a63ea165f))

## [2.13.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.12.1...v2.13.0) (2022-11-28)


### Features

* Update CSpell to (6.15.0) (main) ([#1072](https://github.com/streetsidesoftware/cspell-action/issues/1072)) ([f744fae](https://github.com/streetsidesoftware/cspell-action/commit/f744fae6df1bd3eba0390f3222d292e272fc6ff7))


### Miscellaneous

* **deps-dev:** bump typescript from 4.8.4 to 4.9.3 ([#1060](https://github.com/streetsidesoftware/cspell-action/issues/1060)) ([992a93a](https://github.com/streetsidesoftware/cspell-action/commit/992a93a165c8efcd22f7b3d7598e74783a84f7c8))


### Updates and Bug Fixes

* Update CSpell to (6.14.3) (main) ([#1062](https://github.com/streetsidesoftware/cspell-action/issues/1062)) ([578455f](https://github.com/streetsidesoftware/cspell-action/commit/578455f180d3e86625de45c1214a5311dd6dbb8f))
* Workflow Bot -- Update ALL Dependencies ([c26f628](https://github.com/streetsidesoftware/cspell-action/commit/c26f6286dc9ce7104342bcfc0d00cf59c6ce089f))
* Workflow Bot -- Update ALL Dependencies ([5479976](https://github.com/streetsidesoftware/cspell-action/commit/54799761a642c5748c0b88d263a00612797a9947))
* Workflow Bot -- Update ALL Dependencies (main) ([#1053](https://github.com/streetsidesoftware/cspell-action/issues/1053)) ([5479976](https://github.com/streetsidesoftware/cspell-action/commit/54799761a642c5748c0b88d263a00612797a9947))
* Workflow Bot -- Update ALL Dependencies (main) ([#1055](https://github.com/streetsidesoftware/cspell-action/issues/1055)) ([c26f628](https://github.com/streetsidesoftware/cspell-action/commit/c26f6286dc9ce7104342bcfc0d00cf59c6ce089f))
* Workflow Bot -- Update ALL Dependencies (main) ([#1067](https://github.com/streetsidesoftware/cspell-action/issues/1067)) ([83ad2cd](https://github.com/streetsidesoftware/cspell-action/commit/83ad2cd804c9742e38e1c47ac819a81352472b67))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([6daab46](https://github.com/streetsidesoftware/cspell-action/commit/6daab46b283b23c3efab12a3e981004a44cbfece))
* Workflow Bot -- Update ALL Dependencies ([e7e366f](https://github.com/streetsidesoftware/cspell-action/commit/e7e366f5aea9d5fde43e364b485429d99188af15))
* Workflow Bot -- Update ALL Dependencies (main) ([#1056](https://github.com/streetsidesoftware/cspell-action/issues/1056)) ([e7e366f](https://github.com/streetsidesoftware/cspell-action/commit/e7e366f5aea9d5fde43e364b485429d99188af15))
* Workflow Bot -- Update ALL Dependencies (main) ([#1061](https://github.com/streetsidesoftware/cspell-action/issues/1061)) ([bbefae0](https://github.com/streetsidesoftware/cspell-action/commit/bbefae0ff93299a6bcff7367dcb7e257cbeb05c8))
* Workflow Bot -- Update ALL Dependencies (main) ([#1063](https://github.com/streetsidesoftware/cspell-action/issues/1063)) ([8dfd93d](https://github.com/streetsidesoftware/cspell-action/commit/8dfd93dfc0c37a197b6271816ee56a5e1b956c02))
* Workflow Bot -- Update ALL Dependencies (main) ([#1064](https://github.com/streetsidesoftware/cspell-action/issues/1064)) ([e7eb9fd](https://github.com/streetsidesoftware/cspell-action/commit/e7eb9fdb9edc08085a3062b11fff5d565154b033))
* Workflow Bot -- Update ALL Dependencies (main) ([#1069](https://github.com/streetsidesoftware/cspell-action/issues/1069)) ([c596f58](https://github.com/streetsidesoftware/cspell-action/commit/c596f589ba523f648484c9ddfacfb249e9bcf6ea))
* Workflow Bot -- Update ALL Dependencies (main) ([#1074](https://github.com/streetsidesoftware/cspell-action/issues/1074)) ([6daab46](https://github.com/streetsidesoftware/cspell-action/commit/6daab46b283b23c3efab12a3e981004a44cbfece))

## [2.12.1](https://github.com/streetsidesoftware/cspell-action/compare/v2.12.0...v2.12.1) (2022-11-12)


### Miscellaneous

* **deps-dev:** bump @types/jest from 29.2.1 to 29.2.2 ([#1039](https://github.com/streetsidesoftware/cspell-action/issues/1039)) ([72bbf90](https://github.com/streetsidesoftware/cspell-action/commit/72bbf90b507775c8f766906352558c259ae020c7))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([305a52f](https://github.com/streetsidesoftware/cspell-action/commit/305a52fb495c470a2215ed7de9f885320e88cf5b))
* Workflow Bot -- Update ALL Dependencies ([ebfec57](https://github.com/streetsidesoftware/cspell-action/commit/ebfec57b10702cf60c7d68480ff33c19ee278e89))
* Workflow Bot -- Update ALL Dependencies (main) ([#1038](https://github.com/streetsidesoftware/cspell-action/issues/1038)) ([ebfec57](https://github.com/streetsidesoftware/cspell-action/commit/ebfec57b10702cf60c7d68480ff33c19ee278e89))
* Workflow Bot -- Update ALL Dependencies (main) ([#1041](https://github.com/streetsidesoftware/cspell-action/issues/1041)) ([305a52f](https://github.com/streetsidesoftware/cspell-action/commit/305a52fb495c470a2215ed7de9f885320e88cf5b))
* Workflow Bot -- Update ALL Dependencies (main) ([#1048](https://github.com/streetsidesoftware/cspell-action/issues/1048)) ([a2ab7e9](https://github.com/streetsidesoftware/cspell-action/commit/a2ab7e99b8ddd1ec2017edf23799f595214b21d7))


### Updates and Bug Fixes

* Update CSpell to (6.14.1) ([f1f3c11](https://github.com/streetsidesoftware/cspell-action/commit/f1f3c11dcd47c54b51fbc9408b3081492a098a62))
* Update CSpell to (6.14.1) (main) ([#1042](https://github.com/streetsidesoftware/cspell-action/issues/1042)) ([f1f3c11](https://github.com/streetsidesoftware/cspell-action/commit/f1f3c11dcd47c54b51fbc9408b3081492a098a62))
* Update CSpell to (6.14.2) ([beacd5d](https://github.com/streetsidesoftware/cspell-action/commit/beacd5dd13875c0ef5f6ce94ac597f3b9b7ccb25))
* Update CSpell to (6.14.2) (main) ([#1050](https://github.com/streetsidesoftware/cspell-action/issues/1050)) ([beacd5d](https://github.com/streetsidesoftware/cspell-action/commit/beacd5dd13875c0ef5f6ce94ac597f3b9b7ccb25))
* Workflow Bot -- Update ALL Dependencies ([a2ab7e9](https://github.com/streetsidesoftware/cspell-action/commit/a2ab7e99b8ddd1ec2017edf23799f595214b21d7))

## [2.12.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.11.0...v2.12.0) (2022-11-03)


### Features

* Update CSpell to (6.13.3) ([5b7c52d](https://github.com/streetsidesoftware/cspell-action/commit/5b7c52dad511cd27c84f7b0b175a89b995b16e70))
* Update CSpell to (6.13.3) (main) ([#1028](https://github.com/streetsidesoftware/cspell-action/issues/1028)) ([5b7c52d](https://github.com/streetsidesoftware/cspell-action/commit/5b7c52dad511cd27c84f7b0b175a89b995b16e70))
* Update CSpell to (6.14.0) ([ca33abb](https://github.com/streetsidesoftware/cspell-action/commit/ca33abbc1d58bb68756084d08e0d85b86fe582f9))
* Update CSpell to (6.14.0) (main) ([#1037](https://github.com/streetsidesoftware/cspell-action/issues/1037)) ([ca33abb](https://github.com/streetsidesoftware/cspell-action/commit/ca33abbc1d58bb68756084d08e0d85b86fe582f9))


### Updates and Bug Fixes

* Workflow Bot -- Update ALL Dependencies ([4a5760f](https://github.com/streetsidesoftware/cspell-action/commit/4a5760f0e24e11e5c19846abdd89408e822dfa75))
* Workflow Bot -- Update ALL Dependencies ([8ea7aca](https://github.com/streetsidesoftware/cspell-action/commit/8ea7aca3453d130a4cc471ef23382218a58a2db4))
* Workflow Bot -- Update ALL Dependencies ([801ea12](https://github.com/streetsidesoftware/cspell-action/commit/801ea125f4814f90784a26faa33e4392639d61f3))
* Workflow Bot -- Update ALL Dependencies ([d22313d](https://github.com/streetsidesoftware/cspell-action/commit/d22313d6a8653a469d7351a1c25f62d329ed7251))
* Workflow Bot -- Update ALL Dependencies ([21d56eb](https://github.com/streetsidesoftware/cspell-action/commit/21d56eb2c260dbc9b1c7ebd0313870cdf58a5fc4))
* Workflow Bot -- Update ALL Dependencies (main) ([#1000](https://github.com/streetsidesoftware/cspell-action/issues/1000)) ([9099ec3](https://github.com/streetsidesoftware/cspell-action/commit/9099ec3d05127d861a9fa3dbeccad79ae568b579))
* Workflow Bot -- Update ALL Dependencies (main) ([#1002](https://github.com/streetsidesoftware/cspell-action/issues/1002)) ([21d56eb](https://github.com/streetsidesoftware/cspell-action/commit/21d56eb2c260dbc9b1c7ebd0313870cdf58a5fc4))
* Workflow Bot -- Update ALL Dependencies (main) ([#1005](https://github.com/streetsidesoftware/cspell-action/issues/1005)) ([d22313d](https://github.com/streetsidesoftware/cspell-action/commit/d22313d6a8653a469d7351a1c25f62d329ed7251))
* Workflow Bot -- Update ALL Dependencies (main) ([#1010](https://github.com/streetsidesoftware/cspell-action/issues/1010)) ([801ea12](https://github.com/streetsidesoftware/cspell-action/commit/801ea125f4814f90784a26faa33e4392639d61f3))
* Workflow Bot -- Update ALL Dependencies (main) ([#1019](https://github.com/streetsidesoftware/cspell-action/issues/1019)) ([8ea7aca](https://github.com/streetsidesoftware/cspell-action/commit/8ea7aca3453d130a4cc471ef23382218a58a2db4))


### Tests

* Add fixture pr synchronize ([#1035](https://github.com/streetsidesoftware/cspell-action/issues/1035)) ([ac34ecc](https://github.com/streetsidesoftware/cspell-action/commit/ac34ecc9e0a753fe7f6aa3ec7ae8e032a7859ac2))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([744f592](https://github.com/streetsidesoftware/cspell-action/commit/744f5925a6cfb2e14d61897938e2419afa6586a4))
* Workflow Bot -- Update ALL Dependencies ([b655913](https://github.com/streetsidesoftware/cspell-action/commit/b6559133e4ce1ee511c1b0ef9c2a256ee63c5b3c))
* Workflow Bot -- Update ALL Dependencies ([1d322b0](https://github.com/streetsidesoftware/cspell-action/commit/1d322b0d53928eab8b03c8176081b39e2c7007f6))
* Workflow Bot -- Update ALL Dependencies (main) ([#1007](https://github.com/streetsidesoftware/cspell-action/issues/1007)) ([1d322b0](https://github.com/streetsidesoftware/cspell-action/commit/1d322b0d53928eab8b03c8176081b39e2c7007f6))
* Workflow Bot -- Update ALL Dependencies (main) ([#1017](https://github.com/streetsidesoftware/cspell-action/issues/1017)) ([b655913](https://github.com/streetsidesoftware/cspell-action/commit/b6559133e4ce1ee511c1b0ef9c2a256ee63c5b3c))
* Workflow Bot -- Update ALL Dependencies (main) ([#1023](https://github.com/streetsidesoftware/cspell-action/issues/1023)) ([b8d3a51](https://github.com/streetsidesoftware/cspell-action/commit/b8d3a5117dbcc41106bc13f17c8aa9cce28545b5))
* Workflow Bot -- Update ALL Dependencies (main) ([#1027](https://github.com/streetsidesoftware/cspell-action/issues/1027)) ([4a5760f](https://github.com/streetsidesoftware/cspell-action/commit/4a5760f0e24e11e5c19846abdd89408e822dfa75))
* Workflow Bot -- Update ALL Dependencies (main) ([#1036](https://github.com/streetsidesoftware/cspell-action/issues/1036)) ([744f592](https://github.com/streetsidesoftware/cspell-action/commit/744f5925a6cfb2e14d61897938e2419afa6586a4))

## [2.11.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.10.0...v2.11.0) (2022-09-30)


### Features

* Update CSpell to (6.12.0) ([a007e8e](https://github.com/streetsidesoftware/cspell-action/commit/a007e8ec3b1d842533038df6497b7e091ff540e8))
* Update CSpell to (6.12.0) (main) ([#998](https://github.com/streetsidesoftware/cspell-action/issues/998)) ([a007e8e](https://github.com/streetsidesoftware/cspell-action/commit/a007e8ec3b1d842533038df6497b7e091ff540e8))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([abd6248](https://github.com/streetsidesoftware/cspell-action/commit/abd62480c238d1afc4ef525abf7c7805528d96c1))
* Workflow Bot -- Update ALL Dependencies (main) ([#989](https://github.com/streetsidesoftware/cspell-action/issues/989)) ([abd6248](https://github.com/streetsidesoftware/cspell-action/commit/abd62480c238d1afc4ef525abf7c7805528d96c1))


### Miscellaneous

* **deps-dev:** bump typescript from 4.8.3 to 4.8.4 ([#992](https://github.com/streetsidesoftware/cspell-action/issues/992)) ([d1fcbe9](https://github.com/streetsidesoftware/cspell-action/commit/d1fcbe90df76429ce448b0239505d8f45592810d))
* do not cache yarn ([726afbe](https://github.com/streetsidesoftware/cspell-action/commit/726afbed9d15775848ab68f6221817873e2238b0))
* Update dependencies (main) ([#995](https://github.com/streetsidesoftware/cspell-action/issues/995)) ([7d7c256](https://github.com/streetsidesoftware/cspell-action/commit/7d7c2566bc973258b7a44c36c2c7a866eccd399a))
* Update yarn.lock ([36306f8](https://github.com/streetsidesoftware/cspell-action/commit/36306f87f49c40d929e7a077e6f7fc89665b6a64))
* Upgrade @actions/core ([a6d1178](https://github.com/streetsidesoftware/cspell-action/commit/a6d11785f57274d9388ca127f323a8dd6dd75828))


### Updates and Bug Fixes

* Update CSpell to (6.10.1) ([7d7c256](https://github.com/streetsidesoftware/cspell-action/commit/7d7c2566bc973258b7a44c36c2c7a866eccd399a))
* Workflow Bot -- Update ALL Dependencies ([22a2b31](https://github.com/streetsidesoftware/cspell-action/commit/22a2b318809458ca921fbacc1a3c2dd6a26f8a64))
* Workflow Bot -- Update ALL Dependencies (main) ([#986](https://github.com/streetsidesoftware/cspell-action/issues/986)) ([e191595](https://github.com/streetsidesoftware/cspell-action/commit/e1915951dbb30b7c5fd9e651631c05a328e81b0a))
* Workflow Bot -- Update ALL Dependencies (main) ([#996](https://github.com/streetsidesoftware/cspell-action/issues/996)) ([2d5b267](https://github.com/streetsidesoftware/cspell-action/commit/2d5b26783cbd11a6e2f21d261765bc234ef65c21))
* Workflow Bot -- Update ALL Dependencies (main) ([#997](https://github.com/streetsidesoftware/cspell-action/issues/997)) ([22a2b31](https://github.com/streetsidesoftware/cspell-action/commit/22a2b318809458ca921fbacc1a3c2dd6a26f8a64))

## [2.10.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.9.0...v2.10.0) (2022-09-20)


### Features

* Update CSpell to (6.10.0) ([eaed79b](https://github.com/streetsidesoftware/cspell-action/commit/eaed79bbe6c3ea2b127a5ea61284d1bd25ab8e08))
* Update CSpell to (6.10.0) (main) ([#977](https://github.com/streetsidesoftware/cspell-action/issues/977)) ([eaed79b](https://github.com/streetsidesoftware/cspell-action/commit/eaed79bbe6c3ea2b127a5ea61284d1bd25ab8e08))


### Miscellaneous

* lock vscode-uri to 3.0.4 ([#978](https://github.com/streetsidesoftware/cspell-action/issues/978)) ([8d7c1ed](https://github.com/streetsidesoftware/cspell-action/commit/8d7c1ede57ffa140d1ef1485c36cd757135a35f2))


### Continuous Integration

* Use "fix" or "feat" for Update CSpell PRs ([#976](https://github.com/streetsidesoftware/cspell-action/issues/976)) ([6ee2e8c](https://github.com/streetsidesoftware/cspell-action/commit/6ee2e8c801d5abbad1e3e406b821f649eb9e9617))
* Workflow Bot -- Update ALL Dependencies ([508b6d9](https://github.com/streetsidesoftware/cspell-action/commit/508b6d9e913da3ffb02f3428c08f8e2e3925432f))
* Workflow Bot -- Update ALL Dependencies (main) ([#984](https://github.com/streetsidesoftware/cspell-action/issues/984)) ([508b6d9](https://github.com/streetsidesoftware/cspell-action/commit/508b6d9e913da3ffb02f3428c08f8e2e3925432f))


### Updates and Bug Fixes

* Update CSpell to (6.10.1) ([2f08a59](https://github.com/streetsidesoftware/cspell-action/commit/2f08a593b3de3cb5250695fd945027d2abf72494))
* Update CSpell to (6.10.1) (main) ([#985](https://github.com/streetsidesoftware/cspell-action/issues/985)) ([2f08a59](https://github.com/streetsidesoftware/cspell-action/commit/2f08a593b3de3cb5250695fd945027d2abf72494))
* Update CSpell to (6.9.1) ([be1bf32](https://github.com/streetsidesoftware/cspell-action/commit/be1bf32b42b2bccd430a08c02e07d04e03051de3))
* Update CSpell to (6.9.1) (main) ([#974](https://github.com/streetsidesoftware/cspell-action/issues/974)) ([be1bf32](https://github.com/streetsidesoftware/cspell-action/commit/be1bf32b42b2bccd430a08c02e07d04e03051de3))
* Upgrade to `vscode-uri` 3.0.6 ([#981](https://github.com/streetsidesoftware/cspell-action/issues/981)) ([29f910f](https://github.com/streetsidesoftware/cspell-action/commit/29f910fce5688db75c903c709b215baf1add5403))
* Workflow Bot -- Update ALL Dependencies ([5379a8a](https://github.com/streetsidesoftware/cspell-action/commit/5379a8a3c52eb1da543c38004b255568fe9570ce))
* Workflow Bot -- Update ALL Dependencies ([6f2f086](https://github.com/streetsidesoftware/cspell-action/commit/6f2f086cb952862940a71cb094bdce5621561047))
* Workflow Bot -- Update ALL Dependencies ([b12d970](https://github.com/streetsidesoftware/cspell-action/commit/b12d97068113496607a2ed7d9b5f39febca52a98))
* Workflow Bot -- Update ALL Dependencies (main) ([#966](https://github.com/streetsidesoftware/cspell-action/issues/966)) ([b12d970](https://github.com/streetsidesoftware/cspell-action/commit/b12d97068113496607a2ed7d9b5f39febca52a98))
* Workflow Bot -- Update ALL Dependencies (main) ([#968](https://github.com/streetsidesoftware/cspell-action/issues/968)) ([6f2f086](https://github.com/streetsidesoftware/cspell-action/commit/6f2f086cb952862940a71cb094bdce5621561047))
* Workflow Bot -- Update ALL Dependencies (main) ([#970](https://github.com/streetsidesoftware/cspell-action/issues/970)) ([5379a8a](https://github.com/streetsidesoftware/cspell-action/commit/5379a8a3c52eb1da543c38004b255568fe9570ce))

## [2.9.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.8.2...v2.9.0) (2022-09-15)


### Features

* Update CSpell to (6.9.0) (main) ([#965](https://github.com/streetsidesoftware/cspell-action/issues/965)) ([06e90ec](https://github.com/streetsidesoftware/cspell-action/commit/06e90ecc2a27f032c25620053bf7eca3daeef67e))


### Miscellaneous

* **deps-dev:** bump ts-jest from 29.0.0 to 29.0.1 ([#960](https://github.com/streetsidesoftware/cspell-action/issues/960)) ([b9b9542](https://github.com/streetsidesoftware/cspell-action/commit/b9b9542f9353307e0fc88c9b758c8414bd682f2e))


### Updates and Bug Fixes

* Update CSpell to (6.9.0) ([06e90ec](https://github.com/streetsidesoftware/cspell-action/commit/06e90ecc2a27f032c25620053bf7eca3daeef67e))
* Workflow Bot -- Update ALL Dependencies ([a1017c1](https://github.com/streetsidesoftware/cspell-action/commit/a1017c1501d60dbc0360629fa83a42838fa1b06b))
* Workflow Bot -- Update ALL Dependencies ([790d268](https://github.com/streetsidesoftware/cspell-action/commit/790d26862bc7be1451ac1f00b7e18eae334187c0))
* Workflow Bot -- Update ALL Dependencies (main) ([#963](https://github.com/streetsidesoftware/cspell-action/issues/963)) ([790d268](https://github.com/streetsidesoftware/cspell-action/commit/790d26862bc7be1451ac1f00b7e18eae334187c0))
* Workflow Bot -- Update ALL Dependencies (main) ([#964](https://github.com/streetsidesoftware/cspell-action/issues/964)) ([a1017c1](https://github.com/streetsidesoftware/cspell-action/commit/a1017c1501d60dbc0360629fa83a42838fa1b06b))

## [2.8.2](https://github.com/streetsidesoftware/cspell-action/compare/v2.8.1...v2.8.2) (2022-09-13)


### Updates and Bug Fixes

* Update CSpell to (6.8.2) ([d1d7763](https://github.com/streetsidesoftware/cspell-action/commit/d1d7763c307c58f98715f6004c60a1a8459d777f))
* Update CSpell to (6.8.2) (main) ([#956](https://github.com/streetsidesoftware/cspell-action/issues/956)) ([d1d7763](https://github.com/streetsidesoftware/cspell-action/commit/d1d7763c307c58f98715f6004c60a1a8459d777f))
* Workflow Bot -- Update ALL Dependencies ([9e5394c](https://github.com/streetsidesoftware/cspell-action/commit/9e5394c9ab463136f6839fec415dc60f3a4b777e))
* Workflow Bot -- Update ALL Dependencies ([f7d3611](https://github.com/streetsidesoftware/cspell-action/commit/f7d3611f261db1e26ac0a226237472a06b039587))
* Workflow Bot -- Update ALL Dependencies ([59003a7](https://github.com/streetsidesoftware/cspell-action/commit/59003a7e610262c61faf1cfcfcab13204980a9af))
* Workflow Bot -- Update ALL Dependencies ([46c44c9](https://github.com/streetsidesoftware/cspell-action/commit/46c44c9f73c7f27dc17b4d8710f117b85e1fdecd))
* Workflow Bot -- Update ALL Dependencies ([472d0ba](https://github.com/streetsidesoftware/cspell-action/commit/472d0ba4e22ce9c2175073e61e3328694f03161b))
* Workflow Bot -- Update ALL Dependencies ([93cce15](https://github.com/streetsidesoftware/cspell-action/commit/93cce158a16efe992d6111723f61b3fc6c527dd4))
* Workflow Bot -- Update ALL Dependencies ([a0e6878](https://github.com/streetsidesoftware/cspell-action/commit/a0e68782492ce8b83103721ecce1c67c64d01c42))
* Workflow Bot -- Update ALL Dependencies ([46e69f4](https://github.com/streetsidesoftware/cspell-action/commit/46e69f4940b39675bccd08ea546dfd2515811f43))
* Workflow Bot -- Update ALL Dependencies (main) ([#931](https://github.com/streetsidesoftware/cspell-action/issues/931)) ([46e69f4](https://github.com/streetsidesoftware/cspell-action/commit/46e69f4940b39675bccd08ea546dfd2515811f43))
* Workflow Bot -- Update ALL Dependencies (main) ([#933](https://github.com/streetsidesoftware/cspell-action/issues/933)) ([a0e6878](https://github.com/streetsidesoftware/cspell-action/commit/a0e68782492ce8b83103721ecce1c67c64d01c42))
* Workflow Bot -- Update ALL Dependencies (main) ([#937](https://github.com/streetsidesoftware/cspell-action/issues/937)) ([93cce15](https://github.com/streetsidesoftware/cspell-action/commit/93cce158a16efe992d6111723f61b3fc6c527dd4))
* Workflow Bot -- Update ALL Dependencies (main) ([#943](https://github.com/streetsidesoftware/cspell-action/issues/943)) ([472d0ba](https://github.com/streetsidesoftware/cspell-action/commit/472d0ba4e22ce9c2175073e61e3328694f03161b))
* Workflow Bot -- Update ALL Dependencies (main) ([#944](https://github.com/streetsidesoftware/cspell-action/issues/944)) ([46c44c9](https://github.com/streetsidesoftware/cspell-action/commit/46c44c9f73c7f27dc17b4d8710f117b85e1fdecd))
* Workflow Bot -- Update ALL Dependencies (main) ([#946](https://github.com/streetsidesoftware/cspell-action/issues/946)) ([59003a7](https://github.com/streetsidesoftware/cspell-action/commit/59003a7e610262c61faf1cfcfcab13204980a9af))
* Workflow Bot -- Update ALL Dependencies (main) ([#947](https://github.com/streetsidesoftware/cspell-action/issues/947)) ([f7d3611](https://github.com/streetsidesoftware/cspell-action/commit/f7d3611f261db1e26ac0a226237472a06b039587))
* Workflow Bot -- Update ALL Dependencies (main) ([#952](https://github.com/streetsidesoftware/cspell-action/issues/952)) ([9e5394c](https://github.com/streetsidesoftware/cspell-action/commit/9e5394c9ab463136f6839fec415dc60f3a4b777e))


### Miscellaneous

* **deps-dev:** bump @typescript-eslint/eslint-plugin from 5.36.0 to 5.36.1 ([#935](https://github.com/streetsidesoftware/cspell-action/issues/935)) ([9e3b818](https://github.com/streetsidesoftware/cspell-action/commit/9e3b818b555c921c472f1b26cb90288c57fd70da))
* Upgrade Jest to 29 ([#958](https://github.com/streetsidesoftware/cspell-action/issues/958)) ([246b323](https://github.com/streetsidesoftware/cspell-action/commit/246b3238acb2cc7788c962df0a93ce9474a9f350))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([d96daa6](https://github.com/streetsidesoftware/cspell-action/commit/d96daa6a01265fd0b646b8eff1f38395a4d73430))
* Workflow Bot -- Update ALL Dependencies ([d43f06b](https://github.com/streetsidesoftware/cspell-action/commit/d43f06ba90384ac847d9eb0cfa02c8199f2d1a1f))
* Workflow Bot -- Update ALL Dependencies (main) ([#936](https://github.com/streetsidesoftware/cspell-action/issues/936)) ([d43f06b](https://github.com/streetsidesoftware/cspell-action/commit/d43f06ba90384ac847d9eb0cfa02c8199f2d1a1f))
* Workflow Bot -- Update ALL Dependencies (main) ([#957](https://github.com/streetsidesoftware/cspell-action/issues/957)) ([d96daa6](https://github.com/streetsidesoftware/cspell-action/commit/d96daa6a01265fd0b646b8eff1f38395a4d73430))

## [2.8.1](https://github.com/streetsidesoftware/cspell-action/compare/v2.8.0...v2.8.1) (2022-08-29)


### Updates and Bug Fixes

* [#926](https://github.com/streetsidesoftware/cspell-action/issues/926) ([ba2a012](https://github.com/streetsidesoftware/cspell-action/commit/ba2a0125657040524ca140896c4d4957322dd2f0))
* Handle non-incremental workflows ([#927](https://github.com/streetsidesoftware/cspell-action/issues/927)) ([ba2a012](https://github.com/streetsidesoftware/cspell-action/commit/ba2a0125657040524ca140896c4d4957322dd2f0)), closes [#926](https://github.com/streetsidesoftware/cspell-action/issues/926)
* Make sure files are checked ([#930](https://github.com/streetsidesoftware/cspell-action/issues/930)) ([1c1e76a](https://github.com/streetsidesoftware/cspell-action/commit/1c1e76a50bfb1a84bc41f712c7cd0fde1a85edc5))
* Workflow Bot -- Update ALL Dependencies ([56cfd9b](https://github.com/streetsidesoftware/cspell-action/commit/56cfd9bf7a5053974b0e59dbeefce61fc5600646))
* Workflow Bot -- Update ALL Dependencies (main) ([#929](https://github.com/streetsidesoftware/cspell-action/issues/929)) ([56cfd9b](https://github.com/streetsidesoftware/cspell-action/commit/56cfd9bf7a5053974b0e59dbeefce61fc5600646))

## [2.8.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.7.0...v2.8.0) (2022-08-27)


### Features

* Update CSpell to (6.8.0) (main) ([#908](https://github.com/streetsidesoftware/cspell-action/issues/908)) ([65723ea](https://github.com/streetsidesoftware/cspell-action/commit/65723eacdeb5d287fa17297f8e5d1fd11263f693))


### Updates and Bug Fixes

* Update CSpell to (6.7.0) ([1dd5127](https://github.com/streetsidesoftware/cspell-action/commit/1dd5127cfe4d9acabdb3963a6b044c8a75ed2df0))
* Update CSpell to (6.7.0) (main) ([#904](https://github.com/streetsidesoftware/cspell-action/issues/904)) ([1dd5127](https://github.com/streetsidesoftware/cspell-action/commit/1dd5127cfe4d9acabdb3963a6b044c8a75ed2df0))
* Update CSpell to (6.8.0) ([65723ea](https://github.com/streetsidesoftware/cspell-action/commit/65723eacdeb5d287fa17297f8e5d1fd11263f693))
* Update CSpell to (6.8.1) ([6cbaf4b](https://github.com/streetsidesoftware/cspell-action/commit/6cbaf4b011add3981c7b1669e429dc47870e5867))
* Update CSpell to (6.8.1) (main) ([#920](https://github.com/streetsidesoftware/cspell-action/issues/920)) ([6cbaf4b](https://github.com/streetsidesoftware/cspell-action/commit/6cbaf4b011add3981c7b1669e429dc47870e5867))
* Workflow Bot -- Update ALL Dependencies ([3bf189c](https://github.com/streetsidesoftware/cspell-action/commit/3bf189c3411d0badbfbec75bd9e37a73c3cfc6be))
* Workflow Bot -- Update ALL Dependencies ([a93f905](https://github.com/streetsidesoftware/cspell-action/commit/a93f905b73508f1f800bdccb52f15b8dd3e232df))
* Workflow Bot -- Update ALL Dependencies ([716ca6d](https://github.com/streetsidesoftware/cspell-action/commit/716ca6d5d2a44d0b13d231be2d511cb6d88ffcc6))
* Workflow Bot -- Update ALL Dependencies ([369e2f2](https://github.com/streetsidesoftware/cspell-action/commit/369e2f271059f3f0e64b8c6268c5245c7a908bd4))
* Workflow Bot -- Update ALL Dependencies ([0509e6b](https://github.com/streetsidesoftware/cspell-action/commit/0509e6b470da053399a4bdf53fa33806a91e7f49))
* Workflow Bot -- Update ALL Dependencies ([1e769df](https://github.com/streetsidesoftware/cspell-action/commit/1e769df961258ff53fd40c7942789a9419b5f612))
* Workflow Bot -- Update ALL Dependencies ([b91efc3](https://github.com/streetsidesoftware/cspell-action/commit/b91efc3b84b49f8578502d2c09ee7e5918901519))
* Workflow Bot -- Update ALL Dependencies (main) ([#892](https://github.com/streetsidesoftware/cspell-action/issues/892)) ([b91efc3](https://github.com/streetsidesoftware/cspell-action/commit/b91efc3b84b49f8578502d2c09ee7e5918901519))
* Workflow Bot -- Update ALL Dependencies (main) ([#899](https://github.com/streetsidesoftware/cspell-action/issues/899)) ([1e769df](https://github.com/streetsidesoftware/cspell-action/commit/1e769df961258ff53fd40c7942789a9419b5f612))
* Workflow Bot -- Update ALL Dependencies (main) ([#900](https://github.com/streetsidesoftware/cspell-action/issues/900)) ([0509e6b](https://github.com/streetsidesoftware/cspell-action/commit/0509e6b470da053399a4bdf53fa33806a91e7f49))
* Workflow Bot -- Update ALL Dependencies (main) ([#901](https://github.com/streetsidesoftware/cspell-action/issues/901)) ([34ed3d4](https://github.com/streetsidesoftware/cspell-action/commit/34ed3d44d8e9db39e896e2036e2dc9e1710bb531))
* Workflow Bot -- Update ALL Dependencies (main) ([#905](https://github.com/streetsidesoftware/cspell-action/issues/905)) ([369e2f2](https://github.com/streetsidesoftware/cspell-action/commit/369e2f271059f3f0e64b8c6268c5245c7a908bd4))
* Workflow Bot -- Update ALL Dependencies (main) ([#906](https://github.com/streetsidesoftware/cspell-action/issues/906)) ([bf4cff2](https://github.com/streetsidesoftware/cspell-action/commit/bf4cff2f383225f9e73f2b25410c710706ed0b16))
* Workflow Bot -- Update ALL Dependencies (main) ([#907](https://github.com/streetsidesoftware/cspell-action/issues/907)) ([716ca6d](https://github.com/streetsidesoftware/cspell-action/commit/716ca6d5d2a44d0b13d231be2d511cb6d88ffcc6))
* Workflow Bot -- Update ALL Dependencies (main) ([#909](https://github.com/streetsidesoftware/cspell-action/issues/909)) ([e69bd92](https://github.com/streetsidesoftware/cspell-action/commit/e69bd92de18356595df7882d3afb1439200a5b44))
* Workflow Bot -- Update ALL Dependencies (main) ([#912](https://github.com/streetsidesoftware/cspell-action/issues/912)) ([5d9df4e](https://github.com/streetsidesoftware/cspell-action/commit/5d9df4e3c156920bf258588a07a804cbc6f190f1))
* Workflow Bot -- Update ALL Dependencies (main) ([#916](https://github.com/streetsidesoftware/cspell-action/issues/916)) ([ceb3888](https://github.com/streetsidesoftware/cspell-action/commit/ceb388839897e1f087fa9f48d13d87feda13b252))
* Workflow Bot -- Update ALL Dependencies (main) ([#917](https://github.com/streetsidesoftware/cspell-action/issues/917)) ([a93f905](https://github.com/streetsidesoftware/cspell-action/commit/a93f905b73508f1f800bdccb52f15b8dd3e232df))
* Workflow Bot -- Update ALL Dependencies (main) ([#919](https://github.com/streetsidesoftware/cspell-action/issues/919)) ([3bf189c](https://github.com/streetsidesoftware/cspell-action/commit/3bf189c3411d0badbfbec75bd9e37a73c3cfc6be))


### Miscellaneous

* remove unused dependency ([#925](https://github.com/streetsidesoftware/cspell-action/issues/925)) ([51d579b](https://github.com/streetsidesoftware/cspell-action/commit/51d579b3e923508d0e668c3221e898dd7c16a838))

## [2.7.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.6.0...v2.7.0) (2022-08-15)


### Features

* add option `checkDotFiles` ([#891](https://github.com/streetsidesoftware/cspell-action/issues/891)) ([ab07238](https://github.com/streetsidesoftware/cspell-action/commit/ab07238f105667feff2dd01db8a909259d0e3859))
* output spell checking result ([#888](https://github.com/streetsidesoftware/cspell-action/issues/888)) ([ff09c66](https://github.com/streetsidesoftware/cspell-action/commit/ff09c6671365ce335dfa91edd23e5adc0f73ee70))


### Tests

* add extra test for verbose ([#886](https://github.com/streetsidesoftware/cspell-action/issues/886)) ([1634d01](https://github.com/streetsidesoftware/cspell-action/commit/1634d01dd40b31645a06479d6e50a5d67e33ed2b))


### Miscellaneous

* add CODE_OF_CONDUCT.md ([8978f2f](https://github.com/streetsidesoftware/cspell-action/commit/8978f2f0546f23ebaf04e51348019e0e9a737dfe))


### Continuous Integration

* Update Workflow Permissions ([#889](https://github.com/streetsidesoftware/cspell-action/issues/889)) ([8cf78ba](https://github.com/streetsidesoftware/cspell-action/commit/8cf78bad9a1469af00940498c7e19e5c6a7ee98b))
* Workflow Bot -- Update ALL Dependencies ([8d99eb2](https://github.com/streetsidesoftware/cspell-action/commit/8d99eb279975011a12d724e5b1526847a7dde6e1))
* Workflow Bot -- Update ALL Dependencies (main) ([#890](https://github.com/streetsidesoftware/cspell-action/issues/890)) ([8d99eb2](https://github.com/streetsidesoftware/cspell-action/commit/8d99eb279975011a12d724e5b1526847a7dde6e1))

## [2.6.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.5.0...v2.6.0) (2022-08-14)


### Features

* Add Verbose option to reduce noise in output. ([#883](https://github.com/streetsidesoftware/cspell-action/issues/883)) ([6abfb1f](https://github.com/streetsidesoftware/cspell-action/commit/6abfb1f0d70431319bbbd16952a82abe0fde37bc))


### Miscellaneous

* fix spelling complaint ([0ae1614](https://github.com/streetsidesoftware/cspell-action/commit/0ae1614a57ac2f69f186e5664326166860fee6e9))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([db114d2](https://github.com/streetsidesoftware/cspell-action/commit/db114d22d4714fc8f6a4d8e9b95679f24b94ac00))
* Workflow Bot -- Update ALL Dependencies (main) ([#884](https://github.com/streetsidesoftware/cspell-action/issues/884)) ([db114d2](https://github.com/streetsidesoftware/cspell-action/commit/db114d22d4714fc8f6a4d8e9b95679f24b94ac00))

## [2.5.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.4.0...v2.5.0) (2022-08-13)


### Features

* Update CSpell to (6.6.0) ([c1e6998](https://github.com/streetsidesoftware/cspell-action/commit/c1e6998818c150311f6dbd4b936f3836f600b7a7))


### Continuous Integration

* Enabled spell checking of Commit Messages. ([bfa7edf](https://github.com/streetsidesoftware/cspell-action/commit/bfa7edff80e52ef54b819d3c7e2dc88058d06206))
* fix updating tags. ([224fdb7](https://github.com/streetsidesoftware/cspell-action/commit/224fdb784349cc22b8a7bba4a73d2425bb8a2dd0))
* Make sure COMMIT_EDITMSG can be checked. ([9739448](https://github.com/streetsidesoftware/cspell-action/commit/97394484f0b463887c71ca6a1d0c9a656751043d))
* Remove outdated workflows ([9d86025](https://github.com/streetsidesoftware/cspell-action/commit/9d860253d7249b2082b71bddf794156f110d9b87))
* spell check ALL files. ([f6abbde](https://github.com/streetsidesoftware/cspell-action/commit/f6abbde319aa8059fc1f64090a1468c635513960))
* Workflow Bot -- Update ALL Dependencies ([ccb0a5d](https://github.com/streetsidesoftware/cspell-action/commit/ccb0a5d6c2c84dad4e9de2d1ba5976df3bd28a21))
* Workflow Bot -- Update ALL Dependencies (main) ([#863](https://github.com/streetsidesoftware/cspell-action/issues/863)) ([ccb0a5d](https://github.com/streetsidesoftware/cspell-action/commit/ccb0a5d6c2c84dad4e9de2d1ba5976df3bd28a21))


### Miscellaneous

* Update Octokit ([#880](https://github.com/streetsidesoftware/cspell-action/issues/880)) ([0e542bd](https://github.com/streetsidesoftware/cspell-action/commit/0e542bdc88d330cd56650f6e09c7fcae0bb125e3))


### Updates and Bug Fixes

* Update CSpell to (6.6.0) ([fef93ea](https://github.com/streetsidesoftware/cspell-action/commit/fef93ea7347dd7ee82148662b5b7a509bfe7c5b1))
* Update CSpell to (6.6.0) (main) ([#873](https://github.com/streetsidesoftware/cspell-action/issues/873)) ([fef93ea](https://github.com/streetsidesoftware/cspell-action/commit/fef93ea7347dd7ee82148662b5b7a509bfe7c5b1))
* Update CSpell to (6.6.1) ([563c27f](https://github.com/streetsidesoftware/cspell-action/commit/563c27fba6142201da9d368e9560fce31c800aa7))
* Update CSpell to (6.6.1) (main) ([#878](https://github.com/streetsidesoftware/cspell-action/issues/878)) ([563c27f](https://github.com/streetsidesoftware/cspell-action/commit/563c27fba6142201da9d368e9560fce31c800aa7))
* Workflow Bot -- Update ALL Dependencies ([8dd36fc](https://github.com/streetsidesoftware/cspell-action/commit/8dd36fc1c1a51940b45c6dc89f8aa95d8c048ced))
* Workflow Bot -- Update ALL Dependencies ([5a08d6e](https://github.com/streetsidesoftware/cspell-action/commit/5a08d6e8cb54881bc48e5af61e5f770b5c36a4c0))
* Workflow Bot -- Update ALL Dependencies ([5153b39](https://github.com/streetsidesoftware/cspell-action/commit/5153b39ddc21027bc75a1fe2dd36157047953e70))
* Workflow Bot -- Update ALL Dependencies ([d3a00db](https://github.com/streetsidesoftware/cspell-action/commit/d3a00db9e2765b1dae93e141fe7eaf57544ec80d))
* Workflow Bot -- Update ALL Dependencies (main) ([#861](https://github.com/streetsidesoftware/cspell-action/issues/861)) ([d3a00db](https://github.com/streetsidesoftware/cspell-action/commit/d3a00db9e2765b1dae93e141fe7eaf57544ec80d))
* Workflow Bot -- Update ALL Dependencies (main) ([#866](https://github.com/streetsidesoftware/cspell-action/issues/866)) ([dc38572](https://github.com/streetsidesoftware/cspell-action/commit/dc385720ac16482d4c8e8673987e6a8746365c91))
* Workflow Bot -- Update ALL Dependencies (main) ([#867](https://github.com/streetsidesoftware/cspell-action/issues/867)) ([5153b39](https://github.com/streetsidesoftware/cspell-action/commit/5153b39ddc21027bc75a1fe2dd36157047953e70))
* Workflow Bot -- Update ALL Dependencies (main) ([#879](https://github.com/streetsidesoftware/cspell-action/issues/879)) ([5a08d6e](https://github.com/streetsidesoftware/cspell-action/commit/5a08d6e8cb54881bc48e5af61e5f770b5c36a4c0))
* Workflow Bot -- Update ALL Dependencies (main) ([#881](https://github.com/streetsidesoftware/cspell-action/issues/881)) ([8dd36fc](https://github.com/streetsidesoftware/cspell-action/commit/8dd36fc1c1a51940b45c6dc89f8aa95d8c048ced))

## [2.4.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.3.0...v2.4.0) (2022-07-30)


### Features

* Update CSpell to (6.5.0) (main) ([#859](https://github.com/streetsidesoftware/cspell-action/issues/859)) ([5d8ac6a](https://github.com/streetsidesoftware/cspell-action/commit/5d8ac6a51d77964bd22111b2b9adb3fe82c73e43))


### Updates and Bug Fixes

* Update CSpell to (6.5.0) ([5d8ac6a](https://github.com/streetsidesoftware/cspell-action/commit/5d8ac6a51d77964bd22111b2b9adb3fe82c73e43))
* Workflow Bot -- Update ALL Dependencies ([0a8b9ae](https://github.com/streetsidesoftware/cspell-action/commit/0a8b9ae560749f5d236d517a1a3b0f46e3288856))
* Workflow Bot -- Update ALL Dependencies (main) ([#856](https://github.com/streetsidesoftware/cspell-action/issues/856)) ([0a8b9ae](https://github.com/streetsidesoftware/cspell-action/commit/0a8b9ae560749f5d236d517a1a3b0f46e3288856))

## [2.3.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.2.0...v2.3.0) (2022-07-26)


### Features

* Update CSpell to (6.4.0) ([08ea7cd](https://github.com/streetsidesoftware/cspell-action/commit/08ea7cd541a15a43528cca1523a567f0b77e783b))


### Updates and Bug Fixes

* Update CPP dictionary ([#851](https://github.com/streetsidesoftware/cspell-action/issues/851)) ([489b40c](https://github.com/streetsidesoftware/cspell-action/commit/489b40c3a07aecf61777c8b179689bae1aa252f1))
* Update CSpell to (6.4.1) ([b0b9230](https://github.com/streetsidesoftware/cspell-action/commit/b0b92301742e2c845def99435de06c4c507e7e01))
* Update CSpell to (6.4.1) (main) ([#850](https://github.com/streetsidesoftware/cspell-action/issues/850)) ([b0b9230](https://github.com/streetsidesoftware/cspell-action/commit/b0b92301742e2c845def99435de06c4c507e7e01))
* Update CSpell to (6.4.2) ([0959b8e](https://github.com/streetsidesoftware/cspell-action/commit/0959b8e92f5839b423d8f79aaf32b5a24d09eb56))
* Update CSpell to (6.4.2) (main) ([#855](https://github.com/streetsidesoftware/cspell-action/issues/855)) ([0959b8e](https://github.com/streetsidesoftware/cspell-action/commit/0959b8e92f5839b423d8f79aaf32b5a24d09eb56))
* Workflow Bot -- Update ALL Dependencies ([92f5ff7](https://github.com/streetsidesoftware/cspell-action/commit/92f5ff7b704da7d0d75be3e27dfe783297bee874))
* Workflow Bot -- Update ALL Dependencies ([489b40c](https://github.com/streetsidesoftware/cspell-action/commit/489b40c3a07aecf61777c8b179689bae1aa252f1))
* Workflow Bot -- Update ALL Dependencies ([f51f85a](https://github.com/streetsidesoftware/cspell-action/commit/f51f85a6a974f7d7f1bb18bf10f62e3896849358))
* Workflow Bot -- Update ALL Dependencies ([de05955](https://github.com/streetsidesoftware/cspell-action/commit/de05955e36b968966d918fcf157b97c9790e04f3))
* Workflow Bot -- Update ALL Dependencies ([e9a85c2](https://github.com/streetsidesoftware/cspell-action/commit/e9a85c24b9861822b191b91d6aa8cfd9479a18d4))
* Workflow Bot -- Update ALL Dependencies (main) ([#841](https://github.com/streetsidesoftware/cspell-action/issues/841)) ([e9a85c2](https://github.com/streetsidesoftware/cspell-action/commit/e9a85c24b9861822b191b91d6aa8cfd9479a18d4))
* Workflow Bot -- Update ALL Dependencies (main) ([#846](https://github.com/streetsidesoftware/cspell-action/issues/846)) ([de05955](https://github.com/streetsidesoftware/cspell-action/commit/de05955e36b968966d918fcf157b97c9790e04f3))
* Workflow Bot -- Update ALL Dependencies (main) ([#849](https://github.com/streetsidesoftware/cspell-action/issues/849)) ([f51f85a](https://github.com/streetsidesoftware/cspell-action/commit/f51f85a6a974f7d7f1bb18bf10f62e3896849358))
* Workflow Bot -- Update ALL Dependencies (main) ([#852](https://github.com/streetsidesoftware/cspell-action/issues/852)) ([92f5ff7](https://github.com/streetsidesoftware/cspell-action/commit/92f5ff7b704da7d0d75be3e27dfe783297bee874))


### Continuous Integration

* allow manual run of release-please ([19642c8](https://github.com/streetsidesoftware/cspell-action/commit/19642c8b4572f139cc5b895fbd1d6c9fb2825c68))
* Create .release-please-manifest.json ([66f0bf4](https://github.com/streetsidesoftware/cspell-action/commit/66f0bf47578d2774aef22537af90bf41ec82d29e))
* Workflow Bot -- Update ALL Dependencies ([eb1f376](https://github.com/streetsidesoftware/cspell-action/commit/eb1f376fc660accecf4bcab3ded58c3ea8b4c23c))
* Workflow Bot -- Update ALL Dependencies (main) ([#848](https://github.com/streetsidesoftware/cspell-action/issues/848)) ([eb1f376](https://github.com/streetsidesoftware/cspell-action/commit/eb1f376fc660accecf4bcab3ded58c3ea8b4c23c))

## [2.2.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.1.1...v2.2.0) (2022-07-18)


### Features

* Update CSpell to (6.3.0) (main) ([#837](https://github.com/streetsidesoftware/cspell-action/issues/837)) ([c314a67](https://github.com/streetsidesoftware/cspell-action/commit/c314a67511eec7496fd4aac8bc672761b5cbc022))


### Continuous Integration

* Workflow Bot -- Update ALL Dependencies ([3c1c1f7](https://github.com/streetsidesoftware/cspell-action/commit/3c1c1f746f7aeb48233210c92813239c60c3298c))
* Workflow Bot -- Update ALL Dependencies (main) ([#829](https://github.com/streetsidesoftware/cspell-action/issues/829)) ([3c1c1f7](https://github.com/streetsidesoftware/cspell-action/commit/3c1c1f746f7aeb48233210c92813239c60c3298c))


### Updates and Bug Fixes

* Update CSpell to (6.3.0) ([c314a67](https://github.com/streetsidesoftware/cspell-action/commit/c314a67511eec7496fd4aac8bc672761b5cbc022))
* Workflow Bot -- Update ALL Dependencies ([5a49004](https://github.com/streetsidesoftware/cspell-action/commit/5a49004a72ba65110c13d862d81a1f4a67a8278a))
* Workflow Bot -- Update ALL Dependencies ([d14c7a3](https://github.com/streetsidesoftware/cspell-action/commit/d14c7a311ea4e9a3b63a953a35550c8ecee6900f))
* Workflow Bot -- Update ALL Dependencies ([866acaf](https://github.com/streetsidesoftware/cspell-action/commit/866acaf425e7ab19c8c93bd800dc12e1e7fad3ef))
* Workflow Bot -- Update ALL Dependencies (main) ([#825](https://github.com/streetsidesoftware/cspell-action/issues/825)) ([60bd30b](https://github.com/streetsidesoftware/cspell-action/commit/60bd30ba3f0e10e5248fe9ddf347d7b6c55a70fb))
* Workflow Bot -- Update ALL Dependencies (main) ([#832](https://github.com/streetsidesoftware/cspell-action/issues/832)) ([866acaf](https://github.com/streetsidesoftware/cspell-action/commit/866acaf425e7ab19c8c93bd800dc12e1e7fad3ef))
* Workflow Bot -- Update ALL Dependencies (main) ([#834](https://github.com/streetsidesoftware/cspell-action/issues/834)) ([d14c7a3](https://github.com/streetsidesoftware/cspell-action/commit/d14c7a311ea4e9a3b63a953a35550c8ecee6900f))
* Workflow Bot -- Update ALL Dependencies (main) ([#836](https://github.com/streetsidesoftware/cspell-action/issues/836)) ([5a49004](https://github.com/streetsidesoftware/cspell-action/commit/5a49004a72ba65110c13d862d81a1f4a67a8278a))

## [2.1.1](https://github.com/streetsidesoftware/cspell-action/compare/v2.1.0...v2.1.1) (2022-07-08)


### Continuous Integration

* Cleanup name of CSpell Update PR ([#818](https://github.com/streetsidesoftware/cspell-action/issues/818)) ([a8aab2f](https://github.com/streetsidesoftware/cspell-action/commit/a8aab2fec2b219d5add5627525325b2d55d847c8))
* remove unnecessary prepare ([b8805b3](https://github.com/streetsidesoftware/cspell-action/commit/b8805b37c8b71303fcfbf04dfc4da09c3d89a043))
* Update release-please.yml ([289e9b2](https://github.com/streetsidesoftware/cspell-action/commit/289e9b207188d10a492d785a00411ca27544cde7))
* Workflow Bot -- Update ALL Dependencies ([3bdcce3](https://github.com/streetsidesoftware/cspell-action/commit/3bdcce3aa185e7bcf680b347ad059a90086eabeb))
* Workflow Bot -- Update ALL Dependencies (main) ([#819](https://github.com/streetsidesoftware/cspell-action/issues/819)) ([3bdcce3](https://github.com/streetsidesoftware/cspell-action/commit/3bdcce3aa185e7bcf680b347ad059a90086eabeb))


### Updates and Bug Fixes

* Update CSpell to (6.2.3) ([da5b666](https://github.com/streetsidesoftware/cspell-action/commit/da5b6666dc78f08dbcf7c97ba0ac9540437d5290))
* Update CSpell to (6.2.3) (main) ([#821](https://github.com/streetsidesoftware/cspell-action/issues/821)) ([da5b666](https://github.com/streetsidesoftware/cspell-action/commit/da5b6666dc78f08dbcf7c97ba0ac9540437d5290))
* Workflow Bot -- Update ALL Dependencies ([086366b](https://github.com/streetsidesoftware/cspell-action/commit/086366b5a977d49042cdbda90df11c7bac65e995))
* Workflow Bot -- Update ALL Dependencies (main) ([#812](https://github.com/streetsidesoftware/cspell-action/issues/812)) ([086366b](https://github.com/streetsidesoftware/cspell-action/commit/086366b5a977d49042cdbda90df11c7bac65e995))
* Workflow Bot -- Update CSpell (6.2.3) ([3f9f1e6](https://github.com/streetsidesoftware/cspell-action/commit/3f9f1e6e8d04caf4cf31fd26847c3be73724c0d5))
* Workflow Bot -- Update CSpell (6.2.3) (main) ([#813](https://github.com/streetsidesoftware/cspell-action/issues/813)) ([3f9f1e6](https://github.com/streetsidesoftware/cspell-action/commit/3f9f1e6e8d04caf4cf31fd26847c3be73724c0d5))

## [2.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v2.0.1...v2.1.0) (2022-07-08)


### Features

* Update CSpell to 6.2.2 ([#805](https://github.com/streetsidesoftware/cspell-action/issues/805)) ([69fed4f](https://github.com/streetsidesoftware/cspell-action/commit/69fed4fecf4d17f4b4ac76174d727b60ec8a8c62))

### 2.0.2 (2022-06-09)

### 2.0.1 (2022-05-25)

## [2.0.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.6.2...v2.0.0) (2022-05-24)


### ⚠ BREAKING CHANGES

* Upgrade to CSpell 6.0.0 (#738)

### Features

* Upgrade to CSpell 6.0.0 ([#738](https://github.com/streetsidesoftware/cspell-action/issues/738)) ([a53a4d0](https://github.com/streetsidesoftware/cspell-action/commit/a53a4d0b56c1a04523e48dc1e5e33b2b477c8eaf))

### 1.6.2 (2022-05-03)

### [1.6.1](https://github.com/streetsidesoftware/cspell-action/compare/v1.6.0...v1.6.1) (2022-04-01)


### Bug Fixes

* Update to cspell 5.19.1 ([#619](https://github.com/streetsidesoftware/cspell-action/issues/619)) ([df79890](https://github.com/streetsidesoftware/cspell-action/commit/df79890edefc5cc33ce13c9a63f09b76cb16ad62))

## [1.6.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.5.2...v1.6.0) (2022-03-12)

### 1.5.2 (2022-03-12)

### 1.5.1 (2022-02-01)

## [1.5.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.4.0...v1.5.0) (2022-01-26)


### Features

* Update to cspell `5.17.0` ([#558](https://github.com/streetsidesoftware/cspell-action/issues/558)) ([a52446d](https://github.com/streetsidesoftware/cspell-action/commit/a52446d583f8a29b80d6c574ce06fed813fa599b))

## [1.4.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.3.6...v1.4.0) (2022-01-07)


### Features

* Update to CSpell 5.15.1 ([#529](https://github.com/streetsidesoftware/cspell-action/issues/529)) ([046cd66](https://github.com/streetsidesoftware/cspell-action/commit/046cd66b67493d0d5493f84873eea563434ff821))


### Bug Fixes

* Automatically update major version tags when publishing ([#524](https://github.com/streetsidesoftware/cspell-action/issues/524)) ([8d8ff69](https://github.com/streetsidesoftware/cspell-action/commit/8d8ff699865a075ed6a60ab413c070b3b54be534)), closes [#523](https://github.com/streetsidesoftware/cspell-action/issues/523)

### [1.3.6](https://github.com/streetsidesoftware/cspell-action/compare/v1.3.5...v1.3.6) (2022-01-04)

### [1.3.5](https://github.com/streetsidesoftware/cspell-action/compare/v1.3.4...v1.3.5) (2021-11-17)

### [1.3.4](https://github.com/streetsidesoftware/cspell-action/compare/v1.3.3...v1.3.4) (2021-10-06)

### [1.3.3](https://github.com/streetsidesoftware/cspell-action/compare/v1.3.2...v1.3.3) (2021-10-05)

### [1.3.2](https://github.com/streetsidesoftware/cspell-action/compare/v1.3.1...v1.3.2) (2021-09-27)


### Bug Fixes

* Update `cspell` and use the new CSpellReporter ([#380](https://github.com/streetsidesoftware/cspell-action/issues/380)) ([8a67338](https://github.com/streetsidesoftware/cspell-action/commit/8a673383c8bcd7fd4edc79dd38bce70f7adce572))

### [1.3.1](https://github.com/streetsidesoftware/cspell-action/compare/v1.3.0...v1.3.1) (2021-08-31)

## [1.3.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.5...v1.3.0) (2021-08-31)


### Features

* Upgrade to cspell 5.9.0 ([#344](https://github.com/streetsidesoftware/cspell-action/issues/344)) ([f7ac2d8](https://github.com/streetsidesoftware/cspell-action/commit/f7ac2d82e58a17c39af049b83152981464b1c982))

### [1.2.5](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.4...v1.2.5) (2021-06-19)

### [1.2.4](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.3...v1.2.4) (2021-06-11)

### [1.2.3](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.2...v1.2.3) (2021-06-11)

### [1.2.2](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.1...v1.2.2) (2021-06-09)

### [1.2.1](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.0...v1.2.1) (2021-06-07)


### Bug Fixes

* feature: make it possible to check all files ([#216](https://github.com/streetsidesoftware/cspell-action/issues/216)) ([a43683f](https://github.com/streetsidesoftware/cspell-action/commit/a43683ffe734b8e45f68585986f41244a978d41b))

## [1.2.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.0-alpha.2...v1.2.0) (2021-06-04)

## [1.2.0-alpha.2](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.0-alpha.1...v1.2.0-alpha.2) (2021-06-04)

## [1.2.0-alpha.1](https://github.com/streetsidesoftware/cspell-action/compare/v1.2.0-alpha.0...v1.2.0-alpha.1) (2021-06-03)


### Bug Fixes

* Nest action and Yarn zero install to reduce size ([#203](https://github.com/streetsidesoftware/cspell-action/issues/203)) ([4f905c5](https://github.com/streetsidesoftware/cspell-action/commit/4f905c51f2d7d243b151df314bf8bbd84d35b4bc))

## [1.2.0-alpha.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.1.2...v1.2.0-alpha.0) (2021-06-03)


### Features

* Move from WebPack to Yarn 2 Zero Install ([#200](https://github.com/streetsidesoftware/cspell-action/issues/200)) ([021d34d](https://github.com/streetsidesoftware/cspell-action/commit/021d34df13eb0a6cfb7d8ff02f13e49872a88b1a))

### [1.1.2](https://github.com/streetsidesoftware/cspell-action/compare/v1.1.1...v1.1.2) (2021-05-17)

### [1.1.1](https://github.com/streetsidesoftware/cspell-action/compare/v1.1.0...v1.1.1) (2021-02-27)

## [1.1.0](https://github.com/streetsidesoftware/cspell-action/compare/v1.0.4...v1.1.0) (2021-02-25)


### Features

* Upgrade to cspell 5.3 ([#98](https://github.com/streetsidesoftware/cspell-action/issues/98)) ([1d4b687](https://github.com/streetsidesoftware/cspell-action/commit/1d4b687dbd8311bec65ba62d16195997e5b78964))
