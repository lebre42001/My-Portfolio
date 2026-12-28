import { useState } from 'react';
import { ArrowDownRight, ArrowRight, FileText, Terminal } from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/portfolioData';

interface HeroProps {
  onViewResume: () => void;
  onJumpToInquiry: () => void;
}

export default function Hero({ onViewResume, onJumpToInquiry }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="no-print border-b border-[#232B36] bg-[#090C10]">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-20">
        {/* Split-screen hero aligned at matching height */}
        <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <img
                src={PROFILE.avatarImage}
                alt={PROFILE.avatarAlt}
                className="h-14 w-14 shrink-0 rounded-xl border border-[#323D4D] bg-white object-cover object-top sm:h-[72px] sm:w-[72px]"
              />
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-[#E6EDF3]">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs font-medium leading-relaxed text-[#A3AEB9] sm:text-sm">
                  <span>B.S. IT Student</span>
                  <span className="mx-1.5 text-[#7B8794]" aria-hidden="true">·</span>
                  <span>Capstone Manager</span>
                  <span className="mx-1.5 text-[#7B8794]" aria-hidden="true">·</span>
                  <span className="whitespace-nowrap">600 hrs OJT</span>
                </p>
              </div>
            </div>

            <h1 className="mt-5 font-display text-[clamp(1.85rem,5.8vw,3.4rem)] font-semibold leading-[1.12] tracking-tight text-[#E6EDF3]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#A3AEB9] sm:mt-5 sm:text-base">
              {PROFILE.heroLead}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onViewResume}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer whitespace-nowrap sm:w-auto sm:shrink-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={onJumpToInquiry}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-md border border-[#323D4D] bg-[#0F141B] px-5 py-2.5 text-sm font-medium text-[#E6EDF3] transition-colors hover:bg-[#151B24] cursor-pointer whitespace-nowrap sm:w-auto sm:shrink-0"
              >
                <span>Contact Me</span>
                <ArrowDownRight className="h-4 w-4 text-[#A3AEB9]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A3AEB9] sm:mt-7">
              <span>{PROFILE.location}</span>
              <span className="text-[#7B8794]" aria-hidden="true">·</span>
              <span>{PROFILE.responseWindow}</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative flex h-full min-h-[240px] overflow-hidden rounded-xl border border-[#232B36] bg-[#0F141B] sm:min-h-[300px] lg:min-h-[390px]">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F141B] via-[#151B24] to-[#090C10] p-8 text-center">
                  <Terminal className="mb-3 h-10 w-10 text-[#60A5FA]" aria-hidden="true" />
                  <p className="font-display text-lg font-medium text-[#E6EDF3]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-[#A3AEB9]">{PROFILE.title}</p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for legible caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090C10]/95 via-[#090C10]/65 to-transparent px-4 pb-3.5 pt-14 sm:px-5 sm:pb-4">
                <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <p className="text-xs font-medium leading-snug text-[#E6EDF3]">
                    AksyRes: Laravel PWA, ESP32–LoRa & documentation
                  </p>
                  <a
                    href="#work"
                    className="pointer-events-auto inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD] whitespace-nowrap shrink-0"
                  >
                    <span>See dashboards</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#232B36] overflow-hidden rounded-xl border border-[#232B36] bg-[#0F141B] sm:mt-12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {IMPACT_METRICS.map((metric, index) => (
            <div
              key={metric.label}
              className={`p-4 sm:p-5 lg:p-6 ${
                index >= 2 ? 'sm:border-t sm:border-[#232B36] lg:border-t-0' : ''
              } ${index % 2 === 1 ? 'sm:border-l sm:border-[#232B36] lg:border-l-0' : ''}`}
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#E6EDF3] tabular-nums lg:text-[1.7rem]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#E6EDF3]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A3AEB9]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
