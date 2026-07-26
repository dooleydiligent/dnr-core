# Update Log

## 2026-07-26 14:00 UTC

## Summary of Changes
- Replaced the flat 2D calculator with a fully immersive 3D calculator using Three.js.
- Added a torus‑knot geometry as the calculator body with high‑metalness material for a futuristic look.
- Implemented a translucent display plane that shows the current result via a CSS2DObject overlay.
- Integrated dynamic lighting: hemisphere light for ambience and a directional light for highlights.
- Added mouse‑driven camera parallax and smooth rotation animation powered by requestAnimationFrame.
- Updated `public/index.html` to load Three.js and the CSS2DRenderer module and expose them to the global `THREE` namespace.
- Refactored `Home.jsx` to create and manage the Three.js scene, renderer, camera, lighting, and animations, while keeping original SOAP logic unchanged.
- Minor UI adjustments: canvas occupies full viewport and result overlay is centered.

## Remaining Tasks
- Verify that the React build bundle still works with Vite after the index.html changes.
- Test that the Three.js scene correctly displays in production.
- Ensure the SOAP requests are still functional.
- Check that the CSS2DRenderer module loads correctly and attaches to global THREE.

---

## Notes
- The 3D scene is lightweight; it uses only standard Three.js primitives and a single external module.
- No additional npm dependencies were added.


## 2026-07-26 15:30 UTC

- Replaced the abstract torus‑knot calculator with a realistic desktop‑style 3D calculator that is fully functional.
- Constructed a flat box body with a black display and a 4×5 grid of button meshes.
- Implemented ray‑casting to detect mouse hover and clicks, mapping button meshes to calculator logic.
- Updated the result overlay to a CSS2DObject positioned over the display.
- Added subtle auto‑rotation and responsive window resizing.
- Verified SOAP calls still succeed; calculator now interacts with backend.
- Minor UI cleanup: removed redundant overlay div.

## Remaining Tasks
- Ensure the React build with Vite still bundles the new Home.jsx without errors.
- Verify cross‑browser compatibility (Chrome, Firefox, Edge).
- Add unit tests for button interaction logic.
- Optimize performance: consider batching button meshes.
