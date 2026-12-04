---
name: launch-video
description: "Turn a feature-launch script into a finished Laminar launch video (Remotion, 1920×1080, 30 fps, 20–55 s depending on the feature) in one pass: a recreated Laminar UI 'screen recording', a dark dot-grid 'world' that explains the idea, on-screen text that works without sound (plus a subtitled voiceover cut), a one-button call-to-action slide, laminar.sh/<feature> and logo end cards, a scored music bed, rendered MP4s, and uploaded links. Use when asked to make a launch, feature, demo, or announcement video for a Laminar feature (e.g. Auto-evals, Session View, Agent Versions), to animate a script, or to build/extend a Remotion video in the Laminar style."
---

# Laminar launch video

You get a script (or a one-line brief: then write the script first, see `references/script.md`) and ship a rendered video. Every frame is a pure function of time, so the whole film is deterministic, scrubbable and retimable.

`example/` is a complete, working film (the Auto-evals launch, 59 s, reviewed frame by frame by the person who owns these videos). **Start every new video by copying it** and replacing content; don't scaffold from scratch. Its engine (timeline, camera, zoom-to-blank cut, on-screen text band, subtitles, CTA slide, end cards, music, DialKit editor, render scripts) is feature-agnostic.

**The main deliverable is the on-screen text version** (composition `<Film>Text`, `variant: 'text'`): people watch with the sound off, so the words are part of the picture, Anthropic-launch-video style. The subtitled version (`variant: 'subtitles'`) is the voiceover cut from the same timeline. See `references/on-screen-text.md`.

## Workflow

