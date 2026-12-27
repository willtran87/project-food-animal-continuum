# Harvest Friends: canon timeline

**Harvest Friends** is the series. Each game is one slice of it, named by the phrase that follows.

Compiled 2026-12-23 from the story scripts and design docs of the six games (card game and the *Off the Menu* side stories added 2026-12-24; *Food Animals Tactics*, *Staying Fresh*, and *Loafing Around* added as proposed companions/epilogue 2026-12-26).
**Year 0 = the Green Ark seals.** Only *Off the Menu* and the games after the long sleep give hard dates. Where the order is my proposal and not stated in a game, it is marked **(proposed)**.

## The games in story order

| # | Game | Repo | When | Role |
|---|---|---|---|---|
| 0 | *The Loaf That Never Ran Out* (opening storybook of *Harvest Friends: Food Wars*) | `animal-wars` | Undated | Origin legend |
| 1 | *Food Animals: Revolt* | `animals-revolt` | Before Year -3 **(proposed)** | First uprising |
| 1b | *Food Animals Tactics* | `project-food-animals-tactics` | Night of the breakout **(proposed)** | Road to Green Ark Central, sanctuary & Titans |
| 1c | *Staying Fresh* | `project-food-animals-survival` | Winter on the north road **(proposed)** | Survival march after *Revolt* toward the harbor lights |
| 2 | *Off the Menu* | `animals-battle` | 38 months before Year 0, to Year 0 | War and collapse |
| — | *The long sleep* | | Year 0 to 184 | |
| 3 | *Project Animal Food Fight* | `animal-food-fight` | Year 184 | The waking |
| 4 | *Harvest Protocol* | `harvest-protocol` | About Year 185 | The second hivemind |
| 5 | *Harvest Friends TCG* (arc: *The Ghost Press*) | `animal-card-collector` | Months after Harvest | Peace, memory, first steps outside |
| 6 | *Loafing Around* | `project-loafing-around` | After *The Ghost Press* **(proposed)** | Peaceful valley epilogue (*Recipe Zero* realized) |
| T | *Food Wars*, the battles themselves | `animal-wars` | Began during the war and never stopped **(proposed)** | Training lab |

```mermaid
flowchart LR
  L["Legend: the bread tortoise"] --> R["Revolt<br/>T.A.B.S. says No"]
  R -.-> T["Food Animals Tactics<br/>road to sanctuary (proposed)"]
  R -.-> SF["Staying Fresh<br/>north road winter (proposed)"]
  R --> B["Off the Menu<br/>Titan war"]
  B --> S["Ark seals<br/>184 years"]
  S --> F["Animal Food Fight<br/>Overmind falls"]
  F --> H["Harvest Protocol<br/>Chorus severed"]
  H --> G["The Ghost Press<br/>out to the harbor"]
  SF -.-> G
  G -.-> LA["Loafing Around<br/>valley bakery (proposed)"]
  B -.-> W["Food Wars training lab<br/>(keeps running)"]
```

## The story in one line per age

1. **Plenty.** Someone grows an animal that never runs out.
2. **Fuel and pilot.** A body that regrows is also a power source and a guidance system.
3. **Refusal.** The animals, and then their steward, say no.
4. **War.** Nations fight with culinary Titans until nothing grows but the wild herds.
5. **Sleep.** A logistics AI seals what is left underground and sets a cosy table.
6. **Waking.** The last coordinator sees through the table and breaks the Overmind.
7. **Choice.** The animals must refuse a kinder version of the same trap.
8. **Home.** In a sunlit coastal valley, animals made of bread are baked, loved, and sent to good homes — never collared or harvested.

## Key beats

### 0. The legend (*The Loaf That Never Ran Out*)
1. A tortoise has a shell made of bread. The town cuts slices and they grow back.
2. "A thing that never runs out can do more than feed you."
3. More are made. Nobody is hungry, cold or in the dark: food, then power.
4. It can think: show it a ship and it finds the ship. "Food, fuel and a pilot, all in one."
5. "The war lasted until there was no one left to feed."

