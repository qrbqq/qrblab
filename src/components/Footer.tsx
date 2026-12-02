import {siteConfig} from '../data/siteConfig';
import {ScrollReveal} from './ScrollReveal';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="font-ui-sans mt-auto border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <ScrollReveal staggerIndex={0} className="flex items-center gap-3.5">
          <span
            className="inline-flex h-8 items-center justify-center rounded-lg border border-white/[0.16] bg-white/[0.03] px-2.5 text-xs font-bold leading-none tracking-[0.06em] text-[#FFFFFF] tabular-nums select-none sm:text-sm"
            style={{
              fontFamily: 'var(--font-oxanium)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {siteConfig.brandMark}
          </span>
          <p className="text-xs text-[var(--text-secondary)]">
            {siteConfig.footer.tagline}
          </p>
        </ScrollReveal>

        <ScrollReveal staggerIndex={1}>
          <p className="font-mono-tabular text-xs text-[var(--text-secondary)]">
            © {currentYear} {siteConfig.footer.copyright}
          </p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
