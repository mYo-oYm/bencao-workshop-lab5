# The Apothecary Workshop · 本草工坊

A bilingual, gesture-controlled herbal craft game made for **Lab 5: Machine Learning + Biomimicry**.

- **Live Dokploy site:** https://vcm-55922.vm.duke.edu/
- **Repository:** https://github.com/mYo-oYm/bencao-workshop-lab5
- **Cybernetic loop:** [PDF](docs/Lab5_Cybernetic_Loop.pdf) · [PNG](docs/Lab5_Cybernetic_Loop.png) · [editable Excalidraw](docs/Lab5_Cybernetic_Loop.excalidraw)
- **Author:** Ye Ma

## Play

Open the live HTTPS site, select EN / 中文, and click **Enable camera & enter**. Camera permission is requested only then. Choose one of three historical recipe cards; select its herbs, grind, prepare a decoction or water pills, fold a paper parcel, and store it.

| Learned gesture | Game response |
| --- | --- |
| Pinch | Aim with the palm; pinch thumb and index finger for about half a second to select. Open those fingers before selecting again. Pinch a highlighted paper corner and move inward to fold it. |
| Fist | Move up/down or in circles to grind. The pestle follows vertical movement; holding still does not grind. |
| Pour | Tilt the hand to pour water or moisten powder; return upright to stop. |
| Roll | Move both hands gently to form pills once moisture is in the green band. |
| Open palm | At a comfortable hand position, move slightly up for more water/heat or down for less. Hold to keep the level; relax and reopen to re-anchor. |

The camera guide maps a small central hand area to the usable screen. Leaving the camera view pauses interaction. **Leave workshop** or Escape closes the camera. Recipe tabs, language selection and enabled next-step controls also accept clicks. Paper corners also accept mouse/touch drags; incomplete folds return without advancing. Overfilled water has a **Drain excess water** recovery control.

Each recipe retains its own progress during the session. Language changes preserve progress and the camera. Stored parcels and language choice use localStorage; unfinished work is not saved across reloads. Video is processed locally, without recording or uploading.

## Biological inspiration and feedback

The design takes **human sensorimotor correction** and **homeostatic negative feedback** as its biological analogies. A person performs a movement, sees its result, compares it with an intended outcome and corrects the next movement. In the cooking stage, the player watches the virtual temperature and green target band, then reduces or increases heat. Temperature responds gradually, giving the player feedback to act on.

This is a human-in-the-loop control analogy rather than a claim to simulate physiology, reproduce a nervous system, or establish medicinal efficacy. Traditional craft supplies the setting; biological feedback supplies the interaction structure. The exported classifier stays fixed during play: changing a gesture changes predictions and game state, not the trained weights.

Reference for negative-feedback regulation: [OpenStax, Homeostasis](https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis).

## Machine-learning pipeline

The author recorded hand-image examples and trained an **image model in the official Teachable Machine website**, then exported TensorFlow.js files. The current pinned release is `official-20261203-e73ed69f`.

| Class | Recorded examples |
| --- | ---: |
| pinch | 494 |
| fist | 415 |
| pour | 231 |
| roll | 214 |
| palm | 205 |
| **Total** | **1,559** |

The original `model.json`, `metadata.json`, `weights.bin`, and provenance are in `public/models/gestures/official-20261203-e73ed69f/`. The exact label order and weights hash are pinned in `src/gesture-release.js`. This release has **five learned classes**. No-hand detection and uncertainty provide pause behavior; there is no trained idle class.

- TensorFlow.js + `@teachablemachine/image`: gesture categories from the photo-trained model.
- MediaPipe hand landmarks: palm position, movement, tilt and thumb/index release geometry. These signals supplement the classifier; they do not replace it with a different learned gesture model.
- p5.js: mirrored camera display and landmark feedback.
- JavaScript state machine: recipe checks and craft progression.
- SVG/CSS: tool, pouring, rolling and paper-folding feedback.

Older helper functions retained in `src/gesture-model.js` support label-validation/ZIP tests; the player loads the pinned model only through `src/gesture-runtime.js`. No training interface, old gesture models or herb classifier is included in this player build. Raw training photographs are not needed to run the exported model and are not included.

## Run locally

Tested with **Node.js 24**, npm, and Chrome on macOS.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5189/ and allow the camera after clicking the entry button. The source uses Vite modules, so use the development server rather than opening the source index.html directly in Live Server or file://.

```sh
npm test
npm run build
npm run preview -- --port 5190
```

The built `dist/` folder is static and can be served without a Node backend. `python3 scripts/package-dokploy.py` prepares a ZIP for Dokploy's Drop provider. Deploy with **Static**, build root `/`, container port **80**, and a valid HTTPS certificate. See [deployment notes](deployment/README.md).

## Build and test evidence

The original project passed 21 unit tests and seven browser checks, including complete decoction/pill routes, water-level recovery, paper folding, independent recipe progress and bilingual layouts. The public deployment also passed the actual pinned-model/camera-pipeline smoke test, asset checks and 320–1440 px layout checks. Reports are in `docs/` and `deployment/live-verification.json`.

Automated control tests use scripted gesture scores and landmarks; the production smoke test uses the real model with a synthetic webcam. These verify software behavior, **not independent human gesture-recognition accuracy**. The browser scripts currently use the macOS Chrome path and a development fixture at `/tmp/bencao-hands.y4m` (derived from MediaPipe's public right_hands.jpg). Those optional browser checks require that fixture and the relevant preview servers; it is not needed to run the game. `npm test` runs without it.

## Recipe and asset sources

The fictional shop supplies prepared ingredients. Quantities, heat, times and scoring are game values; this project is not a guide to prescribing, identifying or taking medicine.

- [Sang Ju Yin / 桑菊饮, HKBU F00009](https://sys01.lib.hkbu.edu.hk/cmed/cmfid/detail.php?id=F00009), *Wen Bing Tiao Bian*: supplied apricot-seed pieces are lightly crushed; mint is added late.
- [Suan Zao Ren Tang / 酸枣仁汤, HKBU F00097](https://sys01.lib.hkbu.edu.hk/cmed/cmfid/detail.php?id=F00097), *Jin Gui Yao Lue*: supplied prepared sour jujube seeds are cracked before decoction.
- [Baohe Wan / 保和丸, HKBU F00176](https://sys01.lib.hkbu.edu.hk/cmed/cmfid/detail.php?id=F00176), *Dan Xi Xin Fa*: the recorded powder/water-pill method informs the rolling route.
- [Hong Kong CMRO, Preparing Herbal Decoctions](https://www.cmro.gov.hk/html/b5/useful_information/public_health/pamphlet/Preparing_Herbal_Decoctions.html).
- Institutional specimen-image and dataset attribution: `public/assets/provenance.json`.
- Font notices: `public/assets/NOTICE.txt`.
- Hand-prompt illustrations: `public/assets/gestures/README.md`.
- p5.js / MediaPipe versions and notices: `public/vendor/README.md`.

## AI acknowledgement

ChatGPT assisted with the website's information architecture and copyediting; Codex assisted with implementation, debugging, test automation, documentation, diagram preparation and deployment. AI-assisted hand illustrations provide gesture reminders. The author supplied the gesture photographs, trained/retrained the model, directed the interaction and visual design, tested it, and chose the final changes. Automated checks are reported separately from human playtesting.

## Lab 5 submission

Submit the repository link, the live Dokploy link, and the cybernetic-loop PNG or PDF. The editable Excalidraw file and additional evidence are provided for revision and review.
