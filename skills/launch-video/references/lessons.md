# Lessons: review feedback from the first film

Each item below was a revision request on the Auto-evals video. Check all of them before you call a cut done.

## Story and copy

- [ ] **Show the work in the product's own steps.** The fix appeared as the agent's tool steps (investigation, bash, edits), then a short "done" message, then the next tool call. No separate overlays (file chips, run grids) repeating what a later scene already shows.
- [ ] **Short agent messages.** "Fix complete.\nNow creating evals to test the fix." Not a paragraph.
- [ ] **Plain-language names** for clusters, tasks and sessions. If a viewer can't parse a name in one second, rewrite it.
- [ ] **Counts and names match across scenes.** The eval list had to show the same 7 cases as the PR's eval files, with matching names.
- [ ] **Enough content to be convincing.** A PR with 2 eval files looked thin; 7 cases plus fixtures read as real.
- [ ] **Visuals land on their words.** The task list appears on "…and writes evals"; the transition starts on "Each eval task runs in an isolated sandbox".

## Product UI

- [ ] **No unnecessary steps.** Removed: a connect-GitHub dialog (implied by the PR later) and an options dropdown (the button is preset to the needed option).
- [ ] **No stray UI** that confuses (a "thinking…" loader under the step the camera dives into).
- [ ] **Layouts fill their space** (flex-1); a sliding header pushes content down, with no gap.

## World

- [ ] **Follow the user's Figma exactly**, including how a diagram builds progressively: lines drawing to boxes, boxes spawning, circle → check one by one.
- [ ] **Grid alignment is exact:** 40 px grid, box edges halfway between dots, sizes in whole cells. "Off by half" and "grid 2× too small" were both rejected.
- [ ] **Grey translucent wires**, no orange; more than one packet can travel at a time.
- [ ] **Things inside containers are inside:** integrations sit within the box, and connection points stay attached when blocks move.
- [ ] **Don't add depth or 3-D unless asked.**

## Camera and transitions

- [ ] **No tiny camera movements.** Hold, move, hold.
- [ ] **No detours:** no push into a scene just before panning away from it.
- [ ] **Match-cuts zoom straight into the element's centre.**
- [ ] **Leaving elements slide away and fade**; the focus element morphs into the next scene's container.

## Process

- [ ] Commit every iteration (the user asked for every version tracked and reverted several times).
- [ ] When feedback is ambiguous ("orange wires", "animation 4"), check whether it is about this film at all before changing things.
- [ ] Ask at most a couple of quick questions; otherwise choose sensible defaults and say what you chose.
