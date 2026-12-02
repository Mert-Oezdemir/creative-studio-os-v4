# Realistic AI commercials — storyboard-first extension / Gerçekçi AI reklamları

Status: original operational adaptation, 2026-12-03. Complements the [canonical skill](../../.agents/skills/higgsfield-previs/SKILL.md), [runbook](AGENT_RUNBOOK.md), [methods](METHODS.md) and [operations](OPERATIONS.md). No additional runtime, API, dependency, cloud submission, paid generation or validated savings claim. Use the existing v2 plan and private project packet; do not create a second planning schema.

## Source and scope

- Higgsfield AI / Adil, [How I Get Perfect AI Realism in Every Shot (3 Steps)](https://www.youtube.com/watch?v=1BzzdY-nK9A), 2026-11-13; method reconstructed from the supplied time-coded transcript and public video description. The source is a provider-produced demonstration, not an independent benchmark. Timestamps below are navigation aids.
- [Make a Realistic AI Commercial Without Wasting Credits](https://higgsfield.ai/@adilinthewildtempo/blogs/make-a-realistic-ai-commercial-without-wasting-credits): title and landing page verified; article body, exact prompts, assets, original Seedance Prompt Writer and Acting Director skill downloads could not be retrieved (including alternate clean URL and secondary page extraction). Do not claim they were imported. If the owner later supplies them, inspect rights and compare with this adaptation before changing it.
- [Higgsfield Academy: The 3-Step Realistic AI Ad Workflow](https://higgsfield.ai/academy/courses/ai-ad-3-step) is complementary, not the same video.
- Automatic transcription has model-name errors. In the tutorial, Soul Cinema is used for photographic assets, Seedream 5.5 for boards and reference edits, GPT Image for some props, Seedance 2.5 for multi-shot generation. The video description also mentions Seedance 2.0 prompts; verify selected mode and capabilities in the actual interface rather than treating either version as mandatory.
- No source transcript, original prompts, screenshots, model assets, affiliate links, client content or extension installers are redistributed here. Templates below are independently written. The reported tutorial cost (5,800 credits including failed takes) and image-batch quote (eight images for one credit; three credits for initial cast sheets) are historical creator claims, not current pricing or budget promises.

## 1. Preproduction: plan before generating

Use the existing private packet from the runbook. Record approved product claims, usage rights, audience, CTA, platform, aspect, duration, language, visual tone, delivery and spend ceiling in the brief. Ask for missing blocking information; use a fictional placeholder for an unapproved brand only when clearly labeled. Outline hook, escalation, payoff and product hold. Divide the story into coherent sequence blocks (not automatically one clip per shot or one clip per entire commercial). Fit the number of physical actions, transitions and spoken words to each block's time. Verify the current model's allowed lengths, aspect, reference count, input roles and audio support before selecting settings.

Create a named connected shot list in the current plan (stable shot IDs, contiguous timeline); add the fields below to the existing storyboard Markdown rather than changing the JSON schema. Write prompts before video production, then draw inexpensive monochrome storyboard panels, one for each shot. Compare prompts against panels: angle, shot size, screen direction, action order, prop position and duration. Revise cheap plans first. For complex spatial choreography, reuse the existing Blender graybox / layout map route. A storyboard is a design check, not proof that a video model will follow it.

### Storyboard row (extend the existing runbook template)

| Shot ID / time | Shot size / angle / camera | Start state | Action and acting beat | End state | Lighting / ref IDs | Cut / sound / acceptance |
|---|---|---|---|---|---|---|
| S01-A / 0–3 s | medium 3/4, fixed | seated, closed fictional container on table | notices object, leans in | right hand beside container | approved cast, room, product | cut on reach; identity and label intact |
| S01-B / 3–5 s | insert, fixed | same hand beside closed container | lifts hinged lid | lid remains attached and open | same refs + hinge detail | match action; physically plausible mechanism |

The example is illustrative, not a generated take or provider payload. When consecutive shots share an action, match the end state, hand, direction, speed and pose at the cut; if supported and authorized, use an actual approved final frame as a next-shot reference. Hard cuts may deliberately reset framing while preserving story continuity.

## 2. Asset design and locking

Use the existing reference manifest; name each asset once (e.g. HERO_A_V1, ROOM_A_V1, PRODUCT_A_V1, PROP_A_BEFORE_V1, PROP_A_AFTER_V1). Distinguish identity, wardrobe, expression, lighting, layout, product geometry, state, camera/motion and audio roles. Each version has real local path, provenance, rights, hash when measured, approval and constraints; do not substitute a file silently. Revisions get a new ID/version and affected shots are rechecked. Attach only relevant verified references; match their IDs to the actual provider UI, never assume text labels attach files automatically.

| Asset | Candidate design and acceptance |
|---|---|
| Hero cast sheet | Neutral mid-gray background, even diffuse light, face close-up plus front and rear full-body views; same identity, proportions, clothes, hair and shoes. Natural pores and expression, no clipped highlights or plastic smoothing. Test multiple candidate looks at still stage. |
| Wardrobe and state | Lock silhouette, material, color; avoid alias-prone tiny stripes or patterns. For story transformations make separately versioned before/after sheets without face drift. |
| Location | Photoreal 3/4 view reveals two walls and layout; specify light direction, time, color, materials and furniture. Add overhead/alternate views only as necessary. New rooms in same world reuse prior style/light reference, not incompatible geometry. Use a simple layout/blocking map for seats, entrances, camera axis and object placement when needed. |
| Product | Use authorized real package photos for real campaigns; front/back/side/detail views as needed, exact proportions, label, color, closure and mechanism. Synthetic packaging must be clearly fictional. Verify product claims and actual behavior. |
| Props | Lock objects that move or change state (size, surface, texture, orientation, before/after). Use explicit hinge, pump, button, handle or driver-side details. Check all visual references for contradictions before generation. |
| Extras / voice | Use authorized identity and audio only; define speaker, language, delivery, voice rights and continuity. The tutorial mentions voice but provides no inspectable voice skill/settings. Do not infer a cloning procedure; use the existing audio workflow and consent checks. |

Choose image models by task and available rights/cost rather than assuming a universal winner: the source favors Soul Cinema for cast and rooms, Seedream for structured objects/boards/targeted corrections, GPT Image for prop variations. Other existing local/approved tools are valid. Use stills to assess skin, expressions, believable scale, perspective, physical geometry, white balance and asset compatibility before paying for video. The source compares three actor-room pairs with video; this adaptation defaults to inexpensive still composites and one short approved pilot first. Save only accepted candidates in approved_refs; reject and log incompatible ones.

## 3. Prompt Writer — original agent template

Use ChatGPT, Claude or Codex to convert the approved storyboard into the actual model's compatible sequence prompts. Never invent provider syntax, attachment binding or model controls. Preserve named shot IDs across revisions so only affected beats change. Use a shared visual style prefix across blocks (palette, light logic, texture, camera grammar, level of realism); do not blindly override location-specific motivated light. The video description names style prefixes, named prompts and layout maps; the exact original skill is unavailable.

```text
PROJECT / SEQUENCE ID / revision:
Delivery: duration, aspect, frame rate if supported, language
STYLE PREFIX: motivated light, palette, skin/material texture, visual tone
REFERENCES: stable IDs + exact attached reference roles; approved changes only
CONTINUITY: location/layout, axis, wardrobe, identity, product geometry/state
SHOT [ID] [start–end seconds]
  Framing / angle / field of view or lens intention / camera path & speed:
  START STATE: positions, pose, hands, props, eyeline, camera:
  ACTION: explicit physical order; actor objective, obstacle and observable behavior:
  END STATE: actor/object positions and changed state; next cut anchor:
  Light / material / focus / audio cue:
  Constraints and visible acceptance:
Repeat for each shot; no overlapping or missing times.
ENDING: CTA / packshot movement then hold, label safe and readable
```

Time each beat, not just adjectives. Keep subject/camera movement separate. State intentional cuts, use motivated camera movement, avoid contradicting a locked reference. For complex operations break action into steps; a hinge rotates and remains attached, a button depresses under a finger then releases, an object changes position only after the actor contacts it. No unexplained teleport, extra hands or impossible material transformation unless the brief deliberately calls for stylization. For generated lettering that cannot stay exact, reserve clean surfaces and composite real typography locally. Use approved audio and cue timings; do not promise exact lip sync or voice fidelity.

## 4. Acting Director — original agent template

Turn abstract emotion into a performable objective and visible action. For each beat record what the character wants, obstacle, reaction trigger, eyeline, posture, gaze, breathing/pause, expression progression, hand movement, timing and end pose. Choose a framing that actually shows the relevant face, hands and object; do not demand a visible facial microexpression in an overhead floor shot. Avoid stacking conflicting emotions or excessive gestures. Example: instead of “happy,” a character checks a result, pauses, raises one eyebrow, then allows a restrained smile; their hand remains anchored. Comedy: treat a trivial task with disproportionate concentration; build and release tension through shot size, timing and contrast. Keep consistent performance intensity across matched cuts. Record dialogue and sound cues in the storyboard, and select independent takes for voice only if supported and approved.

## 5. Generation, review and economical revision

Follow the canonical skill's approval checkpoint and state machine, not a parallel workflow. Use Cinema Studio or an authorized supported surface only after checking the real quote, reference slots, model version, settings, current account entitlements and actual allowed inputs. Before any external upload or generation (including free/Unlimited) obtain explicit permission for exact files, destination, model, attempts, variant count and maximum cost. Prepare manual handoff if unavailable. No browser extension installation or automated submission implied. Do not spend by loading this document.

Start with a short 4–5 s pilot when the selected mode supports it; expand to longer multi-shot sequences only after the refs and plan work. Source example: initial 30 s 16:9 bathroom trials; later 8 s four-shot kitchen sequence; final street and product shots. These are demo parameters, not required settings. Batch alternatives only within authorized ceiling; use fixed shot IDs and timings to select the best individual shots across takes, not necessarily a whole generated block. Inspect full motion and key frames, not just thumbnails. Log every attempt with shot IDs, input versions, prompt revision, quoted/actual credits, output path, accepted time ranges, defects, next action. Stop if cost or permission becomes unclear.

### Root-cause repair table

| Symptom | Diagnose and fix before retry |
|---|---|
| Stiff performance / fake expression | Cast sheet expression, facial framing, concrete acting objective and action order. |
| Artificial lighting / plastic skin | Inspect blown highlights and material in source; replace cast/location candidate or correct light. |
| Unwanted color cast | Correct room reference/grade; maintain palette and lighting across locations. |
| Unnatural bright/ glowing teeth | Remove excessive whitening language; edit reference to physically plausible shade and specify it without emission. |
| Towel changes size/texture | Separate locked prop sheets, version before/after. |
| Thin fabric patterns shimmer | Simplify wardrobe reference; keep identity and cut continuity. |
| Closure treated as wrong mechanism | Inspect product sheet; specify hinge/rotation, exact hand action, attached end state. |
| Appliance controls / labels become nonsense | Extract a permitted frame, edit only erroneous lettering preserving size, placement, perspective, blur and lighting; reattach corrected frame if permitted. For critical brand text, composite real typography in post. |
| Face/prop not visible together | Change to 3/4 angle or appropriate medium/insert; compare storyboard and movement. |
| Cleaning/transform effect unclear | Define tangible before/after states and visible clean trail; continue the same gesture across the edit. |
| Wrong vehicle exit/seat | Check steering-wheel side, orientation and seat map in source; fix source before more prompts. Specify stop, correct door opening, exit and closure in order. |
| Product leaks or changes shape during reveal | Use locked sealed product, static pose, explicit constraint, or separate controlled packshot. |
| Framing hides new wardrobe or facial reaction | Adjust shot size in storyboard first, then revise only affected shot/block. |
| Multiple takes fail identically | Inspect shared prompt and reference contradictions; do not repeatedly reroll. Correct a single root cause/version where possible, compare and log. |
| Single random failure | Inspect other takes; use a good cut or bounded approved retry, not wholesale regeneration. |

Preserve the initial frame/asset separately from corrected versions. Do not claim image edits preserve pixels perfectly unless measured. If no accepted takes, return to storyboard/asset stage. Retain locked assets, prompt revisions and selected ranges in private storage. Use local edits, overlays, sound, trim, color match and compositing for issues that need not be regenerated. For a packshot use a modest controlled move followed by a stable hold; keep packaging shape, brand/CTA readable, no unintended fluid or motion. Confirm duration on delivery platform, not a universal number. Separate ending shot if necessary.

### Case study navigation and lesson coverage

| Source time | Lesson / operational use |
|---|---|
| 01:24–02:47 | Script, scene prompts, black-and-white storyboard verification before video |
| 02:47–05:34 | Asset folders, cast contact sheet on gray, photographic candidate images, 3/4 room, light |
| 05:34–09:26 | Compare cast/location combinations, lock named assets, product reference |
| 09:26–12:45 | First sequence, teeth reference, towel before/after, simplified clothing |
| 12:45–15:31 | Physical product interaction, text repair from frame, acting, choose shots across versions |
| 15:31–17:44 | Matched apartment aesthetic, overhead floor, four shots in eight seconds, deliberate performance, 3/4 angle, match-on-action |
| 17:44–20:48 | Transformation cast variant, new matching locations, vehicle before/after, shot-size revision, steering wheel and action sequence |
| 20:48–21:54 | Separate ending/packshot, short move then hold, cross-take assembly, historical cost including tests |

## 6. Budget and acceptance

Use the existing budget and approval record (OPERATIONS.md). Before attempt n, confirm cumulative actual spend plus current quoted attempt cost does not exceed the current explicitly authorized ceiling; if actual or quote unknown, block. Include image/reference, video, audio and other provider expenses separately where applicable. Record actual spend from provider history, not guessed credit-to-money conversions. Track accepted seconds/shots, attempts, rejected causes and human editing time; cost per accepted second = total observed credits / accepted final seconds (undefined when no accepted seconds). Savings require comparable scope/settings and measured baseline; 5,800 source credits are not a target or cap. No additional tracker dependency.

Acceptance gates in addition to existing studio policy:
- Plan: each storyboard panel matches shot ID, timing, camera, action, start/end state; brief/claims/rights verified.
- Asset: identity, garment, layout, light, product shape/mechanism, prop state and rights checked; versions locked.
- Pilot: believable skin/light, motivated acting, readable composition and action, continuity at first/last frames, no unintended mutations; approve further attempts separately.
- Takes: evaluate shot-by-shot, note usable ranges and reject wrong logo, physics, identity, unreadable essential text, corrupt frames, unapproved claim or rights issue.
- Edit: matching direction, speed, color, sound and cut points; actual typography and brand assets applied locally where needed; final packshot holds legibly. Check media metadata, delivery aspect, caption/audio accessibility and factual claims before release.
- Report: actual files, plan/asset/attempt revisions, tests and credits, unresolved defects, approved next steps. Do not claim generated media, live MCP connection or savings without evidence.

## 7. Agent invocation (TR)

“Önce AGENTS.md ve higgsfield-previs SKILL.md dosyasını oku. Bu reklam uzantısını uygula. Hedef projenin mevcut brief, marka, lisans, ortam ve güvenlik kurallarını incele; mevcut v2 planı ve özel proje paketini kullan. Senaryoyu zamanlı, isimli shot list'e böl; storyboard ile eşleştir; karakter/mekân/ürün/aksesuar referanslarını sürümle ve kilitle; oyunculuk ve fiziksel hareketleri başlangıç–bitiş durumlarıyla tarif et. Uygun yerel taslak veya Blender bloklama varsa kullan. Gerçek UI'da modeli ve fiyatı doğrulamadan, yükleme ve harcama için açık onay almadan dış üretim yapma. Hataları referans/prompt/kurgu kök nedenine göre düzelt; en iyi çekimleri seç ve ürün planını sabit tut. Gerçek çıktı ve test yoksa pending olarak raporla. Ana projeye veya kamuya açık repoya özel varlık, anahtar, kaynak transkript veya yetkisiz dosya ekleme.”

No new skill duplicate, runtime dependency or public example media. This extension does not resolve the existing backlog or imply provider/Blender testing.


## 8. Practical production workbook / Uygulama çalışma sayfası

Added 2026-12-03 after a second source and repository audit. These are original operational worksheets, not the author's downloadable skills or prompts. Fill them in the **existing private project packet** (AGENT_RUNBOOK.md); do not create a competing plan format, commit private assets, or treat blank fields as evidence. English prompt text is illustrative; production notes may be Turkish. Existing v2 validator and approval gates remain authoritative.

### 8.1. Planning checklist and decision log

- [ ] **00_brief/brief.md:** brand/product, actual verified claims, audience, platform, aspect, target runtime, hook/escalation/payoff/CTA, approved product states, art direction, rights, exclusions, intended audio, ceiling and acceptance.
- [ ] **01_research/sources.md:** source URL, inspected portion, date, license/consent, what remains unavailable. Separate observed facts from creative decisions.
- [ ] **02_plan/plan.json + storyboard.md:** existing v2 plan with stable shot IDs; each panel matches shot size, screen direction, duration, visible action and end state. Include only actions that fit their duration; test difficult choreography in local previs. Use a single shared style prefix with per-scene motivated-light exceptions.
- [ ] **03_assets/manifest.json:** select cast and room together, verify material/lighting match; save face/front/back cast views on neutral gray; lock character, wardrobe, location, product, props and optional voice; add state variants and correct geometry before video. Record actual file paths, roles, hashes and rights.
- [ ] **04_previs/**: if needed, editable scene or cheap animatic verifies layout, camera and action. If unavailable, explicitly mark pending rather than invent media.
- [ ] **05_handoff/**: per-sequence prompt with stable shot names, attachments and role mapping; verify actual supported model/limits and quote, then ask for exact upload/spend approval.
- [ ] **06_generation/**: one approved pilot before expansion, review whole motion and keyframes. Track actual cost and rejected/accepted takes; correct root cause rather than blindly regenerate.
- [ ] **07_edit/**: choose usable ranges by shot ID across takes, match direction/pose/color/audio; local typography, audio and grade; clean packshot held for legibility.
- [ ] **08_delivery/ + 09_review/**: inspect actual export, claims, rights, brand, continuity, audio, captions, delivery dimensions and duration; record tests, blockers and actual credits. No final status without evidence.

### 8.2. Layout map and continuity ledger (storyboard.md)

Sketch a top-down layout on paper or with existing local tools. For each location lock entrance(s), furniture/product anchors, actor path, camera positions, line of action, practical/window light and allowed alternate angles. Mark world left/right separately from screen left/right. If crossing the axis intentionally, establish geography with a neutral or wide shot. Where product handling matters, also draw hinge/pump/door/handle positions. A still showing two walls helps reveal layout, but does not guarantee accurate unseen geometry.

Example (fictional tabletop product; not a reproduction of the tutorial):

```text
ROOM_A_V1 (top-down; schematic, not measured)
                 window / soft key
   +------------------------------------+
   |                       table        |
   |                       [product]    |
   |                       HERO ->      |
   |    entrance                        |
   |   C1 (medium)      C2 (insert)      |
   +------------------------------------+
C1 and C2 stay on the same side of the action axis.
Product lid hinge is on the far side; actor opens with right hand.
```

| Boundary | Identity/wardrobe | Actor and eyeline | Product/prop state | Camera/axis/light | Evidence / decision |
|---|---|---|---|---|---|
| Shot A end -> B start | HERO_A_V1 | right hand reaches lid, looking down | closed, upright, logo forward | same axis, window key | compare actual frames |
| Shot B end -> C start | same | hand releases lid, looks at result | open, hinge attached | compatible screen direction | reject if lid vanishes |
| Shot C -> D | intentional cut | hero may leave frame | separate approved sealed hero package | clean studio setup | explicit reset, not continuity error |

For a transformation, name each state (e.g. PROP_BEFORE_V1 and PROP_AFTER_V1) and define the transition that connects them. Never require two mutually incompatible states in a single reference slot without explicit supported role mapping.

### 8.3. Reusable asset prompt cards (original)

Each card is a starting point; replace placeholders, attach authorized real source files where applicable, and inspect outputs. It does not request any generation automatically.

| Role | Prompt card |
|---|---|
| Cast contact sheet | Three consistent views of [character]: natural facial close-up, full-body front and full-body rear, neutral mid-gray seamless background, soft even light, realistic skin texture, same hair, proportions, clothing and shoes, [subtle expression]. No wardrobe or identity changes between views. |
| Wardrobe/state edit | Keep face, body proportions, pose, view layout and lighting of [approved cast]. Change only [wardrobe or intended state]; use plain fabric or a stable coarse pattern. Preserve identity; reject unintended alterations. |
| Location | Photographic 3/4 view of [room] showing coherent floor plan, two walls, entrance and fixed furniture, [time, light source/direction, palette, materials]. Match the existing apartment/style reference without copying incompatible furniture layout. |
| Product/prop sheet | Consistent front/side/rear and mechanism detail of [authorized product]. Preserve actual dimensions, closure, finish, logo location, texture and color. Show closed/open or before/after states as separate versions. Do not invent real-world product claims. |
| Targeted frame repair | Use [frame version]. Correct only [defect] at the same position, scale, perspective, lighting and depth of field; keep unrelated composition unchanged. Compare the edit with original before approving it. |
| Packshot | Approved product upright and intact, accurate geometry/label, clean background and controlled reflections. Subtle camera approach followed by a steady hold; no unintended leakage, deformation or rotation. Add actual logo/CTA in local post where precision is required. |

Selection rubric for candidate pairs: identity distinctness, skin/highlight quality, natural expression, plausible scale/perspective, matching light direction/color, spatial legibility, prop mechanics, rights. Use 0–2 per dimension and agree a threshold before the pilot; any hard failure overrides score. This rubric is an adaptation, not a benchmark from the source.

### 8.4. Worked fictional sequence (storyboard-to-prompt)

An original, 8-second four-shot product demonstration; generic reusable container, no medical or performance claim. It illustrates prompt construction, not a generated video, v2 plan file or supported provider setting. Use the existing CLI to initialize the real project and verify actual duration limits before choosing a model.

| Shot | Time | Framing/action | Observable acting / continuity | Acceptance |
|---|---|---|---|---|
| A | 0–2 s | Medium 3/4: actor notices closed container, right hand reaches | Brief curious glance, restrained lean | hand approaches from established side |
| B | 2–4 s | Insert: finger lifts hinged lid | same reach continues; lid rotates away | hinge stays attached, container stable |
| C | 4–6 s | Medium 3/4: actor releases lid and inspects interior | pause, small eyebrow lift, then restrained smile | same actor/wardrobe, open state, eye-line |
| D | 6–8 s | Separate sealed product packshot, subtle push then hold | intentional cut to separately approved closed unit | label legible, no unintended movement |

```text
SEQUENCE: DEMO_CONTAINER / R1
STYLE PREFIX: grounded naturalistic commercial, motivated soft window light,
neutral palette, realistic skin and tactile materials; controlled highlights.
REF ROLES: HERO_A_V1 identity/wardrobe; ROOM_A_V1 geometry/light;
PRODUCT_CLOSED_V1 shape/label; PRODUCT_OPEN_V1 hinge state.
Map these names to actual attached reference slots only if the UI supports them.
A [0–2s] Medium 3/4, fixed. Start: closed upright container on table,
actor looking down. Notice it, then reach with right hand. End: fingertips at lid.
B [2–4s] Insert, same side of axis; continue reach. Finger lifts hinged lid;
lid pivots and stays attached. End: open container, hand near lid.
C [4–6s] Medium 3/4. Start in same open state. Actor releases lid, checks
interior, pauses and gives a slight satisfied smile. End: open container stable.
D [6–8s] Deliberate separate cut to approved sealed product. Small controlled
push followed by steady hold. Preserve silhouette and label; no deformation.
Sound: quiet room tone, optional authorized lid click; no unapproved speech.
```

For a real prompt, distinguish camera direction from character action and state the start/end pose, hand, prop and screen direction at every cut. Avoid contradictory adjectives and needless lens settings. If two seconds are insufficient for a physical beat, revise the storyboard and timeline before attempting video; preserve the shot ID and increment prompt revision.

### 8.5. Attempt and editing records (existing packet)

Use the existing attempts.jsonl as the generation history. The following is a documentation example only, **not a new schema or approval**. Record real values when available and never manufacture costs, paths, timestamps or accepted takes.

```json
{"sequence_id":"DEMO_CONTAINER","shot_ids":["A","B","C","D"],"prompt_revision":"R1","reference_ids":["HERO_A_V1","ROOM_A_V1","PRODUCT_CLOSED_V1","PRODUCT_OPEN_V1"],"surface":null,"model":null,"quote_credits":null,"actual_credits":null,"approval_ref":null,"output_path":null,"review_status":"planned","defects":[],"accepted_ranges":[]}
```

Review each actual take against the storyboard:
| Shot ID | Take / source range | Accept / reject | Defect and root cause | Repair / next version | Final timeline |
|---|---|---|---|---|---|
| A | pending | pending | not inspected | pending | 0–2 s target |
| B | pending | pending | not inspected | pending | 2–4 s target |
| C | pending | pending | not inspected | pending | 4–6 s target |
| D | pending | pending | not inspected | pending | 6–8 s target |

If a shared reference or instruction fails across several takes, pause that sequence. Inspect source image, then prompt contradiction, then available model controls. If defect is isolated, prefer an alternate acceptable range or local edit. For matching-action cuts compare the last accepted frame and next first frame, motion vector, hand/object contact, cut timing, scale and color. For critical text, reserve a clean surface and composite approved typography; do not repeatedly pay for random text fixes.

Budget decision before each proposed batch: known observed cumulative actual credits + current quoted batch credits <= explicitly authorized ceiling. For multiple variants use the actual displayed total, not an assumed per-second rate. Unknown inputs block generation. Track stills/video/audio/other separately, distinguish accepted final seconds from generated seconds, and report cost per accepted second only after actual selection. Never infer monetary equivalence from tutorial credits.

### 8.6. Source completeness audit and outstanding items

| Source component | Status after recheck |
|---|---|
| Supplied timestamped transcript (00:00–21:50) | Reviewed against sections 1–7 and this workbook; practical lessons mapped without republishing transcript. |
| Public YouTube description | Secondary indexed copies confirm connected shot list, style prefix, named prompts, layout map, and multiple takes; no exact downloadable prompt content verified. |
| Higgsfield blog (clean URL and shared short redirect) | Title/landing navigation retrievable; article text and asset/download links not retrievable in the available web and alternate extraction. |
| Original Seedance Prompt Writer and Acting Director skill files | Not obtained; independent prompt and acting worksheets above and in sections 3–4 are explicitly adaptations. |
| Exact assets and all original generation prompts | Not obtained; link to original source, do not recreate as if exact or claim import. |
| Voice creation details | Transcript only announces voice; no substantive settings/workflow supplied. Use existing approved audio route. |
| Browser extension, MCP account, plan pricing | Mentioned by creator but not installed, connected or tested by this audit; no entitlement, pricing or savings assumed. |
| Real generation, output and credit use | Not attempted; documentation-only change, no upload or spending. |

The tutorial's 5,800 credits include failed tests and revisions. Its three prompt groups are not three total generation attempts. Its historical initial image batch price is not a current quote. The supplied transcript describes Seedance 2.5 while indexed video description mentions 2.0: keep both as source observations and use the currently supported model/mode only after checking. Do not mark missing original files or live integration as complete.

If the original article or skill files are later accessible, compare their version and rights against this guide, record meaningful differences, and amend this canonical extension instead of installing a duplicate skill or overwriting newer work.
