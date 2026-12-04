# Dokploy deployment

Live workshop: https://vcm-55922.vm.duke.edu/

This is a Dokploy Static application, with ZIP root `/`, container port 80, and valid Let's Encrypt HTTPS. HTTP redirects to HTTPS. Only the workshop runtime and current five-class model are deployed.

To create the static ZIP: `npm run build`, then `python3 scripts/package-dokploy.py`. Upload `deployment/Bencao_Workshop_Dokploy_Static.zip` using General → Drop. Keep Static build type and port 80.

MediaPipe's identical ES module is served as `vision_bundle.js`, avoiding NGINX's application/octet-stream MIME type for `.mjs`.

Verify a public deployment with `WORKSHOP_TEST_BASE=https://YOUR_DOMAIN node tests/gesture-only-release.mjs`. See the repository README for the synthetic-camera fixture prerequisite. This test does not establish human gesture recognition accuracy.
