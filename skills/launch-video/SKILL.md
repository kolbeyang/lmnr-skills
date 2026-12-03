---
name: launch-video
description: "Turn a feature-launch script into a finished Laminar launch video (Remotion, 1920×1080, 30 fps, ~60–90 s) in one pass: a recreated Laminar UI 'screen recording', a dark dot-grid 'world' that explains the idea, subtitles, a title card, a rendered MP4, and an uploaded link. Use when asked to make a launch, feature, demo, or announcement video for a Laminar feature (e.g. Auto-evals, Session View, Agent Versions), to animate a script, or to build/extend a Remotion video in the Laminar style."
---

# Laminar launch video

You get a script (or a one-line brief: then write the script first, see `references/script.md`) and ship a rendered video. Every frame is a pure function of time, so the whole film is deterministic, scrubbable and retimable.

`example/` is a complete, working film (the Auto-evals launch, 81 s). **Start every new video by copying it** and replacing content; don't scaffold from scratch. Its engine (timeline, camera, iris cuts, subtitles, DialKit editor, render scripts) is feature-agnostic.

## Workflow

1. **Script → beats.** Split the script into subtitle lines; give each line one visual idea. Write every moment as a named beat in `src/timeline.ts` (`T.clickFix: 11.4`), never a literal in a scene. See `references/script.md`.
2. **Research the real product.** Read the feature in the Laminar repos (`lmnr` / `lmnr-private` `frontend/`) and docs (laminar.sh/docs). The product chapter recreates the real UI with real tokens, copy, icons (lucide) and layout. Never invent UI the product doesn't have. See `references/product-ui.md`.
3. **Build the chapters.** Usual shape: *product* (screen recording of the feature in use) → *world* (dark dot-grid diagram that explains how it works) → *payoff* (back in the UI or an artifact like a PR) → *title* ("<Feature>" / "on [Laminar logo]"). Chapters join with match-cuts: zoom into a UI element until it fills the frame, iris into the world on the same shape. See `references/world.md` and `references/camera-and-motion.md`.
4. **Verify with stills, every change.** Render single frames at the beats you touched and look at them; make contact sheets for sequences. See `references/verify-render-upload.md`.
5. **Render, upload, report.** `npm run render`, upload the MP4 (use the storage upload your environment already provides, e.g. S3) and reply with the link, the duration, and the script as subtitled.

Read `references/lessons.md` before step 3: it is the review feedback from the first film, and every item cost a revision round.

## Project layout (from `example/`)

| Path | Role |
| --- | --- |
| `src/timeline.ts` | `T` (every beat, seconds), `SUBTITLES`, `derived()` memo, `applyTimings()` override from `timings.json` |
| `src/data.ts` | All fictional demo data and copy: one place to keep names and counts consistent |
| `src/<Film>.tsx` | Composition: backdrop, UI camera + cursor path, iris, world, title, subtitles |
| `src/lib/anim.ts` | `prog`, `win`, `track`/`trackCam` keyframes, `ease.*`, `press`, `typed`, `countUp`, `rand` |
| `src/ui/` | Recreated product screens (`theme.ts` tokens + layout constants, `Shell`, `Cursor`, pages, panels) |
| `src/world/` | Dot-grid diagram scenes, each in its own file, placed in one world coordinate space |
| `src/tune/` + `vite.config.ts` | DialKit editor: drag beats/subtitles on a timeline, tune style dials, Save writes `timings.json` / `style.json` |

Commands: `npm i`, `npm run studio` (Remotion Studio), `npm run tune` (DialKit editor, vite on its port), `npm run still -- f.png --frame=N --scale=0.5`, `npm run render`.

Rename the composition id, component and output file for the new feature (`EvalLaunch` → `SessionViewLaunch`). Delete scenes you don't use rather than leaving them dark.

## Non-negotiables

- **Deterministic:** no `Math.random`, `Date`, CSS animations or transitions; use `rand(seed)` and `prog(t, …)`.
- **One source of truth:** beats in `T`, copy and counts in `data.ts`. If the PR has 7 eval files, the list shows 7 rows with the same names.
- **Fidelity:** product screens match the real app; Figma frames (when given) match exactly. Use real assets, not redraws.
- **Clean camera:** moves go from hold to hold. No slow drifts or "breathing" between holds.
- **Readable at a glance:** plain-language names, short agent messages, one idea per subtitle.
- **Tracked:** commit after each change so every version can be recovered.

## References

- `references/script.md`: writing/splitting a script, beats, subtitle timing
- `references/product-ui.md`: recreating Laminar screens, cursor, clicks, agent panel
- `references/world.md`: dot grid, diagram scenes, Figma placement, wires, match-cuts
- `references/camera-and-motion.md`: camera keyframes, easing, reveal patterns, iris
- `references/editor.md`: the DialKit tuning editor and its pitfalls
- `references/verify-render-upload.md`: stills, contact sheets, render, upload
- `references/lessons.md`: review checklist from real feedback
