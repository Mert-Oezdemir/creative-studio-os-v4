---
name: higgsfield-previs
description: Plan and execute local-first Blender previs and Higgsfield reference-video production with credit and privacy gates. Use for product CGI, cinematic clips, multi-character scenes, camera choreography, style reuse, educational Reels, card animation, or software demos.
---

# Higgsfield Previs — agent operating skill

Trigger when the user asks for AI video, CGI, cinematic advertising, a reusable Blender animation, content for a project, or Higgsfield credit efficiency. Do not start a paid generation merely because this skill is loaded.

## Read first
- Root AGENTS.md and the target project's own instructions, README, brand rules and privacy policy.
- docs/higgsfield-previs/README.md, METHODS.md, RECIPES.md and OPERATIONS.md.
- tools/previs/README.md for actual commands and implementation limits.
- For realistic ads, product interactions, actor performance and multi-shot continuity, also read [the storyboard-first commercial extension](../../../docs/higgsfield-previs/REALISTIC_COMMERCIAL.md). Apply it within this same skill and approval contract.
- Public examples are fictional; never copy private project content into this public repo. When working in another repository, put its production files in that repo only when explicitly authorized, otherwise use a private local workspace.

## Agent execution contract
1. **Discover:** identify the actual project, purpose, audience, deliverable, aspect, duration, visual style, existing brand rules, licensed assets, and current local capabilities. Inspect relevant files, don't infer product features or claim real customer results. If target is ambiguous but recoverable from context, use it; record assumptions. Ask only for decisions blocking safe execution.
2. **Select workflow:** local-only for UI demos, simple typography, parallax, or static images; Blender previs for difficult motion/camera/timing; cloud AI for complex appearance or atmosphere that actually needs it. Use presets and recipes. For a new workflow, create a shot plan with the closest preset and edit fields.
3. **Plan:** use node tools/previs/cli.mjs list and init PRESET PROJECT_ID [vertical|horizontal]. Save into private workspace, edit brief, audience, style, action, camera, visual, audio and per-shot route. Replace placeholders. Assign stable IDs, continuous times, expected final deliverables, and rights metadata. Run validate; do not advance if errors. Inspect tools with doctor; an unavailable tool is a blocker or reason to choose an alternative, not proof of work.
4. **Local production:** obtain/produce permitted visual references via local tools (Asset Forge/ComfyUI, licensed materials, real screenshot); separate movement from visual style. Use Blender Python or authorized Bridge local scene control for meshes/camera/keyframes. The bundled orbit script creates a five-second graybox; other presets are plans, not automatic scene builders. Save editable .blend, render preview or PNG sequence, encode MP4 locally; inspect all shots, timing, framing, continuity and actual file metadata. Avoid repeated premium generations for simple effects.
5. **Prepare handoff:** run handoff on valid plan, save prompt and reference roles. Split multi-shot animatic into compatible clips if needed; inspect current model's reference UI and duration. Reference labels must match real UI labels. Use text instructions to preserve geometry, time, shot order, identity; never promise exact AI reproduction. Do not put secrets in plan or prompt.
6. **Approval checkpoint:** before sending any file or starting any cloud generation, show exact destination, exact files, model, settings, number of attempts/variants, current quoted total and maximum credits. Obtain explicit user permission for the upload and expenditure; zero-cost or Unlimited still requires permission for external upload. Stored flags don't authorize on their own. Use web generation if entitlement is appropriate; do not assume subscription covers MCP/CLI/Canvas/Supercomputer. Never automate submission by this skill. For changed inputs, model, destination or price, renew approval. Do not retry silently.
7. **Final generation:** only after approval, use a real supported workflow and known tool access; otherwise return a ready-to-paste prompt and explain blocker. Start with one 4–5 second pilot, evaluate result against reference; retry only within explicitly authorized scope. For paid work log actual cost; mark generated only when real result exists.
8. **Finish:** edit in Remotion/FFmpeg/DaVinci; add approved logos, real fonts, captions, audio locally. Use true screenshots for app demos, not fabricated features. Inspect codec, resolution, duration, audio, frames, asset rights, consistency, factual claims, accessibility; note unresolved defects. Publish or push final assets only with permission and the target repo's privacy requirements.
9. **Report:** provide artifact paths, status, exact tests actually run, failures, actual spending (or none), next action. Never label a proposal as implemented, a local preview as final AI video, or an unexecuted test as passing.

## Output contract
Use the structure in docs/higgsfield-previs/AGENT_RUNBOOK.md. Store a plan JSON, storyboard, reference manifest, preview, handoff, review and delivery report. Missing files remain explicitly pending. Local stages are safe defaults; approval-dependent stages stop rather than invent results. Use only authorized local directories and bounded commands; don't run arbitrary downloaded code or weaken MCP sandbox.

## Continuation and autonomous gap discovery
When asked to implement, improve, or finish a project, apply docs/higgsfield-previs/COMPLETION_PROTOCOL.md and BACKLOG.json. Use PROJECT_AUDIT_TEMPLATE.md to discover new project-specific gaps, decide which are necessary, implement feasible authorized tasks, verify and record evidence in the target's own repository/workspace. Continue independent work despite blockers; honor all existing privacy and cost gates. Do not stop at a list of suggestions when local implementation is possible. Do not report pending work as completed or assume the skill runs unattended.
