# The botanical book

Proposed structure · January 2027 · Bonsai is a working title

The book should answer three questions. What plant am I looking at? How does it work? How can I grow and study it? A reader can follow a chapter from beginning to end or open a specific subject directly.

## The reading experience

Keep the approved Japanese maple opening as the first thing a new reader sees. Treat the featured plant as the open page of the book. One link opens the full contents. A returning reader gets a quiet “Continue reading” link with the plant and section. Never force a redirect away from a shared link.

| Destination | What readers see | Where they can go |
| --- | --- | --- |
| Opening | Featured specimen, title, scientific name, chapter number | Start reading, contents, resume |
| Contents / Plants | Ordered illustrated entries, common and scientific names, one sentence about what the chapter teaches | Open a chapter or find a name, including a synonym |
| Contents / Topics | Subjects such as propagation, water transport and dormancy | Jump directly to a relevant passage in a plant chapter |
| Chapter | Cover followed by continuous sections, figures, marginal notes and sources | Scroll, open the current chapter outline, switch plants, follow a topic |
| Field notebook | Reader observations grouped by species and date | Revisit an observation, return to its exercise, export a copy |
| Back matter | Glossary, bibliography, illustration credits, about the book | Follow a term or citation back to its context |

Use the same contents panel everywhere. Open it on “This chapter” while reading. “Plants” and “Topics” are adjacent views. Notebook and back matter are quieter links below. Remember the panel’s query and scroll position until the reader leaves the chapter. Avoid separate menus competing for the same task.

### Moving through a chapter

- On the cover, retain the small wordmark and Index control. Once the title leaves view, show a slim running heading with plant name, active section and Index. Make the plant name open Plants, the section name open the outline, and the wordmark return to the opening.
- Desktop uses a side panel. On a phone use a full-height sheet with the same order and a visible close action. Focus the active entry when opening the outline. Escape, Close and browser Back dismiss the panel and restore focus and position.
- Keep native scrolling. Use chapter numbers, section numerals, figure captions and page margins for the book feel. No page-turn gesture is required. Diagrams never capture normal vertical scrolling.
- Show a short next-section link after each section. End each chapter with the next published plant, a contents link and a return to the top. At the last chapter, offer the notebook and contents instead of looping.
- Switching via Plants starts at the chosen cover. “Read this topic in…” deliberately preserves the subject. Offer only exact matches among published sections. If none exist, omit this link. Back returns to the original figure and scroll position.

## Anatomy of a chapter

Each chapter has an editorial order of its own. The subject keys are shared so that chapters can be found and connected. The labels below are examples, not mandatory section titles.

| Subject | Reader question | Maple example | Suggested interaction |
| --- | --- | --- | --- |
| Identity and ecology | Where does it belong? | Origins, classification, range, habitat and relationships | Map or habitat plate |
| Life cycle | How does it develop and reproduce? | Flower, samara, seed dormancy, seedling, maturity | Scrub growth above and below soil |
| Anatomy | Which structures can I identify? | Leaf, bud, fruit, wood and roots | Select or magnify a specimen |
| Physiology | How do the parts work together? | Water from root to leaf, transpiration and photosynthesis | Trace a pathway, predict a change, then reveal an explanation |
| Seasonal change | What changes over time? | Bud break, canopy, colour and dormancy | Seasonal illustration with climate context |
| Cultivation | How do I grow it? | Propagation, siting, watering, drainage, maintenance and symptoms | Compare garden and container conditions |
| Special practice | What is distinctive here? | Bonsai training | Guided cuts, undo, reset and reasoning |
| Field study | What can I observe myself? | Compare bud opening on two twigs | Record a prediction, method, observations and limitations |
| Evidence | How do we know? | Sources, further reading and credits | Follow a citation back to the passage |

Keep identity, biological explanation, cultivation, observation and sources in every published chapter. Combine sections when the story reads better. A fern may teach spores in its life cycle and omit bonsai entirely. Evergreen plants need their own account of seasonal change. Never show an empty section to satisfy a template.

### Scientific depth

Give each section a guiding question, a short accessible answer, one illustrative example and linked evidence. Optional “Look closer” passages explain mechanisms, study methods, limitations and open questions. Define specialist terms in place and link them to the glossary. Keep a meaningful text alternative for each interactive figure.

Separate a published study from a reader exercise. A study summary records the research question, organism or cultivar, conditions, methods, result, uncertainty and original citation. Care advice states the growing context. Label schematic simulations and avoid presenting slider values as measured outcomes. Verify claims, artwork, attribution and reuse rights before publication.

## Links, data and code

Use a small hash router for the existing static and offline builds. Keep one chapter mounted at a time. Chapter order and section numbers are display values only.

| Address | Meaning |
| --- | --- |
| #/ | Featured chapter cover |
| #/plants | Plant contents |
| #/topics/transpiration | Topic and matching passages |
| #/plants/acer-palmatum | Maple cover |
| #/plants/acer-palmatum/anatomy | Specific section |
| #/plants/acer-palmatum/anatomy/fruit | Specific figure or selected detail |
| #/notebook | Local observations |
| #/glossary, #/sources, #/about | Back matter |

