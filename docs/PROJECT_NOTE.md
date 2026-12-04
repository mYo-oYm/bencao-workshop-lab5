# The Apothecary Workshop

**Ye Ma · Lab 5: Machine Learning + Biomimicry**

**Live:** https://vcm-55922.vm.duke.edu/
**Code and model:** https://github.com/mYo-oYm/bencao-workshop-lab5

The Apothecary Workshop is a Chinese/English browser game about the embodied craft of preparing a fictional herbal parcel. The player follows one of three historical recipe cards, picks supplied ingredients, grinds, prepares a decoction or water pills, folds paper and stores the finished parcel. Its materials, names and references come from a broader digital-herbarium project, while the interaction focuses on the player's hands.

## Biological analogy

The biological references are human sensorimotor coordination and homeostatic negative feedback. The player makes a movement, sees the response, judges whether it matches an intended result and changes the next movement. Cooking makes this loop particularly visible: the virtual temperature changes gradually, and the player observes a target band before increasing or decreasing heat. This is an analogy for regulation through feedback, not a physiological simulation or a claim about the medical effects of a recipe.

## Machine learning and interaction

I recorded hand-image examples, trained and retrained an image classifier on the official Teachable Machine website, and exported it for TensorFlow.js. The current model has five classes and 1,559 recorded examples: pinch (494), fist (415), pour (231), roll (214) and palm (205). MediaPipe landmarks separately provide position and motion signals; p5.js shows the mirrored camera and tracking feedback. The exported classifier remains fixed during play.

Predictions change the virtual craft process and its visible tools. Pinching selects, a moving fist drives the pestle, tilting pours, rolling forms pills, and small palm movements adjust water or heat. Recognition gates, release detection, short smoothing and recovery controls make these inputs usable. Navigation accepts clicks and paper corners also support mouse/touch drags.

## Iteration and limits

Revisions addressed limited camera reach, repeated hand reacquisition, overfilled water, difficult heat adjustment, paper-fold feedback, independent recipe progress and bilingual presentation. Automated checks cover control paths and the live model/camera runtime. They do not establish independent human recognition accuracy. Lighting, camera angle and hand differences remain important subjects for live playtesting. Webcam video is processed locally, without recording or uploading; only the exported model is distributed.

## Acknowledgement and sources

ChatGPT assisted with information architecture and copyediting; Codex assisted with implementation, debugging, automated checks, diagram preparation and deployment. I supplied the gesture examples, trained the model, directed the design and chose the revisions. AI-assisted illustrations provide gesture reminders. Recipe references are HKBU records F00009, F00097 and F00176, supplemented by Hong Kong CMRO preparation guidance. OpenStax's Homeostasis chapter informs the negative-feedback analogy. Linked sources and asset notices are in the repository README. Game values are fictional and do not provide prescribing, identification or dosing guidance.
