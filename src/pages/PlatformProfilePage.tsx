import {useMemo} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {papers} from '../data/papers';
import {labLogs} from '../data/labLog';
import {siteConfig, siteCopy} from '../data/siteConfig';
import {resolvePlatformProfileIdentity} from '../utils/labLog';
import {getLatestPapers} from '../utils/papers';
import {EmptyStateCard} from '../components/EmptyStateCard';
import {PaperCard} from '../components/PaperCard';
import {PlatformEmblem} from '../components/PlatformEmblem';
import {ScrollReveal} from '../components/ScrollReveal';
import {VerifiedBadge} from '../components/VerifiedBadge';

export function PlatformProfilePage() {
  const platform = useMemo(() => resolvePlatformProfileIdentity(siteConfig), []);
  const latestPapers = useMemo(() => getLatestPapers(papers, 6), []);

  return (
    <div className="w-full pb-20">
      {/* =========================================================================
          1. PLATFORM COVER BANNER
          ========================================================================= */}
      <div
        data-testid="platform-cover-banner"
        className="profile-cover-marquee-container relative flex h-28 w-full items-center overflow-hidden border-t border-b border-white/[0.08] bg-[#050505] md:h-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_0%,rgba(56,189,248,0.06)_0%,transparent_72%)]"
        />

        <div className="profile-cover-marquee-track flex items-center whitespace-nowrap">
          {Array.from({length: 8}).map((_, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center gap-6 px-4 whitespace-nowrap"
            >
              <span
                className="font-display-bebas whitespace-nowrap text-2xl font-bold tracking-[0.06em] text-[#E5E5E5] md:text-3xl"
                style={{textTransform: 'none', textWrap: 'nowrap'}}
              >
                {platform.bannerText}
              </span>
              <span className="text-xl font-light text-white/30">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          2. PLATFORM IDENTITY HEADER (0101 · @0101 · Sky Blue Verified Badge)
          ========================================================================= */}
      <div className="mx-auto w-full max-w-3xl px-4 md:px-6">
        <header className="relative pb-7">
          <div className="relative z-10 -mt-14 inline-flex md:-mt-16">
            <PlatformEmblem
              sizeClass="h-28 w-28 md:h-32 md:w-32"
              textSizeClass="text-2xl md:text-[1.7rem]"
              className="ring-4 ring-[#050505] shadow-2xl"
              alt={platform.displayName}
            />
          </div>

          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
              <h1
                className="font-display-heading text-3xl font-bold text-[#F5F5F5] md:text-4xl"
                style={{textTransform: 'none'}}
              >
                {platform.displayName}
              </h1>
              <VerifiedBadge
                variant="sky"
                size={26}
                label={`Verified ${platform.displayName}`}
              />
              <span
                data-testid="platform-publications-badge"
                className="font-mono-tabular inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.14] bg-white/[0.045] px-2.5 py-1 text-xs font-medium tracking-wide tabular-nums text-[#E5E5E5] backdrop-blur-md sm:text-[13px]"
                style={{
                  textTransform: 'none',
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 6px 18px rgba(0, 0, 0, 0.45)',
                }}
              >
                <span className="text-white/60">Studies</span>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <span className="font-semibold text-[#F5F5F5] tabular-nums">
                  {papers.length}
                </span>
              </span>
              <span
                data-testid="platform-dispatches-badge"
                className="font-mono-tabular inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.14] bg-white/[0.045] px-2.5 py-1 text-xs font-medium tracking-wide tabular-nums text-[#E5E5E5] backdrop-blur-md sm:text-[13px]"
                style={{
                  textTransform: 'none',
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 6px 18px rgba(0, 0, 0, 0.45)',
                }}
              >
                <span className="text-white/60">Dispatches</span>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <span className="font-semibold text-[#F5F5F5] tabular-nums">
                  {labLogs.length}
                </span>
              </span>
            </div>

            <p
              className="font-mono-tabular mt-1 text-sm text-[#8A8A8A]"
              style={{textTransform: 'none'}}
            >
              {platform.handle}
            </p>
          </div>

          <p className="font-body-prose mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {platform.bio}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium sm:text-sm">
            <Link
              to="/qrb-lab"
              className="group inline-flex min-h-[40px] items-center gap-2 border-b border-white/[0.18] pb-1 text-[#F5F5F5] transition-colors hover:border-white hover:text-white"
            >
              <span className="normal-case" style={{textTransform: 'none'}}>
                {siteCopy.home.exploreQrbLab}
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              to="/log"
              className="group inline-flex min-h-[40px] items-center gap-2 border-b border-white/[0.12] pb-1 text-[var(--text-secondary)] transition-colors hover:border-white/50 hover:text-[#F5F5F5]"
            >
              <span>Founder Profile (@qrbqq)</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </header>

        {/* =========================================================================
            3. PLATFORM CHARTER & REGISTERED ARCHIVE INDEX (Unboxed Hairline Dividers)
            ========================================================================= */}
        <section
          aria-label="0101 Platform Architecture"
          className="border-t border-b border-white/[0.08] py-5 sm:py-6"
        >
          <p className="font-eyebrow-mono text-[10px] font-medium tracking-[0.14em] text-[#707070] sm:text-[11px]">
            02 / PLATFORM IDENTITY · PROFILE 2
          </p>
          <h2
            className="font-display-bebas mt-1 text-xl font-bold tracking-[0.04em] text-[#F5F5F5] sm:text-2xl"
            style={{textTransform: 'none'}}
          >
            0101 · QRBLAB COLLECTIVE INFRASTRUCTURE
          </h2>
          <p className="font-body-prose mt-2 text-xs leading-relaxed text-[var(--text-primary)]/90 sm:text-sm sm:leading-relaxed">
            Dedicated institutional index coordinating open engineering research across Artificial Intelligence, Mechatronics, Robotics, and Autonomous Systems. All technical monographs and dispatches are maintained in a zero-tracking static architecture.
          </p>
        </section>

        <section aria-label="Registered Publications" className="pt-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="font-eyebrow-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-eyebrow)]">
              {siteCopy.home.latestEyebrow}
            </p>
            <Link
              to="/qrb-lab"
              className="normal-case text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[#F5F5F5]"
              style={{textTransform: 'none'}}
            >
              {siteCopy.qrbLab.title} →
            </Link>
          </div>

          {latestPapers.length === 0 ? (
            <ScrollReveal staggerIndex={1}>
              <EmptyStateCard
                eyebrow={siteCopy.home.latestEmptyStatus}
                title={siteCopy.home.latestEmptyTitle}
                description={siteCopy.home.latestEmptyDescription}
                actionLabel={siteCopy.home.exploreQrbLab}
                actionTo="/qrb-lab"
              />
            </ScrollReveal>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {latestPapers.map((paper) => (
                <PaperCard key={paper.id} paper={paper} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
