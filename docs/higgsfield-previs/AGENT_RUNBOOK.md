# Agent runbook — repeatable content production

Status: operational planning toolkit + fixed local Blender pilot; other scene recipes need an authorized Blender operator/agent. No live cloud generation or Blender smoke test is claimed.

## 1. Project packet (private local workspace, one per production)

```text
PROJECT_ID/
  00_brief/brief.md
  01_research/sources.md
  02_plan/plan.json
  02_plan/storyboard.md
  03_assets/manifest.json
  03_assets/approved_refs/
  04_previs/scene.blend
  04_previs/frames/
  04_previs/previs.mp4
  05_handoff/handoff.json
  05_handoff/approval.md
  06_generation/attempts.jsonl
  06_generation/raw/
  07_edit/project.json
  07_edit/captions.srt
  08_delivery/
  09_review/report.md
```

These are expected paths, not claims that files exist. Only create what the task needs; report missing or pending items. Do not copy private files to the public toolkit. The target repo's AGENTS/privacy policy controls storage and distribution. Do not commit raw references, personal media, private credentials, licensed assets without distribution rights, or large render caches. Keep references on a private filesystem.

### Brief and storyboard
Brief fields: project/brand, purpose, audience, platform, aspect ratio, duration, desired CTA, style/colour, content claims and sources, approved assets, forbidden changes, deliverables, credit ceiling, owner approval status.
Storyboard row: shot ID | start/end | framing/lens | subject & movement | camera path | lighting/style | audio | overlay | reference IDs | local/cloud | acceptance.
Reference manifest row: stable asset ID, file relative path, source, creator, license/rights, SHA-256 if available, reference role, upload authorization and destination, restrictions. Use actual file hashes only; missing hash/rights = pending.
Use generated plan v2 for agents; previous v1 shot-plan.example.json is an illustrative legacy plan and is not accepted by the v2 validator without migration.

## 2. Decision table
| Request | Preset | First production path |
|---|---|---|
| Product/packaging reveal | orbit-product | fixed Blender orbit pilot, then adapt geometry |
| Tracking shot, film opening | corridor | Blender proxy walking, target and path |
| Conversation | dialogue | two proxies, fixed eyeline and cameras |
| Complex commercial movement | camera-choreography | separate cameras, curves, controlled speeds |
| Kinetic product CGI | hypermotion | simple shapes, speed curves, camera markers |
| Same motion/new look | style-reuse | freeze geometry/timeline, new appearance references |
| Educational/social | paper-collage | local 2D/2.5D, actual text and captions |
| Tarot/symbolic | card-portal | card plane, local flip/reveal, approved art |
| Software | app-demo | true screen capture, local UI motion |

## 3. Five source methods: concrete agent actions

A. **3D blocking:** plan scale, floor/walls, separate proxies and scene origin; camera target separate from actor; animate actor and camera position/keyframes, verify end frames. Start with 5 sec. Ask authorized Blender operator: "Build only local editable geometry. Use 24 fps, the shot plan, separate camera target, no textures or cloud calls. Save to new workspace, output camera-view preview." Inspect preview before any visual generation.

B. **Dialogue:** assign A/B seats and colors, camera axis, eyeline and dialogue time codes. Establish wide frame; two matching singles on same side of axis; bind cameras at cut frames. Keep mouth/face and voice reference roles distinct. Verify seating, facing and speaker IDs in every cut. Expand to six seats only after two-person pilot passes. If AI continuity fails, render separate close-ups and edit locally.

C. **Camera choreography:** choose orbit, dolly, truck/tracking, crane/floor-rise, or robo-arm. Use curve path or explicit keyframes, separate target, frame timing; adjust easing in Graph Editor. For a continuous take verify that camera does not clip through geometry. For floor-rise verify each level's framing; for robo-arm test acceleration/deceleration and hold. Handheld motion subtle, optional. Record exact route and lens for reproducibility.

