'use client';

import { useEffect, useRef, useState } from 'react';

interface DemoVideoProps {
  title?: string;
  eyebrow?: string;
  description?: string;
  videoSrc: string;
  posterSrc: string;
}

export default function DemoVideo({
  title = 'See RaiokiuAI in Action',
  eyebrow = 'Platform Demo',
  description = 'Watch how RaiokiuAI agents work across channels with real-time interactions, memory, tools, and guardrails.',
  videoSrc = '/videos/raiokuiai2.mp4',
  posterSrc = '/logo-mark.png',
}: DemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  // Intersection Observer for lazy loading video metadata
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && videoRef.current && !videoRef.current.src) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section demo-video-section" aria-labelledby="demo-title" ref={containerRef}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="demo-title">{title}</h2>
          {description && <p>{description}</p>}
        </div>

        <div className="demo-video-wrapper reveal d1">
          {/* 16:9 aspect-ratio wrapper prevents layout shift */}
          <div className="video-container">
            <video
              ref={videoRef}
              className="demo-video"
              poster={posterSrc}
              preload="metadata"
              playsInline
              muted
              controls
              aria-label={`${title} video demonstration`}
            >
              {isInView && <source src={videoSrc} type="video/mp4" />}
              <p>
                Your browser doesn't support HTML5 video.{' '}
                <a href={videoSrc}>Download the video</a> instead.
              </p>
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
