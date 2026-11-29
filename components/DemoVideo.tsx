'use client';

import { useRef, useState } from 'react';

/** Chapters of the Agent Studio demo, in seconds. Kept in sync with the video's scene list. */
const CHAPTERS: { t: number; label: string }[] = [
  { t: 0, label: 'The problem' },
  { t: 10.5, label: 'Build your AI team' },
  { t: 18.5, label: 'Your knowledge & APIs' },
  { t: 39.5, label: 'Every channel' },
  { t: 63.5, label: 'For your business' },
];

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * The product demo. It shows the poster and a play button until the visitor asks for it,
 * and only then loads the video (preload="none"), so it costs the page nothing up front.
 * Chapter buttons start or seek the video at that part.
 */
export default function DemoVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = (at?: number) => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    if (typeof at === 'number') v.currentTime = at;
    void v.play().catch(() => { /* autoplay blocked: the native controls are now visible */ });
  };

  return (
    <div className="demo">
      <div className={`demo-frame${started ? ' is-started' : ''}`}>
        <video
          ref={video}
          className="demo-video"
          src="/demo/agent-studio-demo.mp4"
          poster="/demo/agent-studio-demo-poster.jpg"
          preload="none"
          playsInline
          controls={started}
          width={1280}
          height={720}
          aria-label="Agent Studio product demo: building a team of AI agents, connecting knowledge and APIs, and going live on WhatsApp, web and voice"
          onPlay={() => setStarted(true)}
        />
        {!started && (
          <button type="button" className="demo-play" onClick={() => play()} aria-label="Play the Agent Studio demo (1:28)">
            <span className="demo-play-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </span>
            <span className="demo-play-label">Watch the demo <span className="demo-len">1:28</span></span>
          </button>
        )}
      </div>
      <ol className="demo-chapters" aria-label="Jump to a part of the demo">
        {CHAPTERS.map((c) => (
          <li key={c.t}>
            <button type="button" onClick={() => play(c.t)}>
              <span className="demo-ch-t">{fmt(c.t)}</span>
              {c.label}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
