# Verify, render, upload

## Stills after every change

```sh
npx remotion still src/index.ts <CompId> out/f.png --frame=<N> --scale=0.5   # N = seconds * 30
```

- Render the frames at the beats you touched, plus one before and one after each transition.
- **Contact sheet** for a sequence: render 3–6 frames, then `ffmpeg -i a.png -i b.png -i c.png -filter_complex hstack=3 row.png` (and `vstack` for rows). Look at the image; don't assume.
- **Alignment checks:** full resolution plus a zoomed crop: `ffmpeg -i f.png -vf "crop=480:300:600:60,scale=960:-1:flags=neighbor" crop.png`.
- `npm run typecheck` before every commit.
- If a still hangs, stop that one render and retry a single frame; don't fire off many in parallel.

## What to look for

- Nothing important is hidden behind the subtitle box (bottom ~140 px).
- Text fits its box (no ellipsis on names that matter, buttons wide enough for their label).
- Counts and names agree across scenes (`data.ts`).
- No empty frames at chapter joins; no element pops in without an entrance.
- The camera is still while things are being read.

## Render

```sh
npm run render            # out/<name>.mp4, H.264, 1920×1080, 30 fps
```

Render with subtitles on (the default) for review. Pass `--props='{"subtitles":false}'` for a voiceover-ready clean version if asked.

## Upload and report

Upload the MP4 with the storage upload your environment already provides (for example the S3 upload used for other artifacts) and get a shareable URL. Reply with:

- the video link (and a clean link, if rendered)
- duration and chapter list with timestamps
- the subtitle script as it plays
- anything you had to invent or simplify, and where the code lives (repo or branch)
