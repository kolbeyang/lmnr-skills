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

## Product → world: zoom into the clicked button

No iris or circular reveal, and no extra UI (side panels, loaders) between the click and the cut. The moment the user clicks the button that starts the feature, **zoom into that button** until its fill is the whole frame, then fade to the world background and start the next scene on it.

- Zoom **about the button's own on-screen point** (`x = b.x - (b.x - from.x) * from.s / s`), so it grows where it is instead of panning first. Log-space scale to ~600× over ~1 s with `ease.in`, starting ~0.2 s after the click.
- Put the zoom point in the button's **padding below the label**, not on the text, so the letters leave the frame first instead of flying past as giant glyphs.
- Hide the cursor right after the click (0.15 s fade) so it doesn't fly past the camera.
- Fade a full-frame layer to the world background ~0.15 s before the zoom ends (~0.2 s), then fade the world in (~0.3 s) and start its first reveal right away.
- If the first beat after the cut has text, keep the text band reserved through the cut (merge lines < 4 s apart) so the picture doesn't resize mid-zoom.
- Older variant: zooming into a small hollow element (a spinner ring) works the same way; check the target's geometry so the empty centre is really centred.

## CTA slide, then end cards

The last thing the viewer sees before the end cards is the feature's **one button (or action) alone**: hard cut to `#1a1a1a`, the real button at ~2× its in-app size, centred; the cursor glides in and clicks it once (the button's fill lightens on hover and a bit more on press; no ripple, no scaling); the only other motion is a very slow ~3.5% push-in. ~2.8 s. (`CtaCard` in the example: "Fix and create evals".) Pick the action that *is* the feature: "Open trace", "Compare versions", "Create dashboard"…

Then, as in the Signals launch video: two **hard cuts** on a solid `#1a1a1a` frame, no fades.

1. `laminar.sh/<feature>` in General Sans 500, 78 px, white, centred (~3.5 s).
2. The Laminar logo (`public/conclusion-logo.svg`, 252.9 × 43.9 at 720p, ×1.5 at 1080p), centred (~3.5 s), to the end.

Cut to the first card straight from the payoff; hold the payoff ~1 s longer than feels necessary first.
