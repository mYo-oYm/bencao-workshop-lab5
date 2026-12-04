# Camera interaction dependencies

Pinned local browser copies; no camera frames are sent to these original hosts at runtime.

- p5.js **1.11.11**, `https://cdn.jsdelivr.net/npm/p5@1.11.11/lib/p5.min.js`; original project https://github.com/processing/p5.js . Copyright and LGPL notice are retained in the distributed script; see original project licensing.
- Google MediaPipe Tasks Vision **0.10.21**, `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/vision_bundle.mjs` and the matching `wasm/vision_wasm[_nosimd]_internal.{js,wasm}` files. Original project https://github.com/google-ai-edge/mediapipe ; Apache-2.0 source license.
- Official hand landmark model: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task` . Model use remains subject to original provider terms and model documentation.

The hand landmark network is a pretrained third-party model. It is distinct from the user's current five-class photo-trained gesture classifier and from the original twenty-class herb classifier.

The official public right_hands.jpg used for verification is not included in the application; it was supplied as a synthetic webcam input for automated testing, not collected from the user.

The unmodified MediaPipe ES module is also distributed as `hand/vision_bundle.js` so NGINX static deployments serve it with a JavaScript MIME type. It is byte-identical to the upstream `.mjs` file.
