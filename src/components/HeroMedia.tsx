import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import portrait from "@/assets/profile.jpeg";
import { useViewportPlayback } from "@/hooks/useViewportPlayback";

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
  const [preference, setPreference] = useState<"auto" | "play" | "pause">("auto");
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [muted, setMuted] = useState(true);
  const hasReel = reelAvailable && !failed;

  const detectAudio = (media: VideoWithAudioInfo) => {
    if ((media.audioTracks?.length ?? 0) > 0 || media.mozHasAudio || (media.webkitAudioDecodedByteCount ?? 0) > 0) {
      setHasAudio(true);
    }
  };

  useEffect(() => {
    const media = video.current;
    if (!hasReel || !media) return;

    if (active && (preference === "play" || (preference === "auto" && !reducedMotion))) {
      void media.play().catch(() => {
        // The portrait and manual play control remain available when autoplay is blocked.
      });
    } else {
      media.pause();
    }
  }, [active, hasReel, preference, reducedMotion]);

  return <figure className="hero-media" ref={ref}>
    <div className="hero-media-frame" data-playing={started && hasReel ? "true" : undefined}>
      <img src={portrait} alt={started && hasReel ? "" : "Kaushik Yellanki"} width="412" height="530" {...{ fetchpriority: "high" }} />
      {hasReel && <>
        <video ref={video} src={reelUrl} poster={portrait} muted={muted} loop playsInline preload="metadata"
          aria-label="Kaushik Yellanki at technology meetups and hackathons"
          aria-hidden={!started}
          onLoadedMetadata={event => detectAudio(event.currentTarget)}
          onTimeUpdate={hasAudio ? undefined : event => detectAudio(event.currentTarget)}
          onVolumeChange={event => setMuted(event.currentTarget.muted)}
          onPlay={() => setPlaying(true)} onPlaying={() => setStarted(true)}
          onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
        <div className="hero-media-controls" role="group" aria-label="Video controls">
          <button type="button" className="hero-media-toggle" aria-label={playing ? "Pause video" : "Play video"}
            onClick={() => {
              const media = video.current;
              if (!media) return;
              if (media.paused) {
                setPreference("play");
                void media.play().catch(() => {});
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
              if (media) media.muted = !media.muted;
            }}>
            {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>}
        </div>
      </>}
    </div>
  </figure>;
}
