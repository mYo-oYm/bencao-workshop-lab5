# Step 4 — Build and Test

Verified December 04, 2026, 12:39 AM EST.

The production build, 21 unit tests and all seven browser checks passed. The workshop was subsequently deployed through Dokploy; the current public runtime verification is in `deployment/live-verification.json`.

## Build

- `npm test`: 21 passed, 0 failed.
- `npm run build`: passed; player output is in `dist/`.
- Development preview: http://127.0.0.1:5189/
- Production preview: http://127.0.0.1:5190/
- Vite reports a large TensorFlow bundle (about 894 kB before gzip, 212 kB gzipped). This is a size warning; the production runtime check passed.

## Browser checks

| Check | Result | Duration |
| --- | --- | --- |
| `gesture-only-release` | Passed | 7 s |
| `pinch-flow` | Passed | 26 s |
| `full-water-recovery` | Passed | 35 s |
| `paper-fold` | Passed | 8 s |
| `recipe-switch` | Passed | 7 s |
| `bilingual` | Passed | 9 s |
| `gesture-only` | Passed | 111 s |

The full workflow check completes both a decoction and a water-pill recipe through packaging and storage. The focused checks cover continuous picking, recovery from water level 100, animated paper folding by webcam/mouse plus incomplete-drag recovery, independent recipe progress, bilingual switching without losing picks or the camera, and layouts from 320 to 1440 px.

## Model and camera

The production runtime loads the unchanged official five-class model `official-20261203-e73ed69f`. Its labels are pinch, fist, pour, roll and palm. The weights hash matches the pinned release. Camera consent precedes gameplay; leaving closes the stream. No missing assets or browser errors were found in that runtime check.

## Scope and live playtest

Control-path tests use scripted gesture scores and landmark trajectories. The production smoke test loads the actual model, p5.js and MediaPipe with a synthetic webcam. These checks verify software behavior; they do not establish recognition accuracy with human players.

For the next live playtest, try all five gestures in your normal room lighting, test the screen edges without moving your hand out of view, raise water to 100 and recover, lower heat after boiling, and fold all four corners. Note missed gestures or accidental actions and the lighting/camera distance when they happen.

## Evidence

- Machine-readable results: `docs/build-and-test.json`
- Per-check console logs: the original local project logs (not duplicated in this repository)
- Detailed scenario reports and screenshots: `docs/`
- Repeat the browser checks with `npm run test:browser`; see README for server and synthetic-camera prerequisites.

## Submission-copy verification

The isolated Lab 5 repository was installed from its new package-lock.json with npm ci. Its 21 unit tests and production build passed (Vite 8.4.1). The built player asset names match the corrected live deployment. No original archive site or older gesture/herb classifier was copied into the player assets.
