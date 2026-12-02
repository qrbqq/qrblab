import {useCallback, useState} from 'react';
import {
  HeroParticleIntro,
  type IntroVisualState,
} from '../components/HeroParticleIntro';
import {HeroVideoBackdrop} from '../components/HeroVideoBackdrop';
import {ArchitecturalMarquee} from '../components/ArchitecturalMarquee';
import {EditorialMethodologySection} from '../components/EditorialMethodologySection';
import {ConnectChannelsSection} from '../components/ConnectChannelsSection';
import {KineticHeadline} from '../components/KineticHeadline';
import {StatementCard} from '../components/StatementCard';
import {siteConfig} from '../data/siteConfig';
import {prefersReducedMotion} from '../hooks/useScrollReveal';
import {hasIntroPlayedInMemory} from '../utils/particleIntro';

function hasAutostartParam(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.search.includes('autostart=1') ||
    window.location.hash.includes('autostart=1')
  );
}

export function HomePage() {
  const [introState, setIntroState] = useState<IntroVisualState>(() => {
    const skipIntro =
      hasIntroPlayedInMemory() || prefersReducedMotion() || hasAutostartParam();
    return skipIntro
      ? {active: false, stage: 'complete', heroReveal: 1}
      : {active: true, stage: 'deep-space', heroReveal: 0};
  });

  const handleIntroStateChange = useCallback((next: IntroVisualState) => {
    setIntroState(next);
  }, []);

  const {statement} = siteConfig;
  const allParagraphs = statement.paragraphs;
  const openingParagraph = allParagraphs[0] ?? '';
  const purposeIndex = statement.purposeParagraphIndex;
  const middleParagraphs = allParagraphs.slice(1, purposeIndex);
  const purposeParagraph = allParagraphs[purposeIndex] ?? '';
  const closingParagraphs = allParagraphs.slice(purposeIndex + 1);

  return (
    <div className="relative w-full overflow-x-clip">
      {/* Full-Bleed Top Ambient Visual Showcase + Pure GPU WebGL2 Particle Intro */}
      <section
        id="overview"
        aria-label={siteConfig.brandMark}
        data-intro-active={String(introState.active)}
        data-intro-stage={introState.stage}
        className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[var(--bg-canvas)]"
      >
        <HeroVideoBackdrop introActive={introState.active} />

        <HeroParticleIntro
          active={introState.active}
          onStateChange={handleIntroStateChange}
        />

        {/* Minimal Unbuttoned Top-Left 0101 Identity Mark */}
        <span
          aria-hidden={introState.heroReveal < 0.25}
          style={{
            opacity: introState.heroReveal,
            fontFamily: 'var(--font-oxanium)',
            fontVariantNumeric: 'tabular-nums',
          }}
          data-testid="hero-brand-mark"
          className="pointer-events-none absolute top-5 start-4 z-10 select-none text-lg font-bold leading-none tracking-[0.06em] text-[#FFFFFF] tabular-nums transition-opacity duration-300 sm:top-6 sm:start-6 sm:text-xl"
        >
          {siteConfig.brandMark}
        </span>

        {/* Subtle Architectural Registration Marks */}
        <span
          aria-hidden="true"
          style={{opacity: introState.heroReveal}}
          className="font-mono-tabular pointer-events-none absolute top-6 end-6 z-10 hidden select-none text-xs text-white/25 transition-opacity duration-300 sm:block"
        >
          +
        </span>
        <span
          aria-hidden="true"
          style={{opacity: introState.heroReveal}}
          className="font-mono-tabular pointer-events-none absolute bottom-6 end-6 z-10 hidden select-none text-xs text-white/25 transition-opacity duration-300 sm:block"
        >
          +
        </span>

        {/* Uncluttered Lower-Start Editorial Personal Identity Lockup (Zero Nav/CTA Buttons) */}
        <div
          style={{
            opacity: introState.heroReveal,
            transform: `translate3d(0, ${(1 - introState.heroReveal) * 14}px, 0)`,
          }}
          className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-3 pt-24 pb-10 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-6 sm:pb-14 lg:px-8 lg:pb-16"
        >
          <div className="max-w-lg lg:max-w-2xl">
            <p className="font-mono-tabular text-[11px] font-medium tracking-[0.12em] text-white/75">
              {siteConfig.heroEyebrow}
            </p>

            <KineticHeadline
              as="h1"
              text={siteConfig.heroHeadline}
              triggerReady={!introState.active || introState.heroReveal >= 0.25}
              className="mt-2.5 text-4xl text-[#F5F5F5] sm:text-5xl lg:text-[3.75rem]"
            />

            <p className="font-mono-tabular mt-2.5 text-[11px] font-medium tracking-[0.08em] text-[#9BA1AE]">
              {siteConfig.heroDisciplines}
            </p>
          </div>
        </div>
      </section>

      {/* Architectural Discipline Marquee Strip */}
      <ArchitecturalMarquee />

      {/* Continuous Personal Identity Flow */}
      <div className="w-full">
        {/* 1. Personal Statement & Philosophy */}
        <StatementCard
          title={statement.title}
          openingParagraph={openingParagraph}
          middleParagraphs={middleParagraphs}
          purposeParagraph={purposeParagraph}
          closingParagraphs={closingParagraphs}
          readFullLabel={statement.readFullLabel}
          collapseLabel={statement.collapseLabel}
        />

        {/* 2. Engineering Philosophy & Four Technical Domain Pillars */}
        <EditorialMethodologySection id="philosophy" />

        {/* 3. Official Social Channels (Exact Order) */}
        <ConnectChannelsSection />
      </div>
    </div>
  );
}
