# Agent completion and project gap audit / Ajan tamamlama protokolü

This is a continuation protocol, not a claim that an agent is running in the background. Apply on an authorized project task. The public [BACKLOG.json](BACKLOG.json) tracks generic studio work; the target repository's rules control private findings.

## Start every continuation by inspecting reality
1. Read target AGENTS.md, README, STATUS, ROADMAP, tests, manifests, existing code and latest commits; check actual tool availability and current working tree. Compare the previous backlog to the current files. A past summary is not proof. Do not overwrite uncommitted changes.
2. Define desired output and compare existing capabilities to acceptance criteria. Identify missing assets, integrations, code, security, licenses, documentation, tests, accessibility, output formats and handoffs. Decide what is truly needed for this project rather than indiscriminately installing every tool. Prefer reusable existing implementation over new repos or duplicate systems.
3. Record findings in the authorized target's own task/roadmap file; if none exists use a local gap ledger based on PROJECT_AUDIT_TEMPLATE.md. If repository is public, omit private names, paths, credentials, customer media and restricted content. Private project details stay in that project or its authorized private workspace.
4. Choose the smallest high-value next step: P0 blockers/security/correctness, P1 deliverable/automation, P2 polish. Resolve prerequisites first. Mark irrelevant tasks not_applicable with rationale. Revalidate any claimed completed work when relevant.

## Execution loop
For each unblocked task in scope: inspect -> plan -> implement actual files -> run relevant tests -> inspect output -> fix failures -> re-test -> update ledger with evidence. Complete useful independent work even when one task is blocked. Do not stop at a recommendation when the authorized local implementation is feasible. Keep changes focused and reversible, preserve existing behavior and source/asset rights. Add tests for changed code, including failure cases. Record new discoveries as tasks with stable IDs, dependency, priority, acceptance and owner decision needed. Do not invent output or evidence.

No general authorization to access other repositories, run arbitrary downloads, modify access, spend credits, upload private files, publish or deploy. Obtain explicit permission for these when needed; follow stricter target policies. Do not weaken MCP sandbox. Never submit cloud jobs automatically. Missing runtime, original files, permissions, or budget are blockers; state exact next command/needed input and complete unrelated safe work. A documentation or mock result does not satisfy a real render or integration acceptance criterion.

## Evidence and write-back
- Status: pending, in_progress, blocked, not_applicable, done. Only mark done when actual acceptance evidence exists; partial work stays pending/in_progress with note.
- Evidence: changed paths, actual commit SHA if pushed, test command + exit code + tool version + date, artifact path/hash or metadata, visual review, actual credits where applicable. Never store secrets or private media in public records.
- Update relevant README, AGENTS only when instructions change, STATUS/ROADMAP, test docs and changelog consistently. Keep generic changes here; project-specific changes in authorized target repository. Don't copy private records back to public toolkit.
- If authorized to push: inspect exact repo, branch, visibility and diff; prefer scoped commits and normal non-force push, respect protected branches. Verify remote commit and file content. Local commit is not remote push. Do not create a new repo unless necessary and authorized.
- Stop when task scope and acceptance satisfied, or remaining work requires unavailable dependency or user decision. Report what is done, tests actually executed, open tasks, blockers, and precise next action. No claim of indefinite self-running work.

## Definition of done
A task is done only when its deliverable is present, code and actual output tested at the required level, security/rights checked, status recorded with evidence and remote write verified if requested. Passing pure logic tests is not a Blender smoke test; a Blender preview is not final Higgsfield output. A/B savings require measured credit data.

## Continuation prompt
"Read AGENTS.md, the previs skill, this protocol and BACKLOG.json. Inspect the actual target repository and environment; discover new gaps, prioritize them, implement all feasible authorized tasks, validate outputs and update the project's own ledger with evidence. Continue independent tasks when blocked. Push scoped changes only to the authorized repository, verify remote files, and report exact outstanding items. No external upload, paid generation, deployment or access change without explicit approval."