D. **HyperMotion:** use cylinder product, sphere fruit, cube ice; animate position, rotation and separated layers, then recombine. Set marker cuts and speed ramps; keep final label area clear. Complex fluid can be handled in separate shot instead of simulated. Match real package shape and label to authorized reference, composite actual logo separately. Confirm client animatic first; revise local motion instead of paying for new variations.

E. **Reusable style:** freeze accepted scene file and camera timing, save motion reference once. For each authorized style make a separate plan/revision with same structural shots and distinct visual direction. Test one segment; compare frame timings and continuity. Reuse cannot guarantee exact output or free generation. Each external attempt requires approval. Archive versions with hashes.

## 4. Tool selection and fallback
- Node CLI: deterministic plan, structural checks, handoff; no network. Doctor checks local executable availability.
- Local Blender: actual editable scene and preview. Use installed version, fixed script or reviewed generated script, not unrestricted remote code. If unavailable, storyboard and shot plan only.
- Higgsfield Bridge: optional live scene control (official plugin + authorized connector), only after confirming actual available tools. Do not invent method names. Never request generation during local phase.
- Asset Forge/ComfyUI or other approved local asset tools: generate only if models and GPU are available, record license/model/seed. Otherwise use approved existing assets or mark missing.
- Existing production MCP: use its documented sandbox-relative paths and media verification; fixed Blender scene render is not scene creation. No shell or sandbox weakening.
- FFmpeg/Remotion: actual media metadata, local edit, subtitles, logo, multiple formats. If not available, deliver validated edit plan and explain blocker.
- Higgsfield web: only if reference support verified and after explicit file/destination/price approval; no auto-submit. UI labels, duration, price, model availability checked at execution time.

## 5. Agent state machine
DRAFT -> PLAN_VALID -> LOCAL_PREVIEW_VERIFIED -> HANDOFF_READY -> AWAIT_APPROVAL -> MANUAL_GENERATION -> REVIEW -> LOCAL_EDIT -> DELIVERED.
Local-only route skips cloud stages. Each transition requires evidence (file path + check result, not intention). Failure -> BLOCKED or REVISE; record why and retry only within authorized scope. Never bypass external upload or cost gate even for 0 credits. Stop before generation if account/permission/price is unknown.

Approval record: exact file list and destination; model/settings/surface; duration, variants, attempts; visible quoted total and maximum budget; user decision and time. Record actual costs from history after each attempt, stop at ceiling; no automatic submit. JSON flags are documentation, not authorization.

## 6. Quality acceptance and delivery
Score 0–2 each for camera timing, composition, geometry/identity, continuity, visual quality. Agree threshold before pilot; any hard failure (privacy, unlicensed content, false claims, corrupt output, wrong logo, unintelligible audio) rejects even with high score.
A/B test same model/settings, no motion reference vs motion reference, capped attempts; compare net credits, human time, accepted shots and quality. No generalized savings claim from one demo.
Final inspect ffprobe metadata, shot cuts, first/last frames, audio levels, captions, factual claims, branding, aspect ratio. Publish selected final files only with approval. Report files made, paths, tests run/pass/fail, missing tools, remaining defects, actual credits and next decision.

## 7. Agent starter prompt
"Use the higgsfield-previs skill and this runbook. Inspect the target project instructions and assets first. Choose a preset, build a private project packet, create and validate plan.json, generate storyboard and local graybox preview if Blender is available. Do not upload files or spend credits. Produce handoff.json and show exact files/model/price needed for approval. If a tool is unavailable, stop that stage and report evidence and the next runnable command. Finish only after authorization and real output review."

## 8. Verification
`node --test tools/previs/plan.test.mjs` runs the deterministic plan tests. Local Blender orbit script is a fixed starter, no observed render in the initial environment. Validate runtime on installed Blender; render PNG sequence and inspect it before use. The documentation and code are not a claim of complete Creative Studio OS package transfer or live MCP integration.
