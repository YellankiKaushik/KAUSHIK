import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import portrait from "@/assets/profile.jpeg";
import { useViewportPlayback } from "@/hooks/useViewportPlayback";
import { analyticsConsentEpoch, trackEvent } from "@/utils/analytics";

const reelPath = "/public/media/personal-reel.mp4";
const reelAvailable = Object.keys(import.meta.glob("/public/media/*.mp4", { query: "?url" })).includes(reelPath);
const reelUrl = `${import.meta.env.BASE_URL}media/personal-reel.mp4`;

type VideoWithAudioInfo = HTMLVideoElement & {
  audioTracks?: { length: number };
  mozHasAudio?: boolean;
  webkitAudioDecodedByteCount?: number;
};

export default function HeroMedia() {
  const { ref, active, reducedMotion } = useViewportPlayback<HTMLElement>();
  const video = useRef<HTMLVideoElement>(null);
  const consentAtPlay = useRef<number>();
  const measured = useRef(new Set<number>());
  const [preference, setPreference] = useState<"auto" | "play" | "pause">("auto");
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [muted, setMuted] = useState(true);
  const portraitImage = useRef<HTMLImageElement>(null);
  const [painted, setPainted] = useState(false);
  const hasReel = reelAvailable && !failed;

  const detectAudio = (media: VideoWithAudioInfo) => {
    if ((media.audioTracks?.length ?? 0) > 0 || media.mozHasAudio || (media.webkitAudioDecodedByteCount ?? 0) > 0) {
      setHasAudio(true);
    }
  };

  useEffect(() => {
    let frame = 0;
    let canceled = false;
    void portraitImage.current?.decode().catch(() => {}).then(() => {
      if (!canceled) frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setPainted(true));
      });
    });
    return () => {
      canceled = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  function play(media: HTMLVideoElement) {
    if (!media.hasAttribute("src")) media.src = reelUrl;
    return media.play();
  }

  useEffect(() => {
    const media = video.current;
    if (!hasReel || !media) return;

    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (active && (preference === "play" || (painted && preference === "auto" && !reducedMotion && !saveData))) {
      void play(media).catch(() => {
        // The portrait and manual play control remain available when autoplay is blocked.
      });
    } else {
      media.pause();
    }
  }, [active, hasReel, painted, preference, reducedMotion]);

  return <figure className="hero-media" ref={ref}>
    <div className="hero-media-frame" data-playing={started && hasReel ? "true" : undefined}>
      <img ref={portraitImage} src={portrait} alt={started && hasReel ? "" : "Kaushik Yellanki"} width="412" height="530" {...{ fetchpriority: "high" }} />
      {hasReel && <>
        <video ref={video} muted={muted} loop playsInline preload="none"
          aria-label="My technology meetups and hackathons"
          aria-describedby="hero-reel-description"
          aria-hidden={!started}
          onLoadedMetadata={event => detectAudio(event.currentTarget)}
          onTimeUpdate={event => {
            const media = event.currentTarget;
            if (!hasAudio) detectAudio(media);
            if (consentAtPlay.current === undefined || consentAtPlay.current !== analyticsConsentEpoch() ||
              document.hidden || !Number.isFinite(media.duration) || media.duration <= 0) return;
            for (const percent of [25, 50, 75, 90]) {
              if (media.currentTime / media.duration * 100 < percent || measured.current.has(percent)) continue;
              measured.current.add(percent);
              trackEvent("hero_video_progress", { percent });
            }
          }}
          onVolumeChange={event => setMuted(event.currentTarget.muted)}
          onPlay={() => {
            consentAtPlay.current = analyticsConsentEpoch();
            setPlaying(true);
            trackEvent("hero_video_playback", { action: "play" });
          }}
          onPlaying={() => setStarted(true)}
          onPause={() => { setPlaying(false); trackEvent("hero_video_playback", { action: "pause" }); }}
          onError={() => setFailed(true)} />
        <div className="hero-media-controls" role="group" aria-label="Video controls">
          <button type="button" className="hero-media-toggle" aria-label={playing ? "Pause video" : "Play video"}
            onClick={() => {
              const media = video.current;
              if (!media) return;
              if (media.paused) {
                setPreference("play");
                void play(media).catch(() => {});
              } else {
                setPreference("pause");
                media.pause();
              }
            }}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
          {hasAudio && <button type="button" className="hero-media-toggle" aria-label={muted ? "Unmute video" : "Mute video"}
            onClick={() => {
              const media = video.current;
              if (media) {
                trackEvent("hero_video_control", { action: media.muted ? "unmute" : "mute" });
                media.muted = !media.muted;
              }
            }}>
            {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>}
        </div>
      </>}
    </div>
    {hasReel && <figcaption id="hero-reel-description" className="sr-only">A silent visual montage of technology meetups and hackathons. The community section provides the event details and participation context in text.</figcaption>}
  </figure>;
}
