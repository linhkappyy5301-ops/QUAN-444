# QUẬN 444 — ALPHA 3.0 MASTER DEVELOPMENT PROMPT
## LIVING DISTRICT UPDATE · 16 December 2026

**Project:** QUÁ TẢI: QUẬN 444 (QUÁ TẢI TẠI TÔN ĐẢN)  
**Existing playable build:** https://qua-tai-quan-444.simplepike4.chatgpt.site  
**Purpose:** Continue development of the existing game, not a clean-room rebuild. This is a consolidated working specification for future developers and AI agents.

**Provenance:** Sections 1–37 are a reconstructed working baseline from the prior game-development discussions, existing playable build, and established user decisions. They are not a verbatim recovery of the original ALPHA 3.0 prompt. Sections 38–50 faithfully integrate the user's Living District requirements and supersede earlier conflicting mission-selection instructions. Everything not yet approved explicitly (NPC names, locations, stat values, balance, proposed lore, card rules) is provisional; the game prototype is not automatically canon.

## CORE GAME — RECONSTRUCTED BASELINE

### 1. Project identity
Develop an original Vietnamese pixel-action platformer set in the fictional QUẬN 444 universe of QUÁI! lêDUY. Combine anomaly hunting, exploration, specimen documentation, crystals, companion support, character evolution and collection. The district should feel recognizably Vietnamese, surreal and unsettling, not like a generic fantasy city.

### 2. Continuity and implementation
Extend the existing game, preserving approved art, characters and mechanics. Inspect the current code and assets before modifying; do not replace approved features with simplified mockups. Prioritize playable mechanics and stable controls; keep releases versioned.

### 3. Visual direction
Detailed 2D pixel art with atmospheric depth and layered parallax (a 2.5D feeling without turning the current game into a 3D prototype). Side-view movement, silhouettes, weather, illumination, wet concrete, signage and old buildings. Use earth red, worn charcoal, orange highlights and neon green; preserve the existing approved night-city art.

### 4. Main-menu identity
Use the previously approved QUẬN 444 graffiti wordmark and original Saigon night background. Do not replace these with copied user references or newly generated unrelated art. Enhance with original accents only. Clear START, headquarters, instructions, audio settings, character frame and explorer profile. Avoid unnecessary clutter.

### 5. Setting
A strange fictional district at the edge of everyday Saigon. Urban anomalies, local communities, work, secrets and investigation coexist. Respect the established QUẬN 444 and txn đxn world; do not canonize new events, organizations or geographical claims without approval. Use original Vietnamese street details, not generic cyberpunk.

### 6. The Trinity System
Three selectable central characters: QUÁI! LÊ DUY (Hunter), LÂM CHÍ DŨNG / Khứa Dũng (Archivist), PHƯƠNG LINH (Crystal Archer). One MAIN; two SUPPORT companions. Switch MAIN between missions, not arbitrarily during encounters. Supports appear temporarily for meaningful abilities rather than constantly following on screen. AI support is optional/configurable; manual calls remain.

### 7. Character selection
Display recognizable base-form artwork, role, height, health and playstyle for the three heroes. All three can complete shared progression. Distinguish MAIN and SUPPORT roles and show evolution forms without starting a mission transformed.

### 8. Lê Duy human form
Height 1.72 m, tallest of the trio. Dark hair, glasses, olive technical jacket, dark hoodie, orange scarf, cargo pants and boots. Use the provided/reference-approved design. Cautious silhouette separation and accurate accessories in pixel sprites.

### 9. Lê Duy monster form
Keep the approved chibi/pixel translation of the wolf-like biological head: organic black/gray spiked armor, two translucent green visor plates, red true-eye spark, an anglerfish-like forward antenna/lure, sharp teeth, rusty orange scarf, worn segmented gray-red armor, shoulder canister/tubes, cargo pants, boots. Preserve antenna direction, scarf, proportional anatomy and silhouette across animations.

