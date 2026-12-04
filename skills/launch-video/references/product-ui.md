# Product chapter: recreated Laminar UI

The product chapter is a fake "screen recording": a 1440×900 app window drawn in React, framed by a camera, with a cursor that clicks things.

## Recreate, don't imagine

- Find the real page in `lmnr-private/frontend` (or `lmnr/frontend`): components, Tailwind classes, copy, lucide icons, spacing. Port the look to inline styles with tokens in `src/ui/theme.ts` (`C.*` colours, `L.*` layout constants such as button centres the cursor targets).
- Use the real copy for buttons, tabs, menus and headers. Data inside (names, numbers, traces) is fictional but realistic and consistent; keep it all in `data.ts`.
- If the user gives a Figma link, implement from it exactly (Figma MCP `get_design_context` + screenshot), and download its assets into `public/`.

## Include the app frame

Real Laminar pages sit in an inset panel next to the project sidebar. Prefer including the sidebar and header (the example omits them; both are acceptable, but say which you chose) (with the feature's nav item selected) so it reads as the real app; the camera can crop in once the viewer is oriented.

## Unreleased or enterprise-only UI

If the UI exists only in `lmnr-private` (enterprise, unreleased) or depends on an integration the public docs don't describe, you may still show it, but flag every such element in your report so the user can decide. If the feature has no UI at all, build it in the product's visual language and say so.

## Show only what the story needs

- Skip set-up steps the viewer can infer (connect-GitHub dialogs, menus for options). Preset the control to the option the story uses: a split button already reading "Fix and create evals", not a dropdown that opens.
- Every click must move the story forward. Usually 2–4 clicks in the whole product chapter.

## Lists arrive item by item

When a line introduces a list (clusters, sessions, versions), its items appear **one at a time with a hard cut** (opacity 0 → 1, no fade), ~0.12 s apart, starting on the line's first words, and all in before the cursor reaches them.

## Cursor and clicks

- The cursor path is keyframes (`trackVec`) to `L.*` targets: arrive about 0.1 s before the click, hold 0.3–0.4 s after it, then drift off to a neutral spot.
- Show clicks like the real app: the button's fill lightens on hover and a bit more while pressed (`pressed={press(t, T.click)}`). **No click ripple and no scale bump** on the button or cursor (rejected as fake). Frame the click tightly (camera s ≈ 3 on the button).
- Fade the cursor out when it is not needed.

## Agent panel (chat with steps)

- Tool steps appear one by one (`T.stepsStart + i * T.stepGap`), each a lucide icon + mono tool name + a short muted note (`search_code  issue_refund`). Use believable tool names from the real Laminar agent.
- Collapse finished step groups to a header ("9 steps").
- Agent messages stream word by word, and must be **short**: "Fix complete.\nNow creating evals to test the fix." Long explanations are unreadable at video speed. Use `white-space: pre-line` for line breaks and size the block to its lines.
- Lay the panel out as fixed-height blocks so every position (for example the spinner the camera dives into) is computable without measuring the DOM.

## Lists and names

Names in lists (clusters, sessions, versions, eval cases) must read as plain English at a glance: "Refunds orders without checking them", "Makes up tracking numbers". Avoid jargon like "Escalation loop on billing questions".

## Pages shown later

When a later chapter shows a page (GitHub PR, eval runs, comparison), lay it out with flex so panels fill their space: `flex-direction: column` on the page and `flex: 1; min-height: 0` on the body, so cards stretch to the bottom edge instead of leaving a gap. When a header slides in, animate its *height* (outer `height: p * H; overflow: hidden`, inner `translateY((p-1) * H)`) so it pushes the content down instead of covering it. Reveal content in story order (for example eval files first, then the fix, then the PR chrome), quickly, line by line (`lineIn` with ~0.02–0.04 s gaps).
