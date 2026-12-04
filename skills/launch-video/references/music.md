# Music

The example ships three beds, each scored offline to the film's cue points by `scripts/music.mjs` (deterministic, ~8 s to run):

| Track | Character |
| --- | --- |
| `piano` | Salamander grand: broken chords that fill in as the film builds, a melody over the payoff |
| `strings` | VSCO2 celli + violins pads, pizzicato pulse from the world on |
| `pulse` | Soft synth arpeggio, sub kick from the world on, noise riser into the zoom cut |

All three: D major, vi–IV–I–V at 90 bpm; quieter at the start, fuller from the world; the busy parts **stop on the CTA slide**, a soft accent lands on its click, and the final chord lands on the first end card. One fixed gain per track (no loudness normalisation, which flattens the build), soft-limited.

## Adapting

1. Set `CUE` (click, fix, world, sandbox, pr, evals, cta, ctaClick, card, logo) and `END` to your timeline. A showcase has no world: map `world`/`sandbox` to the moments where the film should lift.
2. `npm run music` writes `public/music/{piano,strings,pulse}.mp3`. **Re-run after any retime**, or accents drift off their cuts.
3. The composition plays `music`/`musicVolume` props, defaulting to `src/music.json` (written by the editor's Save). The editor's **Music** panel picks the track; an `<audio>` element follows the DialKit timeline while it plays (the Player itself is only seeked, so it can't play audio).
4. Render with the default, or `--props='{"music":"strings"}'`. Report which track you chose.

## Licences

`sound-sources/salamander` is **CC BY 3.0**: the published video needs a credit ("Piano: Salamander Grand Piano by Alexander Holm, CC BY 3.0"). The strings are CC0. Don't add samples without a known licence.
