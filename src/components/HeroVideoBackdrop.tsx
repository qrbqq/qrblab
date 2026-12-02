import {memo, useCallback, useEffect, useRef, useState} from 'react';
import {resolveAssetUrl} from '../utils/url';

interface HeroVideoBackdropProps {
  introActive?: boolean;
}

export const HeroVideoBackdrop = memo(function HeroVideoBackdrop({
  introActive = false,
}: HeroVideoBackdropProps) {
  const heroVideoUrl = resolveAssetUrl(
    'images/founder-hero.mp4',
    import.meta.env.BASE_URL,
  );
  const heroPosterUrl = resolveAssetUrl(
    'images/founder-portrait.png',
    import.meta.env.BASE_URL,
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inViewRef = useRef<boolean>(true);

  const [posterFailed, setPosterFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (
      !video ||
      videoFailed ||
      prefersReducedMotion ||
      !inViewRef.current ||
      document.hidden
    ) {
      return;
    }
    video.muted = true;
    video.defaultMuted = true;
    video.play().catch(() => {});
  }, [prefersReducedMotion, videoFailed]);

  const handleVideoCanPlay = useCallback(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 2) {
      setVideoReady(true);
    }
    attemptPlay();
  }, [attemptPlay]);

  const handleVideoPlaying = useCallback(() => {
    setVideoReady(true);
  }, []);

  const handleVideoError = useCallback(() => {
    setVideoFailed(true);
  }, []);

  // Ensure muted autoplay attributes and resume cleanly once intro finishes
  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion || videoFailed) {
      if (video && !video.paused) {
        video.pause();
      }
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    if (video.readyState >= 2) {
      setVideoReady(true);
    }
    if (!introActive) {
      attemptPlay();
    }
  }, [attemptPlay, introActive, prefersReducedMotion, videoFailed]);

  // Offscreen Decode Saver: pause at 0% CPU when scrolled out of view, resume when visible
  useEffect(() => {
    const containerEl = containerRef.current;
    const video = videoRef.current;
    if (!containerEl || !video || prefersReducedMotion || videoFailed) {
      return;
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else if (inViewRef.current) {
        attemptPlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (typeof IntersectionObserver === 'undefined') {
      inViewRef.current = true;
      attemptPlay();
      return () => {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visible = entry.isIntersecting && entry.intersectionRatio >= 0.05;
          inViewRef.current = visible;
          if (visible) {
            attemptPlay();
          } else if (!video.paused) {
            video.pause();
          }
        }
      },
      {threshold: [0, 0.05]},
    );

    observer.observe(containerEl);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      video.pause();
    };
  }, [attemptPlay, prefersReducedMotion, videoFailed]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Pure #050505 Neutral Monochrome Base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,#141414_0%,#050505_78%)]"
      />

      {/* Instant Portrait Backdrop Layer Underneath at Opacity 1 */}
      {!posterFailed ? (
        <img
          src={heroPosterUrl}
          alt=""
          aria-hidden="true"
          data-testid="hero-portrait-backdrop"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onError={() => setPosterFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[center_12%] opacity-100"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
        >
          <span className="font-mono-tabular text-7xl font-semibold tracking-tight text-white/10 sm:text-8xl">
            0101
          </span>
        </div>
      )}

      {/* Hardware-Accelerated Hero Portrait Video Cross-Fading Smoothly When Ready */}
      {!prefersReducedMotion && !videoFailed ? (
        <video
          ref={videoRef}
          src={heroVideoUrl}
          poster={heroPosterUrl}
          data-testid="hero-portrait-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          controlsList="nodownload noplaybackrate noremoteplayback"
          onCanPlay={handleVideoCanPlay}
          onPlaying={handleVideoPlaying}
          onError={handleVideoError}
          style={{
            opacity: videoReady ? 1 : 0,
            transform: 'translateZ(0)',
          }}
          className="hero-video-surface pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[center_12%] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      ) : null}

      {/* Lightweight Static Edge Vignette Blending Into #050505 (Zero filters/blends) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_50%_40%,rgba(5,5,5,0)_44%,rgba(5,5,5,0.62)_100%),linear-gradient(to_bottom,rgba(5,5,5,0.52)_0%,rgba(5,5,5,0.06)_36%,rgba(5,5,5,0.48)_72%,#050505_100%)]"
      />
    </div>
  );
});
