# Replace the hero reel

Replace `public/media/personal-reel.mp4` using the same filename. Both hosts serve this local file through their own base path. `src/assets/profile.jpeg` supplies the initial portrait and fallback.

Use an MP4 with H.264 video, yuv420p pixel format, fast-start metadata, and optional AAC audio. Keep people and text inside a safe portrait crop. The current public rendition is 1440 × 2560, 30 fps, 61.93 seconds and 37,639,688 bytes. It is a browser-compatible encoding of the full 2160 × 3840, 60 fps source. The exact original is preserved in the local source backup outside the repository and public build; only the H.264 rendition is committed and deployed. Test higher-bitrate replacements on a throttled mobile connection before adopting them.

The site waits for the portrait to render before attempting muted inline playback. The video loops and pauses when it leaves view or the tab is hidden. Automatic playback is suppressed for reduced-motion or available Save-Data preferences. Manual Play remains available. The mute control appears when the browser detects an audio track. A missing, blocked or failed video leaves the portrait in place. Supply captions or equivalent accessible text if speech carries information a visitor needs.

```powershell
ffprobe -v error -show_entries stream=codec_name,width,height:format=duration,size -of json public/media/personal-reel.mp4
$env:VERCEL = '1'
npm run build -- --outDir hero-review.local
npm run preview -- --outDir hero-review.local --host 127.0.0.1 --port 4174
```

Open [localhost preview](http://127.0.0.1:4174/) on desktop and mobile viewports. Check the crop and portrait fallback, muted playback, keyboard Play/Pause, reduced motion, and pause/resume as the reel leaves and re-enters the viewport. For the GitHub Pages build, clear `VERCEL`, use a separate output directory and open the preview under `/KAUSHIK/`.
