# Camera and motion

## Camera

Two cameras: `uiCamera(t)` in app-screen coordinates (1440×900) and `worldCamera(t)` in world coordinates. Each is a `Key<Cam>[]` list (`{ t, v: { x, y, s }, ease }`) inside `derived()`, applied as

```ts
transform: `translate(${960 - cam.x * cam.s}px, ${540 - cam.y * cam.s}px) scale(${cam.s})`, transformOrigin: '0 0'
```

Rules:

- **Hold → move → hold.** A move is two keys: the hold value at the move's start, and the new value at its end with `ease.camera` (slow start, long settle, ~0.9–1.5 s). Between moves, repeat the same value exactly. **No subtle drifts** (s 1.12 → 1.14 over 3 s): reviewers read them as jitter.
- Each move has a reason: frame the next thing the subtitle names. Fit the content with margin, and keep it above the subtitle box (centre the camera slightly below the content's centre).
- Zoom into what is being read (s 1.5–1.7 for UI text, 1.9 for a single world tile) and pull back to show relationships.
- Following a drawing: one key per new element, framing everything drawn so far.

## Easing (`lib/anim.ts`)

- `ease.camera` for camera moves, `ease.out` for things arriving, `ease.in` for things leaving, `ease.inOut` for shape changes (expand, morph), `ease.pop` sparingly.
- `prog(t, start, dur, ease)` gives 0→1; `win(t, inStart, inDur, outStart, outDur)` fades in and out.

## Reveal patterns

- **Stagger:** item i appears at `start + i * gap` (0.1–0.15 s for list rows, 0.02–0.04 s for code lines), fading in and sliding 8–10 px.
- **Typewriter / word stream:** `typed(text, t, start, cps)` or word slices at ~34 words/s for agent messages.
- **Expand:** animate height inside a column whose other items re-flow (compute positions from the animated size; keep the column centred).
- **Wire draw:** `strokeDasharray="1 1"` with `pathLength={1}` and `strokeDashoffset={1 - p}`, plus a short bright dash at the head while drawing.

## Iris

`<AbsoluteFill style={{ clipPath: `circle(${r}px at 960px 540px)` }}>`, with r from 0 to ~1250 over 0.55 s `ease.in`, started as the UI zoom reaches its maximum. Overlap the two chapters by ~0.6 s so there is never an empty frame.

## Title

Centre stack: the feature name in General Sans 92 px (blur + rise in), then "on" plus the Laminar logo (`public/laminar-logo.svg`, white). Fade everything out over the last 0.6 s.