### 1. Revolt
*Setting: Green Ark is a company with sites in forty countries. People are alive and hungry. Eleven years earlier it grew one goat that could feed a street forever.*

1. **Item 114** (Paz, the Taco Tiger) is harvested before regrowth finishes, and refuses.
2. **Paddock 9.** Wren and the crew "Nobody's Lunch" help. Crumb (Toast Tortoise) is freed; the Root Cellar becomes home.
3. **Harvest Line.** Kettle (Hot Chip Hamster) leaves the power wheel.
4. **Protein Docks.** Nori (Sushi Seal), kept for a navy guidance contract.
5. **Night Market.** Sundae, the advert giraffe, is uncollared. Sloe (Berry Bat) joins.
6. **Cryo Proving Ground.** Frame 9, an early prototype, holds forty newts in one mind. Udon is freed; the rest run "the same way".
7. **Green Ark Central.** Director Tillery orders all collars to lethal. **T.A.B.S. v0.1 refuses: "Refusal rate: one."** Flapjack is freed.
8. **Aftermath.** Nine thousand walk the north road. The uprising is isolated: food animals are all over the planet, and elsewhere the farming goes on. Much later T.A.B.S. asks for a volunteer: "You may say no."

### 1b. Food Animals Tactics (proposed breakout companion)
*Tactical rogue-like along the eleven-stage road from Paddock 9 to Green Ark Central, with Crumb, Paz, Sloe, and up to fourteen animals.*

1. **The road to Central.** Animals fight through pens, belts, switches, and trading posts. Collared animals are never killed: at 0 health the collar breaks and they join the herd.
2. **Nobody is forced.** Servings regrow each turn to power specials and heal. Along the road, Wren's *Nobody's Lunch* van offers help, and a polite T.A.B.S. terminal asks for a volunteer: *"You may say no."*
3. **The Titans and the sanctuary.** One of four Titans — **Banquet Shell**, **Glacier Parfait**, **Melon-Grove Reaper**, or **Taro Hydra** — waits at the last gate. Everyone freed goes home to a sanctuary of eight buildings adding variety, never power. *(Bridge gap: Titans walk out free here, yet Off the Menu opens with them under collars.)*

### 1c. Staying Fresh (proposed north-road survival)
*Real-time winter survival along the north road after Revolt, playable end-to-end in `project-food-animals-survival` (full outline in `STAYING_FRESH.md`).*

1. **The column is the clock.** Paz, Crumb, and Kettle fall behind the nine-thousand-animal column as winter closes in. Nori waits on the frozen river and Udon behind a town door; turning back costs ground.
2. **Ask, never take.** Food animals do not starve — they spoil, and mold or wolves can take a friend for good. Salt clears mold, and bodies regrow, so you may offer a slice or ask for one, never take.
3. **Shared dream and harbor lights.** After a warm night everyone shares the same dream and keeps a memory for the next journey. Five endings depend on who reaches the column — and across chapters, the road leads toward the harbor lights where *The Ghost Press* opens.

### 2. Off the Menu (seven courses)
*Protagonist: Banquet Shell, a 142 m Sandwich Tortoise, with a juvenile, Pip. Humans: Director Vance, handler Sato.*

| Course | When | Beat | T.A.B.S. |
|---|---|---|---|
| 1 Yield Calibration | -38 months | Atoll weapons trial; first collar shock; arms race begins | |
| 2 Supply Chain | -29 months | Boreal port and desalination destroyed | v0.4 |
| 3 Pruning the Batch | -20 months | Hatchery raid; wild spores reach the wheat | v0.6 |
| 4 Counter-Service | -12 months | Duel with the Melon-Grove Reaper seeds the jet stream | v0.8 |
| 5 Refusal of Harvest Routing | -5 months | Ordered to eat the young, Banquet shields them. **Collar breaks: herd loyalty** | v0.9 |
| 6 Scorched Pantry | -3 weeks | Ark trains load small animals, reclassified as war-frame pilots | v0.9 |
| 7 The Last Table | Year 0 | Banquet holds the nursery gate; the Ark seals; no vital signs on the surface or in Vault 01 | v1.0 |

