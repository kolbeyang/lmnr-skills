# Lessons: the owner's taste

Each item below was a revision request on the Auto-evals video. Check all of them before you call a cut done. The newest round (items marked ★) is the clearest signal of what they want.

## Story and copy

- [ ] **Show the work in the product's own steps.** The fix appeared as the agent's tool steps (investigation, bash, edits), then a short "done" message, then the next tool call. No separate overlays (file chips, run grids) repeating what a later scene already shows.
- [ ] **Short agent messages.** "Fix complete.\nNow creating evals to test the fix." Not a paragraph.
- [ ] **Plain-language names** for clusters, tasks and sessions. If a viewer can't parse a name in one second, rewrite it.
- [ ] **Counts and names match across scenes.** The eval list had to show the same 7 cases as the PR's eval files, with matching names.
- [ ] **Enough content to be convincing.** A PR with 2 eval files looked thin; 7 cases plus fixtures read as real.
- [ ] **Visuals land on their words.** The task list appears on "…and writes evals"; the transition starts on "Each eval task runs in an isolated sandbox".
- [ ] ★ **Text on screen, for muted viewers,** is the main version (`on-screen-text.md`).
- [ ] ★ **~55 s for an explainer** (the 81 s first cut had "awkward pauses"; 55 s made it). Cut dead time before cutting content.
- [ ] ★ **UI features get a short showcase (20–30 s), not an explainer.** Second cuts of Session View (51 s) and Agent Versions were still "too long" and "too technical": the owner wants what a user would be interested in, and no detail on how versions are detected or sessions grouped.
- [ ] ★ **Split lines into phrases on their reveals:** "Laminar makes a fix" / "and writes evals."; "The eval cases" / "and the fix" / "are in a PR." ("a PR", not "the PR").
- [ ] ★ **End on `laminar.sh/<feature>`, then the logo,** as hard cuts (Signals style), not a "<Feature> on Laminar" title.
- [ ] ★ **A CTA slide before the end cards:** the feature's one button, clicked once. "This is the last message we want to leave users."
- [ ] ★ **Each line owns its action.** On "Laminar detects issues…" nothing is clicked yet (the list ends with nothing selected); the click and the report only start on "See what went wrong and why".
- [ ] ★ **Linger on what matters:** a slower approach (≈2 s) into the report and a longer read; hold ~1 s on the key button before it's clicked.
- [ ] ★ **Cut steps that don't sell:** the Laminar Agent side panel was removed entirely; the click goes straight into the zoom.
- [ ] ★ **Payoff copy speaks to the user:** "ready for your review", not "are in a PR".
- [ ] ★ **Clicks look real:** hover/active is a background-colour change only. The blue click ripple and press scaling were removed.
- [ ] ★ **No push-in on the final payoff:** hold the whole page until the cut, and keep the last line up until the CTA cut so the picture doesn't resize.
- [ ] ★ **Music:** three scored beds to choose from in the editor (`music.md`).
- [ ] ★ **Hold the payoff.** The eval-runs page was held 1 s longer at review.

## Product UI

- [ ] **No unnecessary steps.** Removed: a connect-GitHub dialog (implied by the PR later) and an options dropdown (the button is preset to the needed option).
- [ ] **No stray UI** that confuses (a "thinking…" loader under the step the camera dives into).
- [ ] **Layouts fill their space** (flex-1); a sliding header pushes content down, with no gap.
- [ ] ★ **Lists arrive item by item** on their line: hard cut, opacity 0 → 1, ~0.12 s apart.
- [ ] ★ **Zoom in a lot on the key click** (s ≈ 3 on the button).

## World

- [ ] **Follow the user's Figma exactly**, including how a diagram builds progressively: lines drawing to boxes, boxes spawning, circle → check one by one.
- [ ] **Grid alignment is exact:** 40 px grid, box edges halfway between dots, sizes in whole cells. "Off by half" and "grid 2× too small" were both rejected.
- [ ] **Grey translucent wires**, no orange; more than one packet can travel at a time.
- [ ] **Things inside containers are inside:** integrations sit within the box, and connection points stay attached when blocks move.
- [ ] **Don't add depth or 3-D unless asked.**
- [ ] ★ **Labels sit above their boxes** ("Production", "Eval sandbox").

## Camera and transitions

- [ ] **No tiny camera movements.** Hold, move, hold.
- [ ] **No detours:** no push into a scene just before panning away from it.
- [ ] **Match-cuts zoom straight into the element's centre.**
- [ ] ★ **No circle/iris transitions.** Zoom into the spinner's empty centre until the screen is blank, fade the background colour, start the next scene on it; same total time.
- [ ] ★ **No meaningless camera moves:** no pull-back before a push-in, no zoom-out-then-in, no zoom-out while fading. If you can't say what a move frames, delete it.
- [ ] ★ **No hard cutoffs** at the text band; use a progressive blur. Its gradients must be eased, or a faint line shows at its top edge.
- [ ] **Leaving elements slide away and fade**; the focus element morphs into the next scene's container.

## Process

- [ ] Commit every iteration (the user asked for every version tracked and reverted several times).
- [ ] When feedback is ambiguous ("orange wires", "animation 4"), check whether it is about this film at all before changing things.
- [ ] Ask at most a couple of quick questions; otherwise choose sensible defaults and say what you chose.
