# Creative Studio OS V4

**AI video, Blender 3D, procedural visuals, motion design, and web asset workflows — an experimental creative production starter.**

> Status: prototype. This public repository is being populated from the Creative Studio OS V4 starter kit. The complete offline package is also available in the original ChatGPT conversation as `Creative_Studio_OS_V4_Public_Repo_Ready.zip`.

## Modules

- **Art Direction:** Dark Luxury, Modern Minimal, Futuristic Digital, Editorial Cinematic.
- **Blender Studio:** reusable shaders, Geometry Nodes concepts, scene automation.
- **Asset Intelligence:** CSV/JSON catalog, file checks, provenance and license tracking.
- **Motion + Web:** SVG, GLB, MP4, WAV, and responsive HTML gallery in the full package.
- **Quality Gates:** creative brief, technical checks, commercial-use and attribution review.

## Release scope

The complete starter kit contains 12 vector originals, 4 procedural GLB models, 4 motion previews and 4 short audio previews, plus PNG thumbnails, catalog, HTML preview and pipeline scripts. These are **prototypes, not client-ready final assets**. Blender execution, 4K renders, usage rights and accessibility still need independent verification.

## Publication

This repository is **public**, but a public repository is not automatically open-source licensed. A source-code license and an asset license must be chosen separately before allowing reuse. Do not add stock assets unless you have redistribution rights.

See [public release checklist](PUBLIC_RELEASE.md), [quality policy](docs/QUALITY_GATES.md), and [source policy](docs/LICENSE_POLICY.md).

## Development

```bash
python3 -m http.server 8765
# open http://localhost:8765 when the full package is extracted
```

_Initial GitHub bootstrap: 23 November 2026._

## Local-first Higgsfield + Blender workflow

See the [production playbook](docs/higgsfield-previs/README.md) for camera blocking, AI reference-video workflows, reusable shot templates, credit approval and quality checks. This is a documented workflow and example shot plan, not a validated live integration.

## Agent-ready production skill

[Agent instructions](AGENTS.md) · [Canonical skill](.agents/skills/higgsfield-previs/SKILL.md) · [Runbook](docs/higgsfield-previs/AGENT_RUNBOOK.md) · [Local toolkit](tools/previs/README.md).

Nine editable content presets, a deterministic v2 plan validator and manual handoff generator, tests, and a fixed five-second Blender orbit pilot. No cloud calls or automatic uploads. Other presets require an authorized Blender operator; real Blender smoke test pending.

```sh
node tools/previs/cli.mjs list
node --test tools/previs/plan.test.mjs
```

## Continuing implementation

[Open work backlog](docs/higgsfield-previs/BACKLOG.json) · [Completion protocol](docs/higgsfield-previs/COMPLETION_PROTOCOL.md) · [Project gap audit template](docs/higgsfield-previs/PROJECT_AUDIT_TEMPLATE.md). These track remaining work and instruct authorized agents to discover, prioritize, implement and verify project-specific gaps. Pending tasks are not completed features.