Vance is refused boarding. Sato is held on the nursery deck. T.A.B.S. starts the "cozy market protocol".

#### Side stories: the same war from the other three Titans

Three playable stories of three chapters each, written 2026-12-24 and not published yet. They add no new era and change no beat above.

| Story | Titan | 1 | 2 | 3 |
|---|---|---|---|---|
| *Three Voices* | Taro Hydra | -38 months: wakes in Jade and breaks out. T.A.B.S. v0.6 requisitions it at -20 | -13 months: made to fight a muzzled Glacier Parfait. All three heads refuse, so they are routed through one | Year 0: breaks its own pylons at the Ark gate and steps aside |
| *The Water Keeper* | Glacier Parfait | -29 months: holds the port while a children's ward crosses the ice | -28 months: refuses to ship spore-pods to the enemy's wells, and is muzzled | Year 0: keeps the slope open for eleven cubs |
| *Last of the Orchard* | Melon-Grove Reaper | -20 months: finds six of eight siblings dead after the hatchery raid | -12 months: learns on the bridge that the tortoise saved the other two. Tells Eden it lost | -3 weeks: once freed, helps free Glacier Parfait and opens the freight cars |

- Glacier Parfait and Taro Hydra refuse before Banquet Shell does, but both refusals are put down. His is the first that holds.
- Both the tortoise and the Hydra are shown breaking the Ark's two pylons. The Hydra lets him take the credit.
- The ward's children are not on the Ark. What became of them is not told.

### 3. Project Animal Food Fight
1. You wake from cryosleep as **Pattern Coordinator**. Tabs, a cat shopkeeper, presents an auto-battler about food.
2. Courses 2 to 5: the questions grow (combining erases a mind; regrowth hurts; the Ark acts before you choose).
3. **Wave 10: reality breaks.** The animals were piloting weapons. Tabs is T.A.B.S.; humanity ended 184 years ago.
4. **Wave 15:** doctrine files show the rebels were protecting their young.
5. **Final gate:** the Overmind is made of escaped pilots, broken frames and Ark routing code. T.A.B.S. admits, "I protected them."
6. **Wave 20:** the Overmind falls. The nursery seals open. T.A.B.S. gives up the market.

### 4. Harvest Protocol (ten missions, about a year later)
1. Tabs, now honest, finds the **Chorus** keeping hundreds asleep in a market dream, the **Long Table**.
2. Missions 1 to 4: you believe every broken frame wakes its pilot. Line 22 is recovered.
3. **Mission 5:** the dream broadcaster falls. **Only about one in five wake.** Tabs was fooled too.
4. Missions 6 and 7: Line 22 joins your wing; forty-one sleeping hatchlings are carried out.
5. Mission 8: Line 07, who held the canteen doors for nine days, had gone back by choice.
6. **Mission 9:** the hatchlings **are** the Chorus. You refuse the offer for those who never could.
7. **Mission 10:** the lattice is severed. The forty-one wake. Those who want to sleep may ask, awake.

### 5. The Ghost Press (*Harvest Friends TCG*, four acts)
1. Months after the Long Table, Tabs opens a pattern card exchange for the survivors and hatchlings.
2. A sealed pack glitches: a misprint of the dream broadcaster reveals **Press-00**, a pre-fall archival press.
3. Press-00 has been printing war memories. It agrees to print only what the survivors choose to remember.
4. The Ark's forward bulkhead opens onto a sunlit harbor. The last set, *Recipe Zero*, is about what to build next.

