# PUPPY AI — model asset

This directory intentionally does not ship a third-party character model. Until you add one, the widget renders a **primitive Three.js prototype** (not a finished puppy, not rigged, and without walk/run/sit/lie animation clips).

## Add the production character

1. Place an appropriately licensed, optimized glTF binary at `assets/models/puppy.glb`.
2. Prefer a dog character with a usable armature and animation clips named (or recognizable as) `Idle`, `Walk`, `Run`, `Sit`, `Lie`/`Sleep`, `Jump`, and optionally `Happy`/`Pet`.
3. Keep the character facing its local +Z direction, with feet near the ground and the model's forward axis documented if different.
4. Open the browser console. PUPPY logs the exact clip names and discovered bone names when loading succeeds. Confirm the skeleton and clips there before adding model-specific bone controls.
5. The viewer only crossfades clips that exist. It will not fake walking by translating a character without a gait clip.

Use a model you have permission to redistribute. This repo does not include a model, textures, or sound files. The loader expects `./assets/models/puppy.glb`; change `MODEL_URL` in `js/puppy3d.js` if you use another path.
