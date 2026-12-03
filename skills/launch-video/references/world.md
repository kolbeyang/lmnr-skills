# World chapter: the dot-grid diagram

The world is one big 2-D coordinate space (world px) on a dark background (`#121212`-ish) with a dot grid. Diagram scenes are placed at fixed world positions; a single camera (`worldCamera`) flies between them. Later artifacts (PR page, results page) sit below the diagram so the camera can pan down to them.

## The grid, and snapping to it

- One dot every **40 world px**, dots at `40n + 0.5` (an SVG `<pattern>` 40×40 with a circle at 0.5,0.5, r≈1.1, starting at a multiple of 40).
- Grid-aligned boxes have **edges halfway between dots** (`40n + 20.5`), so each box holds whole cells and no corner touches a dot. Sizes are whole cells: row 80 (2 cells), gap 40 (1), width 560 (14).
- Pick the Figma→world scale K and origin O so that every size × K is a multiple of 40 and edges land on `40n + 20.5`, in **every** settled state (for example both the closed list and the opened task). Intermediate animation frames may be off-grid.
- Verify at full resolution with a zoomed crop (`ffmpeg crop+scale flags=neighbor`).

## Building blocks (Laminar style)

Copy and adapt from `example/src/world/`:

- **Tiles:** `#262626` body, `#313131` icon cell, `#212121` empty body, white Inter 10 px labels (Figma units, scaled by K).
- **Eval-task row** (`Opening.tsx`: `EvalTask`): 32-unit header with a circle icon and the name, optional empty body.
- **Containers with labels** (`Parity.tsx`): "Production" vs "Eval sandbox" columns, slots, and service icons from `public/figma`.
- **Wires:** thin (1 px) translucent grey paths (`#373737`), rounded corners (`cornerPath`). Draw them with the landing-hero style: reveal along the path with a brighter head dot. Packets (short dashes travelling along wires) are optional and several can travel at once. No coloured (for example orange) wires.
- **Agent disc** (`parts.tsx`: `Disc`): the spinner that represents the Laminar Agent; it matches the UI spinner for the match-cut.
- **Status:** circle → check transition in success green `#36d399`; reds `#e25050`.

Keep the palette grey. Colour means status, **or** identity when it matches the app (for example the app's own per-version colours, so the diagram matches the chart). Never decorative colour.

## Designing a diagram without Figma

When no Figma is given, compose the scene from the blocks above, in the example's style:

- One concept per scene, and one kind of box per concept (a call, an agent, a version, a release). Label every box in plain words.
- Abstract content as grey bars (lines of text) and small squares (tools or items) inside tiles, rather than tiny real text.
- **Text size:** world text × camera scale must be ≥ ~16 px on screen. Check it on stills before you build more scenes.
- Show change with motion: a box splits, a new version stacks beside the old one, a wire draws to a new box.
- Snap everything to the grid (above). Leave room for the subtitle box.

## Placing a Figma frame

When the user gives Figma frames for a scene, build the scene in Figma units in its own component, then place it with `transform: scale(K)` at origin `O` in world space (`toWorld(x, y) = O + (x, y) * K`). Export world rects (`FOCUS_WORLD`, `SB_WORLD`) for other scenes and the camera to target. Use Figma's exact paths for wires.

## Transitions between scenes

- **Morph:** the element the story follows becomes the next scene's container: lerp its world rect (`lerpRect`) into the target, cross-fade its fill, slide its header out, and only then hand off to the next scene's own drawing.
- **Clear the stage:** elements that leave slide away from the focus (above up, below down; left left, right right) while fading, rather than popping out.
- **Cut back to the app:** grow a diagram element (a turn card, a version box) into the app window at the same camera framing, cross-fade to the real UI inside it, and clamp the camera so the window still fills the frame. Or pan down to a page placed below the diagram (as the example does for the PR).
- **Match-cut from the UI:** the UI camera zooms into a small element (a spinner) with log-space scale until it fills the frame, then the world irises open (`clip-path: circle(r)`) on the same shape at the same screen position. To end on a black screen, zoom into the centre of a dark element.
