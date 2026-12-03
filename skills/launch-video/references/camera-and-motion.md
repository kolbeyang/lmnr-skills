# Camera and motion

## Camera

Two cameras: `uiCamera(t)` in app-screen coordinates (1440×900) and `worldCamera(t)` in world coordinates. Each is a `Key<Cam>[]` list (`{ t, v: { x, y, s }, ease }`) inside `derived()`, applied as

```ts
transform: `translate(${960 - cam.x * cam.s}px, ${540 - cam.y * cam.s}px) scale(${cam.s})`, transformOrigin: '0 0'
```

Rules:

- **Hold → move → hold.** A move is two keys: the hold value at the move's start, and the new value at its end with `ease.camera` (slow start, long settle, ~0.9–1.5 s). Between moves, repeat the same value exactly. **No subtle drifts** (s 1.12 → 1.14 over 3 s): reviewers read them as jitter.
- **Subtitle room:** at the full-app framing (s ≈ 1.12) the bottom ~95 px of the app sits under the subtitle box. Frame full-app shots at s ≤ 1.0, or offset the camera down, so nothing that matters is covered.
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

## Zooming into an element (match-cut precision)

At 30–45× zoom, a 1–2 px error puts the cut visibly off-centre.

- Pick a target with a **fixed size** (a spinner, a status dot, a version dot, an icon), and compute its centre from layout constants, not the DOM. Watch for offsets that shift inner coordinates: panel borders (1 px), insets, and a pill wider than its rail.
- If the feature has no spinner, use the most distinctive small element on screen (a status dot, an avatar, an icon) that the world's first shape can echo.
- Zoom with log-space scale, centred on the target, until the target's dark interior fills the frame.
- Check a **full-resolution crop** of the frame just before the cut: the target must be dead centre.

## Iris

`<AbsoluteFill style={{ clipPath: `circle(${r}px at 960px 540px)` }}>`, with r growing to ~1250 over 0.55 s `ease.in`, started as the UI zoom reaches its maximum. Start r at the target's on-screen radius at that moment (not 0), so the world appears inside the element. Overlap the two chapters by ~0.6 s so there is never an empty frame.

## Title

Centre stack: the feature name in General Sans 92 px (blur + rise in), then "on" plus the Laminar logo (`public/laminar-logo.svg`, white). Fade everything out over the last 0.6 s.