### 10. Lê Duy combat and progression
Base human melee; successful combat accumulates evolution charge. When enough combat experience and energy are earned, activate Quá Tải and transform temporarily. Monster form enhances attacks, range and speed. Avoid instant unlimited transformation. Use Máu and Sắt; specific damage/charge values remain tunable.

### 11. Khứa Dũng base form
Lâm Chí Dũng, about 1.67 m; slightly taller than Linh. Glasses, photographer gear, backpack and camera, approved visual silhouette. Friendly humorous personality and field documentation. Camera flashes mark enemies and offer ranged electrical/data combat.

### 12. Dũng evolution
A mechanical field photographer / Thợ Săn Khung Hình: scavenged electronic components, cables, exposed circuit modules, camera lens systems, headset, tactical streetwear, teal/electric accents. Keep the human identity recognizable and make the mechanical outfit visibly distinct from Lê Duy's biological transformation. Final art subject to approval.

### 13. Dũng support
Temporary entrance, camera flash and repeatable cooldown-based buffs to MAIN attack, attack speed and energy/ultimate charge; mark weaknesses. Allow limited stacking and refresh, not infinite inflation. The player can call repeatedly within cooldown limits. In evolved form, use stronger data/photography effects.

### 14. Phương Linh base form
Height 1.65 m. Dark hair, glasses, practical white blouse/checkered vest inspiration and suitable archer gear; recognizable body proportions. Ranged crystal bow and safe positioning, crystal identification and extraction.

### 15. Phương Linh evolution
Tiên Nữ F, a pastel blue moonstone/lunar crystal fairy form. Pale moonlight, blue-white crystalline facets, ethereal silhouette and bow, distinct from the red and neon green of Lê Duy. Avoid default purple as the primary evolved palette. Retain recognizable identity and approved design.

### 16. Linh support: THẠCH ANH TRẮNG
Official ability name for the current game prototype is Thạch Anh Trắng. Temporarily appears, uses white/pastel-blue crystal bow power, forms a protective shield and crystallizes enemies in place. Bosses receive shorter controlled duration. Cooldowns and shields must be readable.

### 17. Player controls
Keyboard and touch support: left/right, double jump, attack, dodge/dash, scan/interact, two support buttons, transformation, pause. Provide clear button feedback, responsive layout and separated movement/action zones; do not squeeze controls into a cramped overlay. Landscape-friendly and usable in portrait; respect safe areas.

### 18. Game feel
Smooth horizontal acceleration, camera tracking, jumping and platform collisions, readable hit effects and enemy telegraphs, short invulnerability after damage, precise touch and keyboard inputs. Give meaningful feedback for resource pickup, ability readiness, enemy stun and successful hits. Ensure the character can traverse mandatory gaps.

### 19. Combat readability
Enemies have health, states, telegraphed attacks, weakness marks, stun/freeze, and distinct behavior. Give the player time to react. Apply real damage and cooldown rules consistently, including AI support. Boss behavior should be more than a recolored regular monster.

### 20. Anomaly design
Use original creatures and anomaly profiles consistent with QUẬN 444. Existing examples include Mồm Cống and smaller tunnel/city creatures. Propose new designs only as provisional. Keep names, lore, rarity and ecosystem coherent; avoid arbitrary canon additions.

### 21. Crystals and elements
Collect visible crystals (existing Máu and Sắt types) with clear feedback. Expand element and crafting systems cautiously: electrical, water, botanical and crystal concepts are possible where supported by approved lore. Do not make unsupported element pairings canon. Balance resources and avoid mandatory grinds.

### 22. Evolution rules
All three heroes have a distinct basic and evolved form. Gain charge through combat and legitimate actions; display readiness and duration. Maintain visual transitions with sound, particles and sprite changes. Transformations reset appropriately at mission boundaries.

### 23. Scientific/photographic observation
Allow scan/photographic analysis of anomalies and specimens. Store collected evidence in a readable archive. Show object name, type, description and collection state. Dũng can improve analysis and contribute contextual support. Do not use photography as decoration alone.

### 24. Specimen collection
Discover and scan original Hoa Huyết, Sắt Sống, Bào Tử Cống and future approved specimens. Distinguish specimens from crystals and enemy kills. Track discovery and research persistently. Never require a specimen not present in the selected map.

