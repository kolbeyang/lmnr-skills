# On-screen text (the main version)

Most people watch launch videos muted. The text version puts each line on screen as part of the picture (think Anthropic's launch videos), not as a subtitle box. Both versions share one timeline and `SUBTITLES`; the composition prop `variant: 'text' | 'subtitles'` switches between them. Ship both; lead with text.

## The text band

- Reserve a **210 px band** at the bottom only while a line is showing (`bandAt(t)`): lines closer than 4 s apart merge into one reservation, which eases in and out over 0.7 s. Shots with no text use the full frame.
- Don't crop to make room: **refit the cameras.** `fitCam(cam, band)` scales the camera by `(1080 - band) / 1080` and centres the picture at `FIT_CY(band) = 540 - band / 4`, which splits the freed gap in favour of more space above the frame (the owner asked to trade half the gap under the window for room above it). Apply it to the UI camera and the world camera alike.
- Between the picture and the text, a **progressive blur**, not a hard edge: stacked `backdrop-filter` layers (1, 2, 4, 8, 16, 32 px) with staggered gradient masks, plus a soft dimming scrim, from `1080 - band - 70` to the bottom.
- **Ease every gradient in the blur.** A plain two-stop `linear-gradient` starts with a sudden slope, and on a dark flat background the eye sees that kink as a **line** at the top of the blur (it shipped once in a review cut). Build the scrim from a smoothstep curve sampled into ~16 stops (`SCRIM` in the example), give each blur layer's mask a midpoint stop, and verify with a contrast-boosted crop of the band's top edge: `ffmpeg -i f.png -vf "crop=700:300:0:740,lutrgb=r='(val-12)*12':g='(val-12)*12':b='(val-12)*12'" c.png`. Keep the scrim colour equal to (or a hair darker than) the scene background.

## The text

- General Sans 400, 46 px, white, centred in the band, `maxWidth` 1500, **`textWrap: 'balance'`** so two-line text splits evenly.
- Each word rises a few px from a light blur and fades in, 0.045 s apart; the line fades out as a whole.
- Short phrases (see `script.md`): text on screen is read, so a phrase that lands with its reveal beats a long sentence.
- The CTA slide and end cards are full-frame overlays, so the band under them doesn't matter. If the first line starts in the first second, reserve the band from frame 0 so the opening shot doesn't shrink while it fades in; let the last line run until the CTA cut so the picture doesn't grow during the payoff hold.

## Checks

- Stills of `<Film>Text` at every line start: nothing important under the blur, two-line text balanced, the picture re-centred (not just shrunk).
- The band never "breathes" between close lines.
