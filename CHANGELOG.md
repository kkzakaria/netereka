# Changelog

## [3.1.0](https://github.com/kkzakaria/netereka/compare/v3.0.0...v3.1.0) (2026-12-02)


### Features

* **storefront:** guirlande des fetes qui scintille ([#451](https://github.com/kkzakaria/netereka/issues/451)) ([bd7a470](https://github.com/kkzakaria/netereka/commit/bd7a47047751a30524facc2403804496f73341ba))
* **storefront:** theme des fetes de fin d'annee ([#446](https://github.com/kkzakaria/netereka/issues/446)) ([f720ac4](https://github.com/kkzakaria/netereka/commit/f720ac4a608ee457c89cf52181bb71ce82407c77))


### Bug Fixes

* **auth:** accepter redirect "manual" du transport CIMD, toute connexion MCP échouait ([#459](https://github.com/kkzakaria/netereka/issues/459)) ([de46eff](https://github.com/kkzakaria/netereka/commit/de46effc94843cc3b89fcafd3ce42066e9998761))
* **auth:** repondre une erreur JSON-RPC a un client MCP qui poste sur / ([#462](https://github.com/kkzakaria/netereka/issues/462)) ([46ef612](https://github.com/kkzakaria/netereka/commit/46ef612b2f288b531522af1d8a65517e57977842))
* **storefront:** centrer le message du bandeau des fetes ([#449](https://github.com/kkzakaria/netereka/issues/449)) ([d73f003](https://github.com/kkzakaria/netereka/commit/d73f0032ebcd74da781e2bff2b17970c700c7c71))

## [3.0.0](https://github.com/kkzakaria/netereka/compare/v2.1.0...v3.0.0) (2026-11-22)


### ⚠ BREAKING CHANGES

* **admin:** les outils MCP refusent désormais tout champ qu'ils ne déclarent pas, à la racine comme dans leurs objets imbriqués, au lieu de l'ignorer en silence. Un appelant qui s'appuyait sur cet élagage reçoit un validation_error qui nomme la clé fautive, son niveau, et les champs acceptés à ce niveau. Aucun appel correct ne change de comportement.
* **db:** les outils MCP `create_product_draft`, `update_product` et `update_product_draft` refusent désormais les champs `story`, `tagline`, `highlights`, `feature_blocks` et `faq`. Un appel qui en porte un reçoit une erreur d'outil (`isError: true`) nommant le champ et son remplaçant, là où il recevait auparavant un succès dont le champ avait été silencieusement jeté. Migration : l'accroche, les points forts et les blocs vont dans `description_html` (classes `nk-lead`, `nk-grid`/`nk-card`, `nk-split`), les questions dans `faq_html` (`<div class="nk-faq">`).

### Features

* **admin:** l'agent VOIT ses révisions, sur mobile et sur bureau ([#410](https://github.com/kkzakaria/netereka/issues/410)) ([a688149](https://github.com/kkzakaria/netereka/commit/a6881495442053096777938f1b5d929320e7bf38))
* **admin:** list_banners, pour cesser de deviner l'identifiant d'une bannière ([#380](https://github.com/kkzakaria/netereka/issues/380)) ([4f42150](https://github.com/kkzakaria/netereka/commit/4f421508228b0461a46acd522a495e41056e878f))
* **admin:** set_banner_image, pour que l'agent pose enfin une image de bannière ([#382](https://github.com/kkzakaria/netereka/issues/382)) ([f93b391](https://github.com/kkzakaria/netereka/commit/f93b391f0e2af150bef309a4218b7c44bada207c))
* **admin:** un champ inconnu est refusé, à la racine comme dans les objets imbriqués ([c9c190d](https://github.com/kkzakaria/netereka/commit/c9c190d2e173fa734f6d1bba3e0cd93bf894bda0))
* **admin:** view_image, pour que l'agent REGARDE une image au lieu d'en lire la clé ([#384](https://github.com/kkzakaria/netereka/issues/384)) ([6a05f46](https://github.com/kkzakaria/netereka/commit/6a05f4692c3fbef8cefe8d927718da333eab8af0))
* **admin:** voir une révision avant de l'appliquer — bannière et produit ([#402](https://github.com/kkzakaria/netereka/issues/402)) ([a232f5a](https://github.com/kkzakaria/netereka/commit/a232f5aa8ca527625c7f30f85f60c052094b1bf7))
* **ci:** cf:subdomain emprunte le jeton de wrangler, et le renouvelle ([#406](https://github.com/kkzakaria/netereka/issues/406)) ([52ec795](https://github.com/kkzakaria/netereka/commit/52ec795cfd895d5e29b8599fe178c574d6d55521))
* **ci:** date de compatibilite 2024-12-01 -&gt; 2026-03-24 ([#408](https://github.com/kkzakaria/netereka/issues/408)) ([21b0c93](https://github.com/kkzakaria/netereka/commit/21b0c93ea41f794a29cac22280f75ed63294ed92))
* **ci:** observer une version avant qu'elle n'atteigne personne ([#404](https://github.com/kkzakaria/netereka/issues/404)) ([9ccc365](https://github.com/kkzakaria/netereka/commit/9ccc3651938fa386ec598257fa3db5b3a1280348))
* **db:** un garde-fou de dérive entre ce que le code suppose et ce qui existe ([#389](https://github.com/kkzakaria/netereka/issues/389)) ([612d86a](https://github.com/kkzakaria/netereka/commit/612d86a70e128981b0a1e41d14e61b45f6b8ff6b))
* **storefront:** la diapositive du hero accueille une composition libre ([#387](https://github.com/kkzakaria/netereka/issues/387)) ([f7f639a](https://github.com/kkzakaria/netereka/commit/f7f639a36a56ef9632e8f8c11ed80c9924d68c0c))


### Bug Fixes

* **admin:** épingler le carrousel de l'aperçu, sinon la photo n'est pas reproductible ([#421](https://github.com/kkzakaria/netereka/issues/421)) ([5918fa5](https://github.com/kkzakaria/netereka/commit/5918fa5dda66c6c9a0e7cc21a54f0c349ae93cf2))
* **admin:** l'AVIF cessait d'être stocké, servi et demandé ([#375](https://github.com/kkzakaria/netereka/issues/375)) ([c852f33](https://github.com/kkzakaria/netereka/commit/c852f33ff24dfbd7bdcc3092e2d5ba64606dc45f))
* **admin:** les trois dernières portes qui acceptaient l'AVIF ([#390](https://github.com/kkzakaria/netereka/issues/390)) ([0cc2e7a](https://github.com/kkzakaria/netereka/commit/0cc2e7aed8ec09a5e0075a8f1055e9f93564c232))
* **admin:** un 429 de xAI relaie sa cause au lieu de l'inventer ([#373](https://github.com/kkzakaria/netereka/issues/373)) ([2c0319c](https://github.com/kkzakaria/netereka/commit/2c0319ce37a2621fa81ab0c78f716dfafb112f93))
* **admin:** waitForSelector est un objet, pas une chaîne — apercu_revision rendait 400 ([#418](https://github.com/kkzakaria/netereka/issues/418)) ([224157c](https://github.com/kkzakaria/netereka/commit/224157c1485dae4264e1313ed14a1f5baa502f8c))
* **db:** audit_log pointait sa clé étrangère vers une table vide ([#367](https://github.com/kkzakaria/netereka/issues/367)) ([582f6d9](https://github.com/kkzakaria/netereka/commit/582f6d9611e28e60edb62a8246da90c09c39eec0))
* **deps:** fast-uri 3.1.7 → 3.1.8, la seule des quatorze alertes qui se corrige ([#395](https://github.com/kkzakaria/netereka/issues/395)) ([8e33b35](https://github.com/kkzakaria/netereka/commit/8e33b350387f5177319edb3514f98699fe7dc865))
* **deps:** opennext 1.20.7 -&gt; 1.20.18, seule version a savoir executer Next 16.4 ([#440](https://github.com/kkzakaria/netereka/issues/440)) ([894c4c4](https://github.com/kkzakaria/netereka/commit/894c4c4aa30ee0173eab915896e559da5b98e728))


### Refactoring

* **db:** les quatre colonnes Story quittent le code (contrat, 1/2) ([#358](https://github.com/kkzakaria/netereka/issues/358)) ([6eaa752](https://github.com/kkzakaria/netereka/commit/6eaa7524aaad8b064c65f99a5021a4830da959b8))
* **db:** phase de contraction — quatre colonnes et trois tables partent ([#361](https://github.com/kkzakaria/netereka/issues/361)) ([6a0901d](https://github.com/kkzakaria/netereka/commit/6a0901d6d877cf56fbbaf8d07dd13021fdb15e97))
* **whatsapp:** migrate admin config form to React Hook Form + Zod with fieldErrors ([#273](https://github.com/kkzakaria/netereka/issues/273)) ([eada7b4](https://github.com/kkzakaria/netereka/commit/eada7b4cf0635cdf43d995768709a6b5364e3364))


### Documentation

* **admin:** les outils d'images ANNONCENT leurs règles de format ([#398](https://github.com/kkzakaria/netereka/issues/398)) ([5319e29](https://github.com/kkzakaria/netereka/commit/5319e29ba0275c0740a5c5d4ae6cb7f900841f01))

## [2.1.0](https://github.com/kkzakaria/netereka/compare/v2.0.0...v2.1.0) (2026-10-02)


### Features

* **admin:** les outils MCP atteignent les fiches publiées via révision ([7c49715](https://github.com/kkzakaria/netereka/commit/7c497158b5994612db7fd235a289eabdd87f057e))
* **admin:** modèle de révision pour l'écriture MCP sur le contenu publié ([c9b455d](https://github.com/kkzakaria/netereka/commit/c9b455d32b5842e3147eb90e58ee4f539e76a0a6))
* **admin:** outils MCP d'images, et un plafond de dépense qui borne vraiment (lot B, phase 4) ([#356](https://github.com/kkzakaria/netereka/issues/356)) ([0cf7bb8](https://github.com/kkzakaria/netereka/commit/0cf7bb8801b0f3a3ecfcb2401b2ef1f260e332ba))
* **admin:** outils MCP pour les bannières, retrait sous validation explicite ([2f58149](https://github.com/kkzakaria/netereka/commit/2f58149f109d0d899c51456e7d7a3299ac5f1030))
* **admin:** remise en ligne d'une fiche sous validation (reactivate_product) ([#349](https://github.com/kkzakaria/netereka/issues/349)) ([fbae77f](https://github.com/kkzakaria/netereka/commit/fbae77f7619942a6289d5b3cfe4fc9f17c469361))
* **admin:** retrait de contenu sous validation saisie ([3d1eff2](https://github.com/kkzakaria/netereka/commit/3d1eff22751b130d42cb9e469e1ed0f892c27261))
* **auth:** migrer vers better-auth 1.7, MCP en CIMD uniquement ([f017283](https://github.com/kkzakaria/netereka/commit/f017283992a0f55be3e25781f65f61e2018489db)), closes [#323](https://github.com/kkzakaria/netereka/issues/323)


### Bug Fixes

* **auth:** servir le JWKS en mémoire pour /api/mcp ([67390f0](https://github.com/kkzakaria/netereka/commit/67390f036851e31016035d38b2cc3a9462cec1b5))

## [2.0.0](https://github.com/kkzakaria/netereka/compare/v1.17.0...v2.0.0) (2026-09-20)


### ⚠ BREAKING CHANGES

* le contrat MCP des produits remplace le champ `story` par `faq_html`. Un client qui envoie encore `story` reçoit un succès et son champ est ignoré. Les règles de rédaction exposées par l'outil décrivent le nouveau champ.

### Features

* contenu libre pour les fiches produit et les bannières (phase 2) ([83a9d79](https://github.com/kkzakaria/netereka/commit/83a9d791ff848d86b964ee892a0b176636f7a589))
* **storefront:** contenu libre pour le hero et la fiche produit (lot A, phase 1) ([#309](https://github.com/kkzakaria/netereka/issues/309)) ([13823fd](https://github.com/kkzakaria/netereka/commit/13823fd3f57594fa6671525524f44483d2e3c719))

## [1.17.0](https://github.com/kkzakaria/netereka/compare/v1.16.0...v1.17.0) (2026-09-12)


### Features

* **admin:** remote MCP server for AI-driven product drafts ([#282](https://github.com/kkzakaria/netereka/issues/282)) ([9f07bab](https://github.com/kkzakaria/netereka/commit/9f07babe73c4bc9effea4d894fe8b283b393a08c))


### Bug Fixes

* **admin:** raise product-wizard step-variants buttons to the 44px touch target ([#269](https://github.com/kkzakaria/netereka/issues/269)) ([c0b1ddd](https://github.com/kkzakaria/netereka/commit/c0b1ddd33cc48c9ae38afae3b55abe211be2286f))
* **storefront:** 44px touch targets sur la barre d'actions de la ProductCard ([#270](https://github.com/kkzakaria/netereka/issues/270)) ([053055a](https://github.com/kkzakaria/netereka/commit/053055abe5bccbca86101f791fe998904c172843))
* **storefront:** route descriptions on their real format, not description_type ([#268](https://github.com/kkzakaria/netereka/issues/268)) ([8944129](https://github.com/kkzakaria/netereka/commit/89441296a28bd0d9265bf75c8e16967339c0bb38)), closes [#145](https://github.com/kkzakaria/netereka/issues/145)


### Refactoring

* **admin:** migrate products-ai server action to Drizzle ORM ([#272](https://github.com/kkzakaria/netereka/issues/272)) ([57e4260](https://github.com/kkzakaria/netereka/commit/57e4260b03993c22853d8aaceb577a608ceca310))


### Documentation

* fix markdownlint and typography issues in plan files ([#271](https://github.com/kkzakaria/netereka/issues/271)) ([05128f3](https://github.com/kkzakaria/netereka/commit/05128f36b7e9ca5827021dced091516b909fd8aa)), closes [#148](https://github.com/kkzakaria/netereka/issues/148)

## [1.16.0](https://github.com/kkzakaria/netereka/compare/v1.15.0...v1.16.0) (2026-07-30)


### Features

* **storefront:** enforce the CSP directives that cost no caching ([#263](https://github.com/kkzakaria/netereka/issues/263)) ([c228a61](https://github.com/kkzakaria/netereka/commit/c228a611d4b9750961cd62040f97e85863bc2ff7))


### Bug Fixes

* **auth:** harden authentication configuration (lot 1/8) ([#252](https://github.com/kkzakaria/netereka/issues/252)) ([a88900d](https://github.com/kkzakaria/netereka/commit/a88900d943d2f49e7a02cd574297a69ca725aae2))
* **auth:** tighten the authorization boundary (lot 2/8) ([#255](https://github.com/kkzakaria/netereka/issues/255)) ([7cc23ad](https://github.com/kkzakaria/netereka/commit/7cc23ad419d8f0ce86772c3df5bbcb40e42928ab))
* **storefront:** harden the order pipeline (lot 3/8) ([#257](https://github.com/kkzakaria/netereka/issues/257)) ([606ae38](https://github.com/kkzakaria/netereka/commit/606ae38ba5f67ad33b43a33651e92c4d526236bc))
* **storefront:** harden the description sanitizer and add a CSP (lot 4/8) ([#259](https://github.com/kkzakaria/netereka/issues/259)) ([d1b6868](https://github.com/kkzakaria/netereka/commit/d1b686845f4e79fb7a18cd1041100fceb6a57f41))
* **whatsapp:** make the bot inherit the storefront's order guarantees (lot 5/8) ([#265](https://github.com/kkzakaria/netereka/issues/265)) ([bf42007](https://github.com/kkzakaria/netereka/commit/bf42007ea128767e4f85101360e22aae8c84f171))

## [1.15.0](https://github.com/kkzakaria/netereka/compare/v1.14.0...v1.15.0) (2026-07-04)


### Features

* **seo:** on-page category content, product meta, internal linking + GBP kit ([#247](https://github.com/kkzakaria/netereka/issues/247)) ([b755108](https://github.com/kkzakaria/netereka/commit/b75510862f97fdfd0c76228cc49b139c74c03687))


### Bug Fixes

* remediate security audit findings — WhatsApp bypasses, stored XSS, inventory denial ([#246](https://github.com/kkzakaria/netereka/issues/246)) ([0185b16](https://github.com/kkzakaria/netereka/commit/0185b16a0bce0abacb6596778ab67a4dd698668d))

## [1.14.0](https://github.com/kkzakaria/netereka/compare/v1.13.0...v1.14.0) (2026-06-21)


### Features

* **seo:** add #retours anchor to CGV for Merchant Center return policy URL ([#237](https://github.com/kkzakaria/netereka/issues/237)) ([be2493e](https://github.com/kkzakaria/netereka/commit/be2493e1aa1071a846ac979fa97783a4c93ebedd))
* **seo:** enrich Product schema with shippingRate, return policy & ratings ([#243](https://github.com/kkzakaria/netereka/issues/243)) ([e9d53b7](https://github.com/kkzakaria/netereka/commit/e9d53b721a857b8ce4f91666e93e5035d4f2bb09))
* **seo:** Google Merchant Center product feed at /feed.xml ([#232](https://github.com/kkzakaria/netereka/issues/232)) ([cb11427](https://github.com/kkzakaria/netereka/commit/cb114270e938eeb382a0c04e62c47263fcad82f9))


### Bug Fixes

* **ci:** select most-recent deployment when resolving canary to promote ([#227](https://github.com/kkzakaria/netereka/issues/227)) ([531cc86](https://github.com/kkzakaria/netereka/commit/531cc86b9da7ba0889a453c1f9f81ff74f8fcde3))
* **seo:** add CORS headers to /feed.xml for Merchant Center URL validation ([#239](https://github.com/kkzakaria/netereka/issues/239)) ([0e223a6](https://github.com/kkzakaria/netereka/commit/0e223a60e2474ef7d7155a261d552d913a45dae7))
* **seo:** include products & categories in sitemap (catalogue invisible to Google) ([#229](https://github.com/kkzakaria/netereka/issues/229)) ([afee8d8](https://github.com/kkzakaria/netereka/commit/afee8d8b08690a341d15d6240741a07a91dc3399))
* **storefront:** revert proxy.ts to middleware.ts for Cloudflare compatibility ([#222](https://github.com/kkzakaria/netereka/issues/222)) ([3b90edc](https://github.com/kkzakaria/netereka/commit/3b90edceb8be1f1c88a8dc67ef2e079a9d03ab16))


### Performance

* **seo:** reduce /feed.xml cache to 10min for fresher Merchant Center data ([#241](https://github.com/kkzakaria/netereka/issues/241)) ([897e55b](https://github.com/kkzakaria/netereka/commit/897e55b11bd513f4721a001c0e6f450cdee0b6d9))
* **storefront:** reduce initial homepage cards to lower mobile LCP ([#225](https://github.com/kkzakaria/netereka/issues/225)) ([790655d](https://github.com/kkzakaria/netereka/commit/790655ddfa99e5467f992f1ad78e9eb8348c35a5))


### Documentation

* **db:** make Drizzle the standard for all DB access ([#233](https://github.com/kkzakaria/netereka/issues/233)) ([d1cd07a](https://github.com/kkzakaria/netereka/commit/d1cd07a88a444f5f0a899ad1b701c424d33237ad))

## [1.13.0](https://github.com/kkzakaria/netereka/compare/v1.12.0...v1.13.0) (2026-05-24)


### Features

* **storefront:** fix "Charger plus" button to append products instead of paginating ([#218](https://github.com/kkzakaria/netereka/issues/218)) ([6106c19](https://github.com/kkzakaria/netereka/commit/6106c19faad9a16e13106f7f8971cf8c1ddeb377))


### Bug Fixes

* **storefront:** resolve Next.js 16 dev warnings ([#221](https://github.com/kkzakaria/netereka/issues/221)) ([7bf1b94](https://github.com/kkzakaria/netereka/commit/7bf1b9489e78048a72dc82c87508307404bea1c5))

## [1.12.0](https://github.com/kkzakaria/netereka/compare/v1.11.0...v1.12.0) (2026-05-09)


### Features

* **admin:** vision-based watermark filter on Brave candidates ([#211](https://github.com/kkzakaria/netereka/issues/211)) ([8d33a8f](https://github.com/kkzakaria/netereka/commit/8d33a8fd8277f481fa615d8b4cbb29a8eb5b9076))


### Bug Fixes

* **admin:** remove example chips from AI product creation prompt ([#215](https://github.com/kkzakaria/netereka/issues/215)) ([a054ce5](https://github.com/kkzakaria/netereka/commit/a054ce5c28b1b5324cb6c95c5f8a76ab6cd1de7e))

## [1.11.0](https://github.com/kkzakaria/netereka/compare/v1.10.0...v1.11.0) (2026-05-04)


### Features

* **admin:** give Claude an image_search tool (Brave) for product creation ([#209](https://github.com/kkzakaria/netereka/issues/209)) ([a93ed48](https://github.com/kkzakaria/netereka/commit/a93ed486f4120a22ef21663fa86a09a7a52eb4a2))


### Bug Fixes

* **admin:** constrain AI product output via strict JSON Schema ([#201](https://github.com/kkzakaria/netereka/issues/201)) ([dd52000](https://github.com/kkzakaria/netereka/commit/dd52000cadd634960c736e3e303d2d11605234c6))
* **admin:** drop oneOf in submit_product schema (Anthropic constraint) ([#203](https://github.com/kkzakaria/netereka/issues/203)) ([0c4b644](https://github.com/kkzakaria/netereka/commit/0c4b6441e3965b82845fc27004087f4715f644fa))
* **admin:** log Zod issues when AI product output fails validation ([#198](https://github.com/kkzakaria/netereka/issues/198)) ([3b6e879](https://github.com/kkzakaria/netereka/commit/3b6e8798f1e34b41f43d04831d54eee4aacd3a8f))
* **admin:** stop AI from hallucinating image URLs ([#207](https://github.com/kkzakaria/netereka/issues/207)) ([411834b](https://github.com/kkzakaria/netereka/commit/411834bac2af08fa7a4d7230aeae313243b9fa77))
* **admin:** unblock AI image preview + import (Referer / UA / diagnostics) ([#205](https://github.com/kkzakaria/netereka/issues/205)) ([aa9e1a2](https://github.com/kkzakaria/netereka/commit/aa9e1a25ee887aa8d7458b1c65f74bbe8eeb42b0))

## [1.10.0](https://github.com/kkzakaria/netereka/compare/v1.9.0...v1.10.0) (2026-04-25)


### Features

* **admin:** group sidebar into 3 sections + domain icons ([#196](https://github.com/kkzakaria/netereka/issues/196)) ([403d51f](https://github.com/kkzakaria/netereka/commit/403d51fda483a9023392f675bdca53aeb8214f72))
* **admin:** move AI config from env vars to admin settings ([#193](https://github.com/kkzakaria/netereka/issues/193)) ([b27ca98](https://github.com/kkzakaria/netereka/commit/b27ca983c30cf8b470681d4e4b30a81184005741))

## [1.9.0](https://github.com/kkzakaria/netereka/compare/v1.8.0...v1.9.0) (2026-04-19)


### Features

* **admin:** AI-powered product creation ([#186](https://github.com/kkzakaria/netereka/issues/186)) ([da68ef0](https://github.com/kkzakaria/netereka/commit/da68ef042713fca0d443f16a6e684ce0c1daedfd))
* **storefront:** restore Description + Caractéristiques tabs ([#183](https://github.com/kkzakaria/netereka/issues/183)) ([d8a2df8](https://github.com/kkzakaria/netereka/commit/d8a2df8f3ff919734d2a5397dc4ec70d78dff733))

## [1.8.0](https://github.com/kkzakaria/netereka/compare/v1.7.2...v1.8.0) (2026-04-18)


### Features

* **storefront:** Apple-like Product Story template ([#177](https://github.com/kkzakaria/netereka/issues/177)) ([0884eb4](https://github.com/kkzakaria/netereka/commit/0884eb4d375afa878881a7b2061f3e4b96855b59))

## [1.7.2](https://github.com/kkzakaria/netereka/compare/v1.7.1...v1.7.2) (2026-04-16)


### Bug Fixes

* **storefront:** redesign product card mobile actions to prevent overflow ([#172](https://github.com/kkzakaria/netereka/issues/172)) ([0f5fd35](https://github.com/kkzakaria/netereka/commit/0f5fd3521aab818144392b03a2a97ffa356f3221))

## [1.7.1](https://github.com/kkzakaria/netereka/compare/v1.7.0...v1.7.1) (2026-04-16)


### Documentation

* **claude:** capture release pipeline operational lessons ([#167](https://github.com/kkzakaria/netereka/issues/167)) ([10da99c](https://github.com/kkzakaria/netereka/commit/10da99c0a3432f8e97a1e04548ad913df7be448b))

## [1.7.0](https://github.com/kkzakaria/netereka/compare/v1.6.0...v1.7.0) (2026-04-16)

Accumulation de 2 mois de développement depuis `v1.6.0` (2026-02-24) : 82 commits regroupés en une seule release. Les sections ci-dessous thématisent le travail ; la liste exhaustive originale reste accessible via le `git log v1.6.0..v1.7.0`.

### 🚀 Major features

- **WhatsApp Commerce (Phase 1)** — Worker dédié Cloudflare, bot conversationnel avec LLM, catalogue navigable, session utilisateur ([#144](https://github.com/kkzakaria/netereka/issues/144))
- **WhatsApp Storefront integration** — boutons "Commander sur WhatsApp" sur produits et panier ([#148](https://github.com/kkzakaria/netereka/issues/148))
- **WhatsApp admin dashboard** — configuration API, masquage des secrets, métriques ([#148](https://github.com/kkzakaria/netereka/issues/148))
- **Admin product wizard** — création guidée avec cascade catégories, auto-slug, auto-SKU, éditeur HTML/CSS ([#133](https://github.com/kkzakaria/netereka/issues/133), [#134](https://github.com/kkzakaria/netereka/issues/134), [#135](https://github.com/kkzakaria/netereka/issues/135), [#136](https://github.com/kkzakaria/netereka/issues/136))
- **Store locations** — admin CRUD + icône map dynamique dans le header ([#140](https://github.com/kkzakaria/netereka/issues/140), [#141](https://github.com/kkzakaria/netereka/issues/141))
- **AI-powered product creation** (ajouté puis retiré) — itération produite puis supprimée au profit du wizard manuel guidé ([#73](https://github.com/kkzakaria/netereka/issues/73), [#81](https://github.com/kkzakaria/netereka/issues/81), [#95](https://github.com/kkzakaria/netereka/issues/95))

### 🔧 Infrastructure — Release Pipeline Refonte

Refonte complète du pipeline de déploiement :

- **Cloudflare Versions canary 10/90** — chaque merge déploie à 10% du trafic, promote manuelle via workflow pour passer à 100%, rollback instantané ([#156](https://github.com/kkzakaria/netereka/issues/156))
- **release-please + Conventional Commits** — versioning SemVer auto, CHANGELOG auto, enforcement commit-msg Husky ([#155](https://github.com/kkzakaria/netereka/issues/155), [#156](https://github.com/kkzakaria/netereka/issues/156))
- **Migration safety lint** — bloque `DROP COLUMN / RENAME COLUMN / ALTER NOT NULL sans DEFAULT` dans les migrations Drizzle, bypass marker documenté ([#155](https://github.com/kkzakaria/netereka/issues/155))
- **WhatsApp Worker CD** — workflow séparé path-filtered, smoke check post-deploy ([#158](https://github.com/kkzakaria/netereka/issues/158))
- **Documentation** — `docs/RELEASE_PIPELINE.md` (388 lignes, 5 runbooks, troubleshooting) ([#158](https://github.com/kkzakaria/netereka/issues/158))

### ✨ Features

#### Authentification
- Email OTP pour vérification sign-up et reset password ([#107](https://github.com/kkzakaria/netereka/issues/107))
- Migration better-auth admin plugin avec rôle agent ([#124](https://github.com/kkzakaria/netereka/issues/124))
- Configuration email : `noreply@` pour OTP, `commandes@` pour commandes ([28d656d](https://github.com/kkzakaria/netereka/commit/28d656deb13c209208dab5a281cc72e92fa4609b))
- Apple sign-in masqué en attendant la config ([2866ef3](https://github.com/kkzakaria/netereka/commit/2866ef35dcaebc529c80bf47b85a32b46531137f), [48d4fcb](https://github.com/kkzakaria/netereka/commit/48d4fcb8ad24b2891cf01e9e3b739d966a42f0fe))

#### Admin UX
- Éditeur riche avec listes à puces et insertion d'images ([#131](https://github.com/kkzakaria/netereka/issues/131))
- Banners : drag-and-drop reordering, auto-assignment du display_order ([#122](https://github.com/kkzakaria/netereka/issues/122), [#123](https://github.com/kkzakaria/netereka/issues/123))

#### Storefront
- Boutons cart/wishlist sur product-card ([#118](https://github.com/kkzakaria/netereka/issues/118))
- Wishlist button pour users non authentifiés avec dialog auth ([#119](https://github.com/kkzakaria/netereka/issues/119), [#120](https://github.com/kkzakaria/netereka/issues/120))
- Slider dual-handle pour filtre prix ([#112](https://github.com/kkzakaria/netereka/issues/112))
- Filtre marques avec expand + recherche inline ([#111](https://github.com/kkzakaria/netereka/issues/111))
- Subcategories comme filtre sur pages catégories ([#116](https://github.com/kkzakaria/netereka/issues/116))

#### Images / Performance
- **Cloudflare Image Resizing** — fix LCP ([#97](https://github.com/kkzakaria/netereka/issues/97), [#99](https://github.com/kkzakaria/netereka/issues/99))
- Security headers HTTP via `next.config.ts` ([#100](https://github.com/kkzakaria/netereka/issues/100))

### 🐛 Bug Fixes

#### Admin / Editor (série de fixes UX)
- Dimensions éditeur, preview HTML dans sheet ([#137](https://github.com/kkzakaria/netereka/issues/137))
- Dialog vide detection, width HTML editor ([98e6c83](https://github.com/kkzakaria/netereka/commit/98e6c83e04f5ee80c13e1d73408caa6be30b1f6f), [82e5956](https://github.com/kkzakaria/netereka/commit/82e59564d9cc33d676f0fa99957dc4736e4827ef), [fe15e2b](https://github.com/kkzakaria/netereka/commit/fe15e2b4579262fb75c77ba931f685b7237dded8))
- Width adaptative, min 400px / max 800px ([78fe920](https://github.com/kkzakaria/netereka/commit/78fe920872ed9e2d34d0ed5a14d965ca0a6d33e2), [12a3b1a](https://github.com/kkzakaria/netereka/commit/12a3b1aa6e0a98fa4f96d3d8ad678c47851b0257))
- Hydration mismatches DescriptionEditor + RichTextEditor ([05e047f](https://github.com/kkzakaria/netereka/commit/05e047f7bf5a84c7d55f30445c0cc761b422397e), [#132](https://github.com/kkzakaria/netereka/issues/132))
- SectionNav highlight + scroll-spy ([#94](https://github.com/kkzakaria/netereka/issues/94), [9f4c39d](https://github.com/kkzakaria/netereka/commit/9f4c39d0ef457492eb3aa80e053edb09b3c3d5b9))
- Radix Switch bubble inputs scroll bug ([#93](https://github.com/kkzakaria/netereka/issues/93))

#### Release Pipeline (hotfix post-refonte)
- `deploy.yml` sort deployments desc + `deploy-whatsapp.yml` OPEN_NEXT_DEPLOY=1 ([#160](https://github.com/kkzakaria/netereka/issues/160))

#### Security / Dependencies
- Résolution de 27 vulnérabilités npm ([#138](https://github.com/kkzakaria/netereka/issues/138))

#### LCP / Images
- Preload header simple pour bypass CF Early Hints ([#128](https://github.com/kkzakaria/netereka/issues/128))
- Image loader : width dans dev URLs + script `db:sync` ([#110](https://github.com/kkzakaria/netereka/issues/110))
- Revert bypass http/https accidentel ([#109](https://github.com/kkzakaria/netereka/issues/109))

#### Category / Filters
- Hide category filter sur pages catégories ([#115](https://github.com/kkzakaria/netereka/issues/115))
- Remove subcategory filter + grid ([#113](https://github.com/kkzakaria/netereka/issues/113), [#117](https://github.com/kkzakaria/netereka/issues/117))

#### Divers
- Email : failure quand `RESEND_API_KEY` absent ([8b0df04](https://github.com/kkzakaria/netereka/commit/8b0df04ad456158bb4184b6d4e0ebb900173f9a3))
- Avatar OAuth : `unoptimized` dans header ([#108](https://github.com/kkzakaria/netereka/issues/108))
- Deploy R2 binding pour OpenNext incremental cache ([#139](https://github.com/kkzakaria/netereka/issues/139))
- Auth review issues : error handling, logging, schemas ([cee9e38](https://github.com/kkzakaria/netereka/commit/cee9e38e7854d6264d3acccca1a8797675a7ff8b))

### 📚 Documentation

- `docs/RELEASE_PIPELINE.md` — référence complète du pipeline (concepts, 6 workflows, 5 runbooks, troubleshooting, évolution vers staging)
- `CLAUDE.md` — section "Release Pipeline" avec mental model + pointeur
- Session learnings WhatsApp integration + common gotchas ([#152](https://github.com/kkzakaria/netereka/issues/152))

### 🔨 Chore

- Align release-please manifest with actual project version (1.0.0 → 1.6.0) ([#163](https://github.com/kkzakaria/netereka/issues/163))
