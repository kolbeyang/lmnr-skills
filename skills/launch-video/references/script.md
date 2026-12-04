# Script → beats

## If you only have a brief

Write the script yourself from the docs and code. Target **~55 s**, 10–14 lines, each ≤ 10 words (shorter is better: the text is on screen, not spoken). Shape:

1. **Problem, in the product** (2 lines): what the user sees today in Laminar. Example: "Laminar detects issues in your agent traces." / "See what went wrong and why."
2. **Action** (1–2 lines): the user triggers the feature in the UI, in as few clicks as the real product needs.
3. **How it works** (3–5 lines): the mechanism, shown as a diagram in the world. One concept per line, numbered if it is a list ("1. … 2. … 3. …").
4. **Payoff** (1–2 lines): the concrete result and where the user sees it. For an agent or automation feature it is an artifact (a PR, a report). For a UI or viewing feature (sessions, versions, dashboards) it is a moment in the app the viewer couldn't have before: opening the exact trace beside the chat, comparing two versions, a live update arriving.
5. **End cards**: `laminar.sh/<feature>`, then the Laminar logo (no title card).

Write lines a voiceover can read aloud. No jargon the viewer has to decode ("Each eval task runs in an isolated sandbox", not "Hermetic per-case execution").

## Beats

Every visual moment is a key in `T` (seconds), grouped by chapter with comments:

```ts
export const T = {
  // ── Product ──
  introIn: 0.0,
  clickFixEvals: 11.4,
  panelIn: 11.5,
  stepsStart: 12.5,
  stepGap: 0.3,        // a spacing, not a moment: list it in the editor's NOT_TIMES
  // ── World ──
  worldStart: 18.2,
  evalsWrite: 19.6,    // "…and writes evals": the eval tasks appear
  ...
  end: 81.0,
};
```

- Scenes read `T.x`, never literals. Offsets from a beat are fine (`T.clickFix + 0.3`).
- Values derived from beats (layouts, schedules, keyframe lists) go through `derived(() => …)`, so the editor can retime live.
- Comment the subtitle words a beat lands on. That is how you keep picture and words together.

## Split lines into phrases that land on their reveals

When a line names several things that appear one after another, split it so each phrase appears with its thing:

- "Laminar makes a fix" (over the agent's fix steps) / "and writes evals." (as the eval list appears)
- "The eval cases" / "and the fix" / "are in a PR." (as the PR shows eval files, then the diff, then its header)

Continuation phrases start lowercase. Long explanatory lines get cut down rather than given more time ("Laminar makes the sandbox match production.", not "Laminar Agent has a few ways to ensure the agent in the sandbox is identical to your production agent.").

## Subtitles

`SUBTITLES: { start, end, text }[]` in `timeline.ts`. Rules:

- The visual for a line starts **on or just after** the words that name it ("these should appear when subtitles say '…and writes evals'").
- 0.1–0.3 s gaps between lines; about 3 words/s, minimum ~1.4 s for a short phrase, ~3 s for a full line.
- Rendered at the bottom: black box, white mono 31 px, centred, max-width 1240. Keep important content above it.

Gaps without subtitles are fine while a visual explains itself (a transition, a build-up, the title card). Keep them under ~5 s inside a chapter.

**Naming:** use the product's own casing for the feature (check the app nav and docs). Use the brief's casing only if the product has none.

When you add or remove a section, shift every later beat and subtitle by the same delta (a short script that rewrites `timeline.ts` is fine), then re-check the beats on either side of the edit.
