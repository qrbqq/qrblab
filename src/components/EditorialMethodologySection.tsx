import {siteConfig} from '../data/siteConfig';
import {ArchitecturalFrame} from './ArchitecturalFrame';
import {KineticHeadline} from './KineticHeadline';
import {ScrollReveal} from './ScrollReveal';

interface EditorialMethodologySectionProps {
  id?: string;
}

export function EditorialMethodologySection({
  id = 'philosophy',
}: EditorialMethodologySectionProps) {
  const {philosophy} = siteConfig;

  return (
    <ArchitecturalFrame
      id={id}
      ariaLabel="Personal Engineering Philosophy & Technical Domains"
      livingBorder
      spacing="editorial"
    >
      <div>
        {/* PART A: Operating Principles & Physical Scope */}
        <section aria-labelledby="philosophy-principles-heading">
          <ScrollReveal staggerIndex={0} className="flex items-center gap-3">
            <p className="font-eyebrow-mono min-w-0 text-[10px] font-medium leading-relaxed text-[#707070] sm:shrink-0 sm:text-[11px]">
              {philosophy.eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-white/[0.08] sm:block"
            />
          </ScrollReveal>

          <KineticHeadline
            as="h2"
            id="philosophy-principles-heading"
            text={philosophy.heading}
            className="mt-4 max-w-3xl text-3xl text-[#F5F5F5] sm:text-4xl lg:text-[3rem]"
          />

          <ScrollReveal staggerIndex={2}>
            <p className="font-display-card mt-4 max-w-2xl text-lg font-medium text-[#A0A0A0] sm:text-xl">
              {philosophy.subheading}
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 border-t border-white/[0.08] lg:mt-12 lg:grid-cols-12">
            {/* Left Column: Hardware-Aware Control */}
            <ScrollReveal
              staggerIndex={1}
              className="py-8 lg:col-span-5 lg:py-10 lg:pe-12"
            >
              <p className="font-eyebrow-mono text-[10px] font-medium text-[#707070] sm:text-[11px]">
                {philosophy.principlesEyebrow}
              </p>
              <h3 className="font-display-card mt-3 text-lg font-semibold text-[#F5F5F5] sm:text-xl">
                {philosophy.scopeTitle}
              </h3>
              <p className="font-editorial-body mt-4 max-w-prose text-sm text-[#A0A0A0] sm:text-[15px]">
                {philosophy.scopeBody}
              </p>
            </ScrollReveal>

            {/* Right Column: Independent Exploration & Craft */}
            <ScrollReveal
              staggerIndex={2}
              className="border-t border-white/[0.08] py-8 lg:col-span-7 lg:border-t-0 lg:border-s lg:border-white/[0.08] lg:py-10 lg:ps-12"
            >
              <h3 className="font-display-card text-lg font-semibold text-[#F5F5F5] sm:text-xl">
                {philosophy.contextTitle}
              </h3>
              <div className="font-editorial-body mt-4 max-w-prose space-y-4 text-sm text-[#A0A0A0] sm:text-[15px]">
                {philosophy.contextParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* PART B: The Four Technical Domain Pillars */}
        <section
          aria-labelledby="philosophy-pillars-heading"
          className="mt-20 border-t border-white/[0.08] pt-20 md:mt-24 md:pt-24"
        >
          <ScrollReveal staggerIndex={0} className="flex items-center gap-3">
            <p className="font-eyebrow-mono min-w-0 text-[10px] font-medium leading-relaxed text-[#707070] sm:shrink-0 sm:text-[11px]">
              {philosophy.pillarsEyebrow}
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-white/[0.08] sm:block"
            />
          </ScrollReveal>

          <KineticHeadline
            as="h2"
            id="philosophy-pillars-heading"
            text={philosophy.pillarsHeading}
            className="mt-4 max-w-3xl text-3xl text-[#F5F5F5] sm:text-4xl lg:text-[3rem]"
          />

          <div className="mt-10 grid grid-cols-1 border-t border-white/[0.08] sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {philosophy.pillars.map((pillar, index) => {
              const mobileTopBorder =
                index > 0 ? 'border-t border-white/[0.08]' : '';
              const tabletGridBorders =
                index >= 2
                  ? 'sm:border-t sm:border-white/[0.08]'
                  : 'sm:border-t-0';
              const tabletColumnDivider =
                index % 2 === 1 ? 'sm:border-s sm:border-white/[0.08]' : '';
              const desktopBorders =
                index > 0
                  ? 'lg:border-t-0 lg:border-s lg:border-white/[0.08]'
                  : 'lg:border-t-0 lg:border-s-0';

              const tabletPadding =
                index % 2 === 0 ? 'sm:pe-7' : 'sm:ps-7';
              const desktopPadding =
                index === 0
                  ? 'lg:ps-0 lg:pe-7'
                  : index === philosophy.pillars.length - 1
                    ? 'lg:ps-7 lg:pe-0'
                    : 'lg:px-7';

              return (
                <ScrollReveal
                  key={pillar.id}
                  staggerIndex={index % 4}
                  className={`flex flex-col py-8 lg:py-10 ${mobileTopBorder} ${tabletGridBorders} ${tabletColumnDivider} ${desktopBorders} ${tabletPadding} ${desktopPadding}`}
                >
                  <p className="font-eyebrow-mono text-[11px] font-medium text-[#707070]">
                    {pillar.code}
                  </p>
                  <h3 className="font-display-card mt-3 text-base font-semibold text-[#F5F5F5] sm:text-lg">
                    {pillar.title}
                  </h3>
                  <p className="font-editorial-body mt-3 text-sm text-[#A0A0A0]">
                    {pillar.description}
                  </p>
                </ScrollReveal>
              );
            })}
          </div>
        </section>
      </div>
    </ArchitecturalFrame>
  );
}