Explicit navigation adds a history entry. Passive scrolling updates the current section with replaceState. Store the exact scroll offset and open figure state on departure. Restore after layout is ready. Keep slider movement out of browser history. Handle direct loads, refresh, Back and Forward. Unknown sections offer the correct chapter outline. Unknown plants offer contents. Preserve #cover and #s0 through #s6 as aliases for the original maple destinations, including #s4 for bonsai and #s5 for care.

| Proposed module | Responsibility |
| --- | --- |
| src/book/catalog.ts | Working title, featured ID, ordered plant metadata, aliases, publication status and lazy chapter loaders |
| src/book/reader | Routing, focus, running heading, contents, reading position and history |
| src/book/topics.ts | Stable subject keys, terms and glossary. Build topic links from section metadata |
| src/chapters/acer-palmatum | Chapter manifest, text, figures, study prompts, evidence and credits |
| src/figures | Shared accessible controls and reusable diagrams. Species-specific geometry stays with the chapter |
| src/notebook | Local observations, draft recovery, export and storage migration |
| public/plants/acer-palmatum | Cover, thumbnail and section artwork |

Plant records carry an immutable ID, URL slug, common and scientific names, aliases, family, summary, cover and credits, publication state and ordered section descriptors. Each descriptor carries a stable section ID, heading, topic keys, summary, source IDs and a body component. Sections can mix prose, diagrams, research notes and exercises. Generate the index, navigation and reading progress from the same manifest. Keep the title independent from species IDs and storage keys.

Keep the chapter outline in lightweight metadata. Lazy-load heavy artwork and interactions. The current offline build converts a module script to a classic script. Test split bundles under file URLs before enabling lazy imports. Keep a single bundled script for the offline build if needed.

Save observations locally by plant ID, exercise ID and entry ID. Include date, optional conditions and free text. Import acer.notes once as a legacy maple observation, verify the save and preserve the old key. Handle unavailable storage visibly. Do not promise sync across devices or between local and hosted copies.

## Build order and release checks

1. **Navigation first.** Replace numeric rendering branches with a typed maple manifest. Implement contents, outline, running heading, direct links and history. Keep all existing art and interactions. Check old links and the saved note.
2. **Prove a second species fits.** Use a test-only fern chapter with different section titles and no bonsai. Check plant switching, missing subjects, cross-topic navigation and note isolation. Exclude all fixtures from published listings.
3. **Deepen the maple.** Add physiology, propagation, research notes, glossary terms, citations and contextual care. Improve the diagrams. Test every illustration against its explanation.
4. **Complete the reader tools.** Add the notebook, export, resume, search and accessible references. Hide empty browsing controls with one published species. Keep contents useful from day one.
5. **Release the maple.** Check keyboard, touch, screen-reader landmarks, zoom, reduced motion, offline file opening and hosted deep links. Test short and long plant names, narrow screens, failed image loads, unavailable storage and clean installation. Publish another species only after its own content and source checks.

The first release remains a standalone Japanese maple chapter. Additional species in the navigation study are illustrative fixtures. Accounts, a backend and side-by-side comparison can wait until the book has enough material to justify them.

## The garden · planned companion to the book

“Plant in my garden” belongs beside the growing guide for each supported species. A garden entry in the index opens the same persistent space from any chapter. Choose a seed or young plant, inspect light and soil, then place it in a bed or pot. Selecting a specimen returns to its chapter or opens its care record. Keep a return link to the exact place the reader left.

### A place that changes over time

- Draw one connected, layered scene. Distant sky and hills, enclosing trees, ground, paths, beds, pots, tools and near foliage establish depth. Sun direction moves shadows across the ground. Wet soil darkens, wind travels through grass and crowns, rain gathers in containers, and fallen leaves settle under trees. Night, weather and seasonal changes share one clock.
- Let readers inspect moisture, light, roots and growth before choosing to water, move, prune or repot. Show consequences through leaf colour, new buds, posture and soil texture. Link a symptom to the relevant passage in the book. Offer descriptive text and keyboard access for every visual cue and action.
- Keep one species record shared with the book. Each planted specimen has its own ID, age, position, growth stage, root space, moisture, condition, care history and observation log. Support multiple specimens of the same species under different conditions.
- Real time advances while the garden is closed. Accelerated study mode runs at a chosen multiple while active. Suggested default for the first prototype is to return to real time on leaving accelerated mode, with that behaviour shown beside the speed control. Test with readers before locking this choice.
- Save simulated time, wall-clock checkpoint, speed and state together. Advance to the current instant before applying a change of speed or care action. On return, process elapsed time in bounded intervals, avoid double counting across tabs and guard against backwards clock changes. Summarize new growth and care needs. Give returning readers a way to recover a neglected plant.
- Growth depends on the plant, season, light and care. Keep visual motion independent from simulated time so faster growth never causes frantic rain or wind. Distinguish illustrative growth from measured horticultural forecasts. Support reduced motion, local saves and backup export.

### First garden milestone

Build one outdoor corner and two Japanese maples. Start them together, change their exposure or watering, advance time and compare the visible response. Check that closing, reopening, changing speed and returning to the book preserve both plants and the reading position. Expand to more species after this complete loop works.

### Reader bookmarks

Keep the cover ribbon for automatic resume. Add manual bookmarks for multiple pages across chapters, with a saved list showing chapter titles and page numbers. Readers can jump to or remove a bookmark without losing other marks. Persist stable chapter and page identifiers locally.
