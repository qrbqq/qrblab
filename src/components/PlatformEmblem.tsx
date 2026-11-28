interface PlatformEmblemProps {
  sizeClass?: string;
  className?: string;
  textSizeClass?: string;
  alt?: string;
}

/**
 * Clean circular platform emblem representing the 0101 organization identity.
 * Used for Profile 2 in the smart menu and on the dedicated `/0101` page.
 */
export function PlatformEmblem({
  sizeClass = 'h-9 w-9',
  className = '',
  textSizeClass = 'text-[10px] sm:text-[11px]',
  alt = '0101 platform emblem',
}: PlatformEmblemProps) {
  return (
    <span
      role="img"
      aria-label={alt}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/[0.18] bg-[#0A0A0A] select-none ${sizeClass} ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(80% 80% at 50% 20%, rgba(56, 189, 248, 0.14) 0%, rgba(255, 255, 255, 0.03) 48%, transparent 80%)',
      }}
    >
      <span
        aria-hidden="true"
        className={`font-bold leading-none tracking-[0.06em] text-[#FFFFFF] tabular-nums ${textSizeClass}`}
        style={{
          fontFamily: 'var(--font-oxanium)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        0101
      </span>
    </span>
  );
}
