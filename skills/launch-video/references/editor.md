# DialKit editor (`npm run tune`)

A vite app (`index.html` → `src/tune/`) that shows the film in a bare `@remotion/player` driven by DialKit's timeline dock:

- Every beat in `T` is a clip in its chapter group (chapters are keyed by their first beat in `CHAPTERS`), and every subtitle is a clip whose length is its duration. Drag a clip and the film retimes live (`applyTimings` → re-render via a `rev` prop).
- The Style panel exposes `src/world/style.ts` values (colours, borders, wires, packets) as dials.
- **Save** POSTs to `/__save/timings` and `/__save/style` (a vite middleware), which write `src/timings.json` and `src/style.json`: only the values that differ from the code defaults. The render reads them too.

Optional for a one-shot render, but keep it working: the user will want to tune timing after seeing the first cut.

## Pitfalls already solved in `example/` (keep these)

- **Stale values:** DialKit re-seeds panels from in-memory or persisted values by id, so edits to code defaults didn't show. Key both the panel `id` and `persist.key` by a hash of the config (`eval-launch:v2:${hash}`), and bump the prefix if the shape changes.
- **Hot reload doesn't reach the Player:** the vite plugin `reloadOnTimeline` sends a full reload on any `src/` change (not `.css`). The json files are excluded from the watcher, so Save doesn't reload.
- **Playhead survives reloads:** stored in `sessionStorage`, read once at module load (`START_AT`) and restored with `timeline.seek` after 100 ms. Don't write it before the restore happens.
- Spacing values that aren't moments (`stepGap`) go in `NOT_TIMES` so they aren't shown as clips.

Run the editor where the user can see it (their terminal multiplexer, if they use one), not as a hidden background job. If you are headless, don't run it, but keep it compiling and update `CHAPTERS`, `NOT_TIMES`, the persist keys and the style dials for the new film.