1. **Script → beats.** Split the script into subtitle lines; give each line one visual idea. Write every moment as a named beat in `src/timeline.ts` (`T.clickFix: 11.4`), never a literal in a scene. See `references/script.md`.
2. **Research the real product.** Read the feature in the Laminar repos (`lmnr` / `lmnr-private` `frontend/`) and docs (laminar.sh/docs). The product chapter recreates the real UI with real tokens, copy, icons (lucide) and layout. Never invent UI the product doesn't have. See `references/product-ui.md`.
3. **Build the chapters.** Every film ends: **CTA slide** (the feature's one button or action alone, clicked once) → `laminar.sh/<feature>` → logo. Showcase: product moments only, then that ending (delete the world scenes). Explainer shape: *product* (screen recording of the feature in use) → *world* (dark dot-grid diagram that explains how it works) → *payoff* (a page below the diagram, like a PR or results) → *end cards* (`laminar.sh/<feature>`, then the logo). Product → world: the click that starts the feature zooms straight into **the clicked button itself** until it fills the frame, then the world fades in on it. See `references/world.md` and `references/camera-and-motion.md`.
4. **Verify with stills, every change.** Render single frames at the beats you touched and look at them; make contact sheets for sequences. See `references/verify-render-upload.md`.
5. **Score the music.** Retime `CUE` in `scripts/music.mjs` to your beats, adjust the chords/energy if the mood should differ, `npm run music`. See `references/music.md`.
6. **Render, upload, report.** `npm run render:text` (main) and `npm run render`, upload both MP4s and reply with the links, the duration, and the on-screen text as it plays.

If you can run the real app locally with seeded data, measure the live page (padding, widths, colours) and match it; it catches details code reading misses. It is expensive, so skip it when the stack isn't available and say the UI was built from code only.

Read `references/lessons.md` before step 1: it is the owner's review feedback on the first film (their taste), and every item cost a revision round.

**Pick the film type first; it sets the length and whether there is a "how it works" chapter at all.**

| Type | Example | Length | Shape |
| --- | --- | --- | --- |
| **Showcase**: a UI or viewing feature (sessions, versions, dashboards, views) | Session View, Agent Versions | **20–30 s**, 5–7 lines | Product only: the moments a user would want, back to back, then end cards. **No world/diagram chapter, no mechanism.** |
| **Explainer**: an agent or automation feature whose value depends on trusting how it works | Auto-evals | ~55 s, 10–15 cues | Product → world (how it works) → payoff → end cards. |

Default to **showcase** unless the brief asks for an explanation. Write for the viewer, not the engineer: what they can now see or do, and why they would care ("See the whole conversation as one chat", not "Traces sharing a session ID are grouped"). Leave out how the feature detects, groups or computes things. Trim any pause that isn't doing work; length is a ceiling, not a target to pad to.

## Project layout (from `example/`)

| Path | Role |
| --- | --- |
| `src/timeline.ts` | `T` (every beat, seconds), `SUBTITLES`, `derived()` memo, `applyTimings()` override from `timings.json` |
| `src/data.ts` | All fictional demo data and copy: one place to keep names and counts consistent |
| `src/<Film>.tsx` | Composition: backdrop, UI camera + cursor path, zoom-to-blank cut, world, end cards, subtitles or on-screen text (`variant`) |
| `src/lib/anim.ts` | `prog`, `win`, `track`/`trackCam` keyframes, `ease.*`, `press`, `typed`, `countUp`, `rand` |
| `src/ui/` | Recreated product screens (`theme.ts` tokens + layout constants, `Shell`, `Cursor`, pages, panels) |
| `src/world/` | Dot-grid diagram scenes, each in its own file, placed in one world coordinate space |
| `src/tune/` + `vite.config.ts` | DialKit editor: drag beats/subtitles on a timeline, tune style dials, Save writes `timings.json` / `style.json` |

Commands (all remotion packages are pinned to one exact version; keep them in lockstep or rendering breaks): `npm i`, `npm run studio` (Remotion Studio), `npm run tune` (DialKit editor, vite on its port), `npm run stills -- out/s 2.6 7.5 18.2 --comp=<Id>` (many stills, one bundle), `npm run render:text` (on-screen text) and `npm run render` (subtitles).

## Adapting the example (rename checklist)

Copy `example/` to a new folder and `git init` + commit it untouched, then:

- [ ] `package.json`: `name`, and the composition ids plus output files in `render` / `render:text` / `still` (`EvalLaunch` → `SessionViewLaunch`, `EvalLaunchText` → `SessionViewLaunchText`).
- [ ] `src/Root.tsx`: both composition ids and the component; rename `src/EvalLaunch.tsx` to `src/<Film>.tsx`. Change the URL on the first end card (`laminar.sh/evals` → `laminar.sh/<feature>`, a real docs or product path).
- [ ] `index.html`: `<title>`.
- [ ] `src/tune/App.tsx`: `CHAPTERS` (the first beat of each chapter), `NOT_TIMES`, and the persist keys (`eval-launch:v2:` → `<film>:v1:`). The Style dials are generated from `world/style.ts`, so just put your own style values there.
- [ ] `src/timeline.ts`: replace `T` and `SUBTITLES` entirely.
- [ ] `src/data.ts`: replace all the demo data.
- [ ] Delete the scenes you don't use (for example `world/Parity.tsx`, `world/PrPage.tsx`, `ui/ClusterPage.tsx`, `ui/EvalPage.tsx`, `public/figma/*`) and their imports, rather than leaving them hidden.
- [ ] `scripts/stills.mjs`: pass `--comp=<Id>`.
- [ ] `scripts/music.mjs`: `CUE` and `END` from your timeline, then `npm run music`.
- [ ] CTA slide (`CtaCard` in `src/<Film>.tsx`): your feature's button label and icon.
- [ ] **Showcase (no world):** `world/` also holds the editor's style module and the backdrop colours. Move `world/style.ts` and the `W` palette from `world/parts.tsx` up to `src/` (update imports) before deleting `world/`, or the editor and the backdrop break.
- [ ] `README.md`: describe the new film.

Run `npm run typecheck` after the rename, before any new work.

## Running headless (for example as a coding agent in a sandbox)

- Skip launching the DialKit editor, but keep it compiling (typecheck covers it) so the user can tune later.
- Commit the source wherever the task says. If it doesn't say, use a new branch named `launch-video/<feature>` in the repo you were given, and link it in your report.
- Upload with whatever artifact-storage tool your environment has and report the public URL. In the Laminar coding agent's sandbox that is the Supabase storage tool (`mcp__supabase-storage__upload_file`), not S3.
- If you can't push a branch or create a gist, attach the source to the ticket as a tarball (with its git history) and say so.
- Rendering needs network access: Inter loads from Google Fonts.
- `scripts/music.mjs` uses system ffmpeg, or falls back to `npx remotion ffmpeg`.
- Keep tool outputs small. Look at stills at `--scale=0.3–0.5` and at crops; never paste full-resolution images or big files (fonts, SVGs, bundles) into your context. Very large messages have crashed agent runs.

## Non-negotiables

- **Deterministic:** no `Math.random`, `Date`, CSS animations or transitions; use `rand(seed)` and `prog(t, …)`.
- **One source of truth:** beats in `T`, copy and counts in `data.ts`. If the PR has 7 eval files, the list shows 7 rows with the same names.
- **Fidelity:** product screens match the real app; Figma frames (when given) match exactly. Use real assets, not redraws.
- **Clean camera:** moves go from hold to hold. No slow drifts or "breathing" between holds.
- **Readable at a glance:** plain-language names, short agent messages, short phrases timed to their reveals, and text at least ~16 px on screen.
- **Every move means something:** a camera move frames the next thing the text names; otherwise hold.
- **Tracked:** commit after each change so every version can be recovered.

## References

- `references/script.md`: writing/splitting a script, beats, subtitle timing
- `references/product-ui.md`: recreating Laminar screens, cursor, clicks, agent panel
- `references/world.md`: dot grid, diagram scenes, Figma placement, wires, match-cuts
- `references/camera-and-motion.md`: camera keyframes, easing, reveal patterns, zoom-to-blank cut, end cards
- `references/on-screen-text.md`: the no-audio text version (band, fitted cameras, blur, balance)
- `references/music.md`: the three scored beds, cue points, how to re-score
- `references/editor.md`: the DialKit tuning editor and its pitfalls
- `references/verify-render-upload.md`: stills, contact sheets, render, upload
- `references/lessons.md`: review checklist from real feedback