### 25. District environments
Preserve existing two playable environments: Chung Cư Khu A and Cống Ngầm B3. Expand with original Saigon rooftops, apartment courtyards, street markets, wet alleys, utilities and clandestine locations as production permits. Maps should offer traversal, visual depth, points of interest and mission context.

### 26. Boss encounters
Existing Mồm Cống is a distinct major encounter in B3. Give telegraphs, phases, weakness scanning, varied attacks, visual scale and appropriate difficulty. Only require boss defeat for contracts that specify it. Later bosses need approved lore and art.

### 27. HUD
Show MAIN portrait/form, HP, energy, evolution charge, support cooldowns, minimap, mission progress, resources and active effects. Use pixel-compatible panels while keeping text legible. Do not block the player's important movement view. Show danger warnings briefly.

### 28. Menus and game state
Menu → select character → contract board → detailed briefing → equipment preparation → deploy → objectives → extraction → headquarters. Pause without losing progress; distinguish abandon with confirmation. Restore controls and timers on resume. The expanded flow in section 38 supersedes this outline.

### 29. Rewards
Reward successful contracts with explorer XP, currency, crystals, research and eligible collectible cards. Optional goals provide extra rewards without blocking extraction. Prevent duplicate completion rewards. Failure should be recoverable and not erase persistent progress.

### 30. Equipment and upgrades
Maintain gear, HP/attack upgrades and inventory between missions. Equip meaningful consumables or gear prior to departure. Balance costs, effect duration, limits and benefits. Clearly distinguish temporary buffs from persistent upgrades; no permanent inflation via repeatedly purchasing temporary effects.

### 31. Collectible cards
Use the user's original QUẬN 444 card concept: artwork-led original cards, readable stats and identities, distinct character themes, rarity and research/collection. Card art and gameplay stats require separate approval. Prototype rewards may introduce placeholders; final cards should follow the approved Card Design Bible, not reuse one character's frame for everyone.

### 32. Card Duel
A functional separate optional mode at headquarters. Collect cards, choose cards, compete against NPC AI, earn modest rewards. Current demo uses a three-round rock-paper-scissors style interaction among Máu/Điện/Sắt; this is an explicitly provisional mini-game, not final TCG rules. Never claim a complete card game from a prototype.

### 33. Music direction
Menu, exploration and combat should have original atmospheric instrumental beats: experimental Saigon hip hop, strange urban texture, Vietnamese sonic character. Preserve approved demo music where available. Do not play the artist's released songs as the default soundtrack. Keep music settings and handle browser autoplay via user gesture when required.

### 34. Voice, narration and sound
Add Vietnamese opening narration, contextual dialogue and short ability callouts. Include subtitles and a voice toggle. Use distinct speaking styles, avoid repetitive chatter, keep music below dialogue where feasible. Browser system narration is a fallback, not professionally recorded character voice acting. Sound effects support hits, jumps, crystal pickups and cues.

### 35. Music-inspired narrative
Research actual releases by QUÁI! lêDUY; use verified titles/themes as names of contracts, anomalies, locations, radio chatter, graffiti and hidden clues. Do not fabricate releases or quote lyrics. Do not make any unverified interpretation or invented lore official.

### 36. Persistence, performance and accessibility
Persist XP, currency, equipment, crystals, cards, relationships, research and completed contracts. Current browser demo uses local storage; future cloud persistence requires explicit infrastructure and consent. Avoid unnecessary network dependencies, maintain stable frame rate, readable UI, keyboard support and touch input.

### 37. Development, testing and canon safeguards
Treat the prototype as non-canon where not confirmed. Preserve approved artwork, names, heights, lore and moves; clearly label new proposals. Test the existing build before and after changes; run data and functional tests for goal feasibility, combat, supports, UI, completion, reward deduplication and persistence. Maintain a versioned release and exact playable public link. Never mistake a visual prototype for a fully implemented system.

---

## LIVING DISTRICT — USER'S ADDITIONAL REQUIREMENTS