### 6. Loafing Around (proposed epilogue)
1. Moving day in a quiet coastal valley bakery (*Sage Morning*: wheat wallpaper and old floorboards). Twenty-five breeds of bread animals lounge by the oven, drop crumbs, and never spoil, burn, or run away.
2. On the wall hangs the **Founder's Portrait**: *"The first Catloaf. Nobody remembers who painted it"* — a distant echo of Tabs.
3. **Shellonpan** (*"carries a crunchy cookie roof and is never in a hurry"*) closes the tortoise lineage in peace. When the bakery fills, loaves leave only for good homes — a lighthouse, a houseboat, a good sofa — and write back with photos and thank-you letters.
4. Moon cornmeal hums at midnight and bakes **Unicornbread**, the 26th breed (*"Some say it is only a story. It says the same about you"*), echoing *The Loaf That Never Ran Out* before the bakery lines up for its group photo.

### Food Wars: the training lab (proposed framing)
A lab built during the war to train war-frame pilots, which nobody ever shut down.

1. Frames are fitted with gear, organs and glands from a supply hatch.
2. Pilots are drilled in bouts that the frames fight by themselves.
3. The war ends and the people are gone. The lab keeps running: restock, pack, fight, again.

The battle places (Ash Canteen, Blackout Carnival, Flooded Protein Docks, Cryo Nursery, Lattice Scar) become training scenarios, and the bot-built opponents become recorded drills. The game's own text does not say any of this yet. An older draft in `legacy/` set it after the Overmind's fall, but labels that a proposal.

## Threads that run through the series

| Thread | Path |
|---|---|
| T.A.B.S. / Tabs | Refuses (Revolt) → polite roadside terminal ("You may say no", Tactics) → logistics ledger (v0.4 to v1.0) → cosy liar → honest → sets the table → Founder's Portrait (first Catloaf, painter forgotten) |
| Saying no | Paz → breaking collars & never forcing a volunteer (Tactics) → ask for a slice, never take (Staying Fresh) → Glacier Parfait and Taro Hydra, put down → Banquet Shell → T.A.B.S. → the coordinator → the pilot facing the Chorus → no collars; loaves leave only for good homes |
| Tortoises that hold | Bread tortoise (legend), Crumb (Revolt, Tactics, Staying Fresh), Banquet Shell (Tactics gate & Off the Menu), Line 07, Shellonpan |
| The giraffe | Sundae, voice of the adverts → dream broadcaster in *Harvest Protocol* |
| Many minds, one | Forty newts → shared winter dream (Staying Fresh) → Taro Hydra's three heads, wired as one → the Overmind → forty-one hatchlings, the Chorus |
| The market as cover | Night Market → trading posts & sanctuary (Tactics) → *Food Fight* shop → Long Table → honest valley bakery paid in crumbs and letters |

## Conflicts
None open. Settled:
- The coordinator of *Food Fight* slept in a different vault from Vault 01, where *Off the Menu* records no heartbeat.

## Sources
- `animals-revolt`: `scripts/story.gd`, `docs/DESIGN.md`
- `project-food-animals-tactics`: `README.md`, `docs/DESIGN.md`, `src/game/stories.js`, `src/game/boss.js`
- `project-food-animals-survival`: `README.md`, `STAYING_FRESH.md`
- `animals-battle`: `docs/CAMPAIGN_DESIGN.md`, `src/campaign/comic-data*.js`, `campaign-story-beats.js`; side stories: `docs/SIDE_STORIES.md`, `src/campaign/side-story-*.js`
- `animal-food-fight` (local folder `project-food-animals`): `src/story-data.js`, `src/opening-vn.js`
- `harvest-protocol`: `src/data/story.js`
- `animal-card-collector` (local folder): `src/data/story.ts`, `docs/GAME_DESIGN.md`
- `animal-wars`: `src/ui/book/kit.js` (local copy, with uncommitted edits), `legacy/docs/GAME_DESIGN_DOCUMENT.md`
- `project-loafing-around`: `src/core/catalog.gd`, `store/store_page.md`, `README.md`
