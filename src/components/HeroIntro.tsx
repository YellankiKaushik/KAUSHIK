import { useState } from "react";

const statements = [
  "Turning difficult ideas into working software.",
  "I build complete AI products, from architecture to deployment.",
  "Agentic AI · Generative AI · Local AI · Developer Tools.",
  "Models, APIs, data, interfaces and infrastructure.",
];

const trackStatements = [...statements, statements[0]];
const motionPreferenceKey = "kaushik.hero-intro-motion";

function readMotionPreference() {
  try {
    return window.localStorage.getItem(motionPreferenceKey) === "enabled";
  } catch {
    return false;
  }
}

export default function HeroIntro() {
  const [paused, setPaused] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(readMotionPreference);

  function toggleMotionPreference() {
    const enabled = !motionEnabled;
    setMotionEnabled(enabled);
    setPaused(false);
    try {
      if (enabled) window.localStorage.setItem(motionPreferenceKey, "enabled");
      else window.localStorage.removeItem(motionPreferenceKey);
    } catch {
      // Keep the preference for this visit when browser storage is unavailable.
    }
  }

  return <>
    <div className="hero-rotation" id="hero-statements">
      <p className="sr-only">{statements[0]}</p>
      <div className="hero-rotation-text" aria-hidden="true">
        {statements.map(statement => <span className="hero-rotation-measure" key={statement}>{statement}</span>)}
        <div className="hero-rotation-track" data-motion-enabled={motionEnabled || undefined}
          data-paused={paused || undefined}>
          {trackStatements.map((statement, index) => (
            <span key={index === statements.length ? "first-repeat" : statement}>{statement}</span>
          ))}
        </div>
      </div>
    </div>
    <button className="hero-motion-toggle" type="button" aria-controls="hero-statements"
      onClick={() => setPaused(value => !value)}>
      {paused ? "Resume animated introduction" : "Pause animated introduction"}
    </button>
    <button className="hero-motion-toggle hero-motion-opt-in" type="button" aria-controls="hero-statements"
      aria-pressed={motionEnabled} onClick={toggleMotionPreference}>
      Animate introduction
    </button>
  </>;
}
