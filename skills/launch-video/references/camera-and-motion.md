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
- In the text version every camera is scaled by ~0.8 (`fitCam`), so frame the full app at s ≈ 1.3 rather than 1.12, and check that the bottom of the window isn't under the blur.
- Zoom into what is being read (s 1.5–1.7 for UI text, 1.9 for a single world tile) and pull back to show relationships. **Clicks get a tight close-up** (s ≈ 3, the button about a quarter of the frame wide).
- **No meaningless moves.** Remove: pulling back only to push in again, zooming out then in around a change (use one move into the focus), and zooming out while a scene fades.
- Following a drawing: one key per new element, framing everything drawn so far.

## Easing (`lib/anim.ts`)

- `ease.camera` for camera moves, `ease.out` for things arriving, `ease.in` for things leaving, `ease.inOut` for shape changes (expand, morph), `ease.pop` sparingly.
- `prog(t, start, dur, ease)` gives 0→1; `win(t, inStart, inDur, outStart, outDur)` fades in and out.

## Reveal patterns

- **Stagger:** item i appears at `start + i * gap` (0.1–0.15 s for list rows, 0.02–0.04 s for code lines), fading in and sliding 8–10 px.
- **Typewriter / word stream:** `typed(text, t, start, cps)` or word slices at ~34 words/s for agent messages.
- **Expand:** animate height inside a column whose other items re-flow (compute positions from the animated size; keep the column centred).
- **Wire draw:** `strokeDasharray="1 1"` with `pathLength={1}` and `strokeDashoffset={1 - p}`, plus a short bright dash at the head while drawing.

## Product → world: zoom to blank

No iris or circular reveal. Zoom straight into the centre of a small element whose middle is empty (the running step's spinner next to `start_sandbox` in the example) until that empty centre **is** the frame; then the screen is blank and the next scene starts on it.

- Log-space scale from the current framing to ~600× over ~1.1 s with `ease.in`, centred on the element (the centre moves onto it in the first ~0.75 s). A 5 px spinner ring at 600× is ~3000 px off screen.
- Once the ring has flown off, fade a full-frame layer to the world background colour (~0.2 s), then fade the world in (~0.3 s) and start its first reveal right away. Total ≈ the old iris (about 1.3 s from the start of the zoom).
- Precision matters at that zoom: give the target a **fixed size**, compute its centre from layout constants (not the DOM), and watch for offsets (panel borders, insets). Check a frame just before the blank: the ring must be dead centre.
- If the feature has no spinner, pick another small hollow element (a status ring, an icon) on the step that leads into the world.

## End cards

As in the Signals launch video: two **hard cuts** on a solid `#1a1a1a` frame, no fades.

1. `laminar.sh/<feature>` in General Sans 500, 78 px, white, centred (~3.5 s).
2. The Laminar logo (`public/conclusion-logo.svg`, 252.9 × 43.9 at 720p, ×1.5 at 1080p), centred (~3.5 s), to the end.

Cut to the first card straight from the payoff; hold the payoff ~1 s longer than feels necessary first.
