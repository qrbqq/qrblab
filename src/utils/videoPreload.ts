export const DISPATCH_VIDEO_PRELOAD_MARGIN = '400px 0px';

export const HERO_VIDEO_READY_STATE_THRESHOLD = 2;

export function isHeroVideoFrameReady(readyState: number): boolean {
  return Number.isFinite(readyState) && readyState >= HERO_VIDEO_READY_STATE_THRESHOLD;
}

export function resolveSmartVideoSrc(
  resolvedUrl: string,
  hasEnteredProximity: boolean,
): string | undefined {
  if (!hasEnteredProximity) {
    return undefined;
  }
  const trimmed = typeof resolvedUrl === 'string' ? resolvedUrl.trim() : '';
  return trimmed || undefined;
}
