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