### 38. Updated gameplay flow
1. Atmospheric instrumental beat in main menu.
2. Choose one of the three central characters as MAIN.
3. Automatically assign other two as AI SUPPORT.
4. Enter randomized mission interface.
5. Review F-to-S-rank contracts.
6. Select mission.
7. Review client, briefing, objectives, rewards.
8. Prepare equipment and deploy.
9. Explore, interact and complete objectives.
10. Return to headquarters and receive rewards.
11. Upgrade characters, inventory, cards or Card Duel.
12. Select a different MAIN for the next mission.
This flow supersedes conflicting earlier mission selection instructions.

### 39. Randomized contract board
Dynamically generate contracts across all seven ranks F, E, D, C, B, A and S, respecting unlocked difficulty/player progression. Each displays title inspired by a verified QUÁI! lêDUY release, rank, category, client name/portrait/dialogue, location, primary/optional objectives, recommended MAIN, estimated danger and rewards. Include randomized selection. Vary objectives, locations, monsters, clients and conditions meaningfully; validate goal feasibility. Recommendations must not be hard character locks.

### 40. Local clients and NPCs
Create original Vietnamese district inhabitants: motorcycle taxi drivers, street food vendors, mechanics, scrap collectors, merchants, underground gang leaders, radio operators, apartment residents, guards, researchers, photographers, crystal collectors, local business owners and independent hunters. Recurring NPCs need unique names, recognizable appearance, personality, speech style, occupation, motivation, preferred contracts, relationships with trio and trust progression. Use organic Vietnamese dialogue suited to the individual rather than generic quest-giver lines. Introductions include short dialogue, portrait and optional Vietnamese acting.

### 41. Client reputation and contract progression
Persist relationships, improve trust through contracts and unlock higher-paying missions, secrets, special rewards, discounts, rare resources, exclusive encounters and story events. Different reliability/motivation; some clients may omit information, but failures must not depend entirely on information impossible to discover. Do not portray all underground characters as hostile or untrustworthy.

### 42. Rival explorer system
The trio is not the district's only hunting team. Introduce unique original rival explorers, appearances, equipment, personalities, skill specializations, compositions, motivations and persisted relationships. Dynamic behaviors: competing for bounties, rewards, crystals, photographs and specimens; negotiation, sharing, temporary cooperation, information trading, assistance, possible ambush, becoming recurring allies or enemies. Make gameplay meaningful, not ordinary enemy recolors. Not all rivals hostile. Offer cooperation, negotiation, competition, avoidance or combat where appropriate.

### 43. Dynamic mission events
Modular weighted events tied to location, mission type, difficulty and progression. Possible events: rival arrival, monster mutation, rare anomaly, hidden crystal deposit, radio emergency, environmental hazard, missing civilian, injured explorer, abandoned specimen, secret merchant, power outage and surprising boss. Avoid excessive interruptions; preserve readability and make required objectives always possible. Replaying a mission should produce varying stories.

### 44. Interactive urban environment
Functional initial sites:
- **Quán Cơm Sườn:** buy meals, restore HP, temporary stamina/defense, optional party conversation.
- **Trạm Radio:** warnings, rumors, secret missions, music references, local broadcasts.
- **Tiệm Sửa Xe:** repair equipment/armor, improve mechanical devices.
- **Cà Phê Cóc:** restore energy, cooldown benefit, rumors.
- **Tiệm Rửa Ảnh:** develop photographs, analyze evidence, enhance anomaly research; Dũng specialization.
- **Tiệm Cầm Đồ:** buy/sell/exchange eligible gear/cards/unusual items.
- **Xe Nước Mía:** quick stamina recovery and temporary movement benefit.
Possible later: crystal workshops, street markets, convenience stores, apartment courtyards, clinics, abandoned cinemas, research stations, telephone booths and rooftop shelters. Every location should have a functional purpose.

### 45. Temporary support effects
Implement timed/limited HP and energy recovery, stamina, temporary armor, movement speed, reduced cooldown, extraction, photography, summon efficiency, anomaly detection and environmental resistance. Display active effect, duration, remaining uses. Balance costs and stacking restrictions; prevent permanent stat inflation via repeat purchases. Values provisional until testing.

