import {siteConfig} from '../data/siteConfig';
import {isSafeExternalUrl} from '../utils/url';
import {ArchitecturalFrame} from './ArchitecturalFrame';
import {KineticHeadline} from './KineticHeadline';
import {ScrollReveal} from './ScrollReveal';

export function ConnectChannelsSection() {
  const {connect} = siteConfig;
  const channels = connect.channels.filter((ch) => isSafeExternalUrl(ch.href));

  return (
    <ArchitecturalFrame
      id="connect"
      ariaLabel={connect.heading}
      livingBorder
      spacing="compact"
    >
      <div>
        <div className="mb-8 flex flex-col gap-3 sm:mb-10">
          <ScrollReveal staggerIndex={0} className="flex items-center gap-3">
            <p className="font-eyebrow-mono min-w-0 text-[10px] font-medium leading-relaxed text-[#707070] sm:shrink-0 sm:text-[11px]">
              {connect.eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-white/[0.08] sm:block"
            />
          </ScrollReveal>

          <KineticHeadline
            as="h2"
            text={connect.heading}
            className="text-3xl text-[#F5F5F5] sm:text-4xl lg:text-[3rem]"
          />
        </div>

        <ul
          data-testid="connect-channels-list"
          className="border-t border-b border-white/[0.08] divide-y divide-white/[0.08]"
        >
          {channels.map((channel, index) => (
            <li key={channel.id}>
              <ScrollReveal staggerIndex={index}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-channel-id={channel.id}
                  className="group flex min-h-[60px] items-center justify-between gap-4 py-4 transition-colors duration-200 hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:py-5 sm:px-2"
                >
                  <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                    <span className="font-eyebrow-mono text-[11px] font-medium tabular-nums text-[#707070] transition-colors group-hover:text-[#A0A0A0]">
                      {channel.index}
                    </span>
                    <span
                      className="font-display-bebas text-2xl tracking-[0.04em] text-[#F5F5F5] transition-colors group-hover:text-white sm:text-3xl"
                      style={{textTransform: 'none'}}
                    >
                      {channel.name}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                    <span className="font-mono-tabular text-xs text-[#8A8A8A] transition-colors group-hover:text-[#E5E5E5] sm:text-sm">
                      {channel.handle}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono-tabular inline-block text-base leading-none text-[#A0A0A0] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white sm:text-lg"
                    >
                      ↗
                    </span>
                  </div>
                </a>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </ArchitecturalFrame>
  );
}
