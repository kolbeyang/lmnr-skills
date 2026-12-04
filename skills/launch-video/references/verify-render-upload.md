# Verify, render, upload

## Stills after every change

```sh
npx remotion still src/index.ts <CompId> out/f.png --frame=<N> --scale=0.5   # N = seconds * 30
```

- For more than a couple of frames use `npm run stills -- out/s 2.6 7.5 18.2 --comp=<Id>`: it bundles once (each `remotion still` re-bundles, ~20 s).
- Render the frames at the beats you touched, plus one before and one after each transition.
- **Contact sheet** for a sequence: render 3–6 frames, then tile them with gaps so tile edges aren't mistaken for clipping: `ffmpeg -pattern_type glob -i 'out/s/*.png' -filter_complex "tile=3x2:padding=12:color=0x808080" sheet.png`. Look at the image; don't assume.
- **Alignment checks:** full resolution plus a zoomed crop: `ffmpeg -i f.png -vf "crop=480:300:600:60,scale=960:-1:flags=neighbor" crop.png`.
- `npm run typecheck` before every commit.
- If a still hangs, stop that one render and retry a single frame; don't fire off many in parallel.

## What to look for

- Nothing important is hidden behind the subtitle box (bottom ~140 px).
- Text fits its box (no ellipsis on names that matter, buttons wide enough for their label).
- Counts and names agree across scenes (`data.ts`).
- Code and diff text uses the bundled JetBrains Mono (`MONO`), so line wraps are the same on every machine.
- No empty frames at chapter joins; no element pops in without an entrance.
- The camera is still while things are being read.

## Render

```sh
npm run render:text       # main: on-screen text, out/<name>-text.mp4
npm run render            # voiceover cut with subtitles, out/<name>.mp4
```

Check stills of **both** compositions; the text version reframes every shot. Pass `--props='{"subtitles":false}'` for a clean picture if asked.

## Upload and report

Upload the MP4 with the artifact-storage tool your environment already provides (S3, Supabase storage, …) and get a shareable URL. Reply with:

- both video links (on-screen text first)
- duration and chapter list with timestamps
- the subtitle script as it plays
- anything you had to invent or simplify, and where the code lives (repo or branch)
