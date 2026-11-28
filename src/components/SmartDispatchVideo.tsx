import {useEffect, useRef, useState} from 'react';
import {
  DISPATCH_VIDEO_PRELOAD_MARGIN,
  resolveSmartVideoSrc,
} from '../utils/videoPreload';

interface SmartDispatchVideoProps {
  src: string;
  ariaLabel: string;
  onError: () => void;
}

export function SmartDispatchVideo({
  src,
  ariaLabel,
  onError,
}: SmartDispatchVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasEnteredProximity, setHasEnteredProximity] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return typeof window.IntersectionObserver !== 'function';
  });
  const [metadataReady, setMetadataReady] = useState(false);

  useEffect(() => {
    setMetadataReady(false);
    if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      setHasEnteredProximity(true);
      return;
    }

    const node = containerRef.current;
    if (!node) {
      return;
    }

    let cancelled = false;
    const observer = new window.IntersectionObserver(
      (entries) => {
        if (cancelled) return;
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setHasEnteredProximity(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        root: null,
        rootMargin: DISPATCH_VIDEO_PRELOAD_MARGIN,
        threshold: 0.01,
      },
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [src]);

  const activeSrc = resolveSmartVideoSrc(src, hasEnteredProximity);

  return (
    <div
      ref={containerRef}
      className={
        metadataReady ? 'w-fit max-w-full' : 'min-h-[160px] min-w-[240px] w-fit max-w-full'
      }
    >
      <video
        src={activeSrc}
        controls
        playsInline
        preload="metadata"
        aria-label={ariaLabel}
        data-testid="dispatch-video"
        data-preloaded={String(hasEnteredProximity)}
        data-metadata-ready={String(metadataReady)}
        onLoadedMetadata={() => setMetadataReady(true)}
        onError={() => {
          if (activeSrc) {
            onError();
          }
        }}
        className="block w-auto max-w-full h-auto max-h-[70vh] md:max-h-[580px]"
      />
    </div>
  );
}
