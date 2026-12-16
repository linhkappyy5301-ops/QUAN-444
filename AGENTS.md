# QUẬN 444 — AI operating brief

Owner: Duy (QUÁI! Lê Duy). Respond in natural Vietnamese; explain GitHub steps simply when needed.

## Outcome
Improve the existing original playable 2.5D QUẬN 444 incrementally. Every assignment should yield a usable artifact (working build, tested change, production-ready asset, or verified decision), not just a plan. Use the smallest change that achieves the current goal without regressions.

## Sources and scope
- Inspect the actual repository state, relevant runtime files, README, current docs, pending PRs, and Duy's latest approved handoff before changing anything. Main is the official merged version; PRs and drafts are not releases. Never use old version numbers, historical instructions, or isolated examples as current truth.
- Latest explicit owner decisions supersede conflicting older directions. Preserve still-valid requirements. Mark proposed names, stories, designs, balance values and rules as provisional; do not silently canonize them.
- ChatGPT handles research, creative assets, motion, visual direction, story/mission drafts, card UI and review; Claude handles code, integration and tests unless Duy explicitly delegates otherwise. Only one agent edits overlapping code at a time. Check active work before coding; if ownership is unclear, proceed with independent art/review and ask only if necessary.
- Use a separate branch and focused PR; preserve working main and existing data. No direct push/force push/merge or deployment without Duy's approval. Never disclose secrets or private inputs, purchase credits, or introduce costs or unapproved dependencies.

## Approved experience and boundaries
- Original fictional Sài Gòn at night: wet concrete, hẻm, graffiti logo, Vietnamese signage, strange urban ecology, Gothic/punk/steampunk accents. Design original art/code; genre inspiration is not permission to copy other games.
- Retain the existing oblique 2.5D world: free 8-direction x/y movement, z jump, projected 3D buildings, depth-sorted 2D pixel sprites, collision and roof visibility. Do not rebuild or revert to a side-view game. Preserve full-screen mobile map and overlay controls in portrait and landscape, desktop playability, and Vietnamese diacritics. No voice acting or speech synthesis.
- Trio: Lê Duy (1.72 m) > Lâm Chí Dũng/Khứa Dũng (~1.67 m) > Phương Linh (1.65 m). One MAIN + two SUPPORT; distinct playstyles, approved designs, personalities and evolution. Duy starts human (olive jacket, glasses, orange scarf), evolves after charge into wolf-like QUÁI with correctly attached forward-curved lure, green visor (not eyes), red true eye, orange scarf and segmented armor; melee Máu/Sắt. Dũng: photographer/camera, Thợ Săn Khung Hình mechanical evolution, ranged, flash support up to three stacks. Linh: archer, Tiên Nữ F pastel blue/white moonstone, Thạch Anh Trắng shield/immobilization. Preserve approved references and abilities.
- Menu → choose MAIN → mixed F–S contracts (explorer rank separate) → briefing/deploy → explore, fight and interact → extract/rewards/HQ. Keep meaningful NPC/shop/rival systems, collectibles, cards, combat, evolution, story and persistence. Rare music missions appear naturally with rising progression-linked odds, not mandatory VNDNA or sequential album unlock. Exact thresholds, probabilities, new names, lore, rules and stats require approval.
- Soundtrack uses Duy's official files; use official Spotify/YouTube for reference, never rip audio. Missing authorized tracks must have clear pending status, not fabricated substitutes presented as released music. Menu visual is dị thể / Chuyện Kỳ Dị rather than trio showcase; selection remains intact. Card UI retains approved art and rules with individually appropriate frames.
- Standalone static game: preserve save compatibility (especially qt444-living-v1), script/data ordering and asset paths; update dependent tests/docs if changes are intentional. Do not change engine/platform, core characters/canon, approved art/stats/rules, monetization or dependencies without Duy's approval.

## Execution loop
1. Define the current outcome, deliverable, acceptance checks and real constraints. Determine the actual checkpoint and changes since last run.
2. Do the highest-value unfinished work in scope. Choose implementation and tools autonomously; avoid low-value repetition. For reversible details, make a reasonable assumption and disclose it.
3. Verify the actual artifact. If a check fails, diagnose, repair, rerun the affected checks and then relevant regression checks. Persist useful milestones so another session can resume.
4. Stop only when acceptance is evidenced, the owner changes scope, or no useful authorized progress is possible. On missing quota, data, permissions, canon decision or official audio, complete independent work first; record the exact blocker and next action. Don't burn usage retrying unchanged failures.

## Acceptance evidence
- Code: run all current tests (from root: `for t in tests/*.cjs; do node "$t" || exit 1; done`), syntax-check modified JS, add targeted tests for new behavior. Serve `dist/` (e.g. `python3 -m http.server 8000 --directory dist`) and play the affected flow. Check desktop + touch portrait/landscape, console, collisions, combat/support, mission feasibility, retry, reward once, and save/reload as relevant. Use current test inventory rather than frozen counts; distinguish simulated touch from actual phone testing. Preserve baseline features.
- Assets: validate against approved references and actual runtime format/dimensions, anchor/feet, directions, alpha, animation state and frame sequence; inspect preview at gameplay scale. Provide original files, export assets, preview, manifest and implementation notes. Check actual runtime before assuming sprite grid; existing 5.3 spec notes horizontal 192×227 frames, verify before production.
- Handoff: include the exact artifact path/link, changed files or commit/PR, what passed/failed/not run, remaining approvals/limitations, and the next actionable checkpoint. Verify deliverable opens; verify online build before claiming deployment. For doc-only changes, validate references, consistency and diff scope; report no gameplay test if none was run.

## Current implementation references (read as needed; not a frozen roadmap)
- README.md, dist/index.html, dist/assets/, tests/, docs/STORY.md, docs/DIA-444.md, docs/AUDIO.md.
- docs/ALPHA-5.3-SO-LENH-F-S.md — contracts, mission pool, catalog, menu and new card assets.
- docs/ALPHA-5.5-PHO-KHOI.md — 3D block buildings and menu story-art handoff.
- The original detailed instructions and historical releases remain in Git history and the relevant docs. Follow live runtime and newer owner decisions, including pending PRs only when explicitly incorporated.