### 46. Character-specific interactions
Lê Duy: biological recovery, armor reinforcement, bounties and combat. Linh: identify/extract crystals, element gear, detect resources. Dũng: development of photos, evidence, card research, summon support and information. The two supports may contribute contextual assistance/dialogue. Keep shared progression accessible to all suitable MAIN characters.

### 47. Environmental storytelling and music references
Integrate the verified discography as radio, graffiti, NPC dialogue, posters, documents, monster behaviors, broadcasts, background details, missions and secrets. Do not require released tracks to play. Original atmospheric instrumental soundtrack remains separate from music-inspired worldbuilding.

### 48. Party dialogue and personality
Short, contextual friend/team conversations in preparation, exploration, meals, repairs, discovery, monster/rival encounters, successes, failures and headquarters returns. Lê Duy ambitious/adventurous/curious; Linh values planning, stability and safety; Dũng documents events, friendly and humorous. Natural disagreement without inventing major canon conflicts or relationship changes. Limit repetition.

### 49. Living district persistence
Keep NPC reputation, rival relationships, discovered anomalies, unlocked merchants and secrets, completed contracts, research, equipment, crystal/card inventories. React to previous choices when feasible; recurring characters remember important encounters. Do not reset all world state after every mission.

### 50. Implementation priority
First: character + mission flow, randomized contracts, F–S, client portraits/briefings, at least three distinct clients, at least three functional urban locations, one meaningful rival encounter, persistent rewards. Then expand NPCs, reputation, rival teams, events, character-specific interaction, merchants, dialogue, music Easter eggs. Prioritize functional mechanics above decorative UI. Test interactions, rewards, buffs, companion/rival behavior and persistence. All new names, locations, stats/story details remain provisional pending approval. Goal: district where anomaly hunting is a profession and residents live their lives, competing explorers exist, and every mission can become a different story.

---

## ALPHA 3.0 — IMPLEMENTATION HANDOFF (CURRENT PUBLIC VERSION 3)

Integrated into existing V2 code. Existing Saigon city/sewer art and character sprites retained, approved graffiti restored. Added new original portraits for Chú Bảy Xe Ôm, Cô Ba Sườn, Tín Radio, Vy Sửa Xe, Mai Kính Gỉ and Ông Năm Ve Chai (all provisional). Three randomly rolled contracts with rank filters and XP thresholds; F rank starts available, other ranks unlock over time. Two maps retained; primary/optional goal generation bounds checked. HQ contains inventory, gear, upgrades, relationship profiles and early Card Duel. Seven sites have one-use-per-mission services. AI supports can be disabled; both manual supports work. An initial rival encounter is guaranteed until first completion; later encounters are weighted, with cooperation, race, negotiation or avoidance, and actual aid/bonus mechanics. Other random events include hidden crystal collection, mutation, radio and environmental energy loss. Persistent currencies, gear, XP, relationships, discovered specimens, history and cards are stored in browser-local storage. Original beats play in menu/game after necessary browser gesture; narration/ability/short dialogue use Vietnamese system speech if available, with text captions.

**QA:** Node syntax validation; automated 7,000 generated contracts across ranks, rank gating, deploy, temporary location buffs, manual support, rival ally/race, single reward, local save/reload, re-deploy and Card Duel passed. Browser preview checked menu, character selection, contract board, deployment, purchasing rice meal and both manual supports. Public version 3 site opened and verified. This does not claim full playtesting of every rank, every route, or every phone model.

**Unfinished/next iteration:** more maps and enemy types; rich location-specific storefront art/animations; multiple fully defined rival teams, escalating rival behaviors (including hostile encounters where appropriate); expanded modular event types; deeper merchant unlocks/hidden quests and long-term NPC story reaction; more personalized dialogue/character-specific services; distinct professionally recorded voices; full TCG art and approved rules; cloud saves if desired; mobile device playtesting and balancing data. Values and names are provisional. Do not present these as fully realized production functionality.
