# Agent previs toolkit (v0.1)

Node 20+; no npm install, external API, credentials or account required. This tool produces and validates a local plan and a structured manual handoff; it does not render Blender itself, verify reference ownership or call Higgsfield.

Run from the repository root. Use a new, private local working directory for every real project; never redirect private data into a public tracked directory.

```sh
node tools/previs/cli.mjs doctor
node tools/previs/cli.mjs list
node tools/previs/cli.mjs init orbit-product demo vertical > plan.json
node tools/previs/cli.mjs validate plan.json
node tools/previs/cli.mjs handoff plan.json > handoff.json
node --test tools/previs/plan.test.mjs
```

Replace placeholders with an actual brief, approved visual direction and audio. All shots start local. Mark only intended AI shots as higgsfield; split them into individual compatible reference clips as needed. Handoff prompt is a starting point for the whole animatic, not a provider API payload; rewrite per shot when submitting shorter segments. Reference paths are portable relative paths, not verified files; inspect their existence, rights and approvals separately. Validate structural changes before export. A stored approval record is not a substitute for the user's explicit authorization of the current files, destination and current price.

Presets: orbit-product, corridor, dialogue, camera-choreography, hypermotion, style-reuse, paper-collage, card-portal, app-demo. Only the orbit pilot has a bundled Blender builder; the other presets are editable shot plans for a local operator or authorized Blender agent. See [skill](../../.agents/skills/higgsfield-previs/SKILL.md) and [production playbook](../../docs/higgsfield-previs/README.md).

## Local Blender pilot

Run in a new working directory using a trusted Blender installation (no third-party file loads). Output is a basic gray-box scene, not a final advertisement:

```sh
blender --background --factory-startup --disable-autoexec --python /absolute/path/to/tools/previs/blender_orbit.py -- /absolute/path/to/new-output-dir
```

Open generated orbit.blend, play timeline, inspect camera, render PNG sequence via Blender. Use the optional --render argument to render 120 frames locally. Encode if FFmpeg is installed:

```sh
ffmpeg -framerate 24 -i frames/frame_%04d.png -c:v libx264 -pix_fmt yuv420p previs.mp4
```

Run encoding in output dir. Local rendering can take time. Verify version/paths and actual outputs. No Blender executable was available during initial authoring; real Blender smoke test pending. Do not claim a tested render until observed.
