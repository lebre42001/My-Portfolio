import { ExternalLink, Play, Video } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { parseVideoSource, type StoredVideoMeta } from '../utils/videoStorage';

interface CaseStudiesProps {
  capstoneProofCount: number;
  demoVideoUrl: string;
  demoVideoTitle: string;
  demoVideoNote: string;
  uploadedVideoUrl: string | null;
  uploadedVideoMeta: StoredVideoMeta | null;
  onSelectCaseStudy: (study: CaseStudy, initialPreviewIndex?: number) => void;
  onOpenVideoManager: () => void;
}

export default function CaseStudies({
  capstoneProofCount,
  demoVideoUrl,
  demoVideoTitle,
  demoVideoNote,
  uploadedVideoUrl,
  uploadedVideoMeta,
  onSelectCaseStudy,
  onOpenVideoManager,
}: CaseStudiesProps) {
  const aksyres = CASE_STUDIES.find((study) => study.isCapstone) ?? CASE_STUDIES[0];
  const gallery = aksyres?.previewGallery ?? [];
  const admin = gallery[0];
  const online = gallery[1];
  const lora = gallery[2];

  if (!aksyres || gallery.length < 3) {
    return null;
  }

  const parsedLink = parseVideoSource(demoVideoUrl);
  const hasUploadedVideo = Boolean(uploadedVideoUrl);
  const hasLinkedVideo = Boolean(parsedLink);
  const hasAnyVideo = hasUploadedVideo || hasLinkedVideo;
  const videoTitle = demoVideoTitle.trim() || 'AksyRes System Walkthrough';

  return (
    <section id="work" className="no-print border-b border-[#232B36] bg-[#090C10] py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA]">
              02. Capstone Project
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#E6EDF3] sm:text-3xl lg:text-4xl">
              AksyRes Dashboards
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3AEB9] sm:text-base">
              Real interface previews from my emergency response capstone. Click any screen to view it full size and see how the system works.
            </p>
          </div>

          {capstoneProofCount > 0 && (
            <p className="font-mono text-xs text-[#A3AEB9] tabular-nums whitespace-nowrap shrink-0">
              {capstoneProofCount} proof link{capstoneProofCount === 1 ? '' : 's'} attached
            </p>
          )}
        </div>

        {/* Three real AksyRes dashboard previews */}
        <article className="mt-8 overflow-hidden rounded-xl border border-[#323D4D] bg-[#0F141B] sm:mt-10">
          <div className="grid grid-cols-1 gap-3.5 bg-[#0B0F15] p-3.5 sm:grid-cols-2 sm:gap-4 sm:p-5 lg:grid-cols-12 lg:p-6">
            {/* Admin Dashboard (wider) */}
            <button
              type="button"
              onClick={() => onSelectCaseStudy(aksyres, 0)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#232B36] bg-[#090C10] text-left transition-colors hover:border-[#3B82F6] cursor-pointer sm:col-span-2 lg:col-span-6"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#232B36] bg-[#0F141B]">
                <img
                  src={admin.url}
                  alt={admin.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                <div className="min-w-0">
                  <span className="block font-display text-sm font-semibold text-[#E6EDF3]">
                    Admin Dashboard
                  </span>
                  <span className="mt-0.5 block text-xs text-[#A3AEB9]">
                    MDRRMO reports, map & logs
                  </span>
                </div>
                <span className="mt-0.5 text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0">
                  View full screen
                </span>
              </div>
            </button>

            {/* Online Civilian PWA */}
            <button
              type="button"
              onClick={() => onSelectCaseStudy(aksyres, 1)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#232B36] bg-[#090C10] text-left transition-colors hover:border-[#3B82F6] cursor-pointer lg:col-span-3"
            >
              <div className="aspect-[4/5] max-h-[320px] w-full overflow-hidden border-b border-[#232B36] bg-[#0F141B] sm:max-h-none lg:aspect-auto lg:h-full lg:max-h-[260px]">
                <img
                  src={online.url}
                  alt={online.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col gap-1 px-4 py-3">
                <span className="font-display text-sm font-semibold text-[#E6EDF3]">
                  Online App (PWA)
                </span>
                <span className="text-xs text-[#A3AEB9]">
                  Mobile citizen reporting app
                </span>
                <span className="mt-1 text-xs font-medium text-[#60A5FA]">
                  View full screen
                </span>
              </div>
            </button>

            {/* Offline ESP32-LoRa Portal */}
            <button
              type="button"
              onClick={() => onSelectCaseStudy(aksyres, 2)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#232B36] bg-[#090C10] text-left transition-colors hover:border-[#3B82F6] cursor-pointer lg:col-span-3"
            >
              <div className="aspect-[4/5] max-h-[320px] w-full overflow-hidden border-b border-[#232B36] bg-[#0F141B] sm:max-h-none lg:aspect-auto lg:h-full lg:max-h-[260px]">
                <img
                  src={lora.url}
                  alt={lora.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col gap-1 px-4 py-3">
                <span className="font-display text-sm font-semibold text-[#E6EDF3]">
                  Offline LoRa Portal
                </span>
                <span className="text-xs text-[#A3AEB9]">
                  Offline ESP32 Wi-Fi form
                </span>
                <span className="mt-1 text-xs font-medium text-[#60A5FA]">
                  View full screen
                </span>
              </div>
            </button>
          </div>
        </article>

        {/* System Demo Video proof block */}
        {hasAnyVideo ? (
          <div className="mt-6 overflow-hidden rounded-xl border border-[#232B36] bg-[#0F141B]">
            <div className="flex flex-col justify-between gap-3 border-b border-[#232B36] bg-[#0B0F15] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5 sm:py-4">
              <div className="flex min-w-0 items-start gap-3">
                <Play className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="break-words font-display text-base font-semibold text-[#E6EDF3]">
                    {videoTitle}
                  </h3>
                  <p className="mt-0.5 break-words text-xs text-[#A3AEB9]">
                    {demoVideoNote.trim() ||
                      (hasLinkedVideo && parsedLink
                        ? `Live system walkthrough video · ${parsedLink.provider}`
                        : `Local walkthrough video${uploadedVideoMeta ? ` · ${uploadedVideoMeta.name}` : ''}`)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 shrink-0 pl-7 sm:pl-0">
                {hasLinkedVideo && (
                  <a
                    href={demoVideoUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD] whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open video</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onOpenVideoManager}
                  className="text-xs font-medium text-[#7B8794] transition-colors hover:text-[#E6EDF3] cursor-pointer whitespace-nowrap"
                >
                  Owner: change video
                </button>
              </div>
            </div>

            <div className="bg-[#070A0E] p-3 sm:p-5">
              {hasLinkedVideo && parsedLink ? (
                parsedLink.kind === 'iframe' ? (
                  <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#232B36] bg-black">
                    <iframe
                      src={parsedLink.embedUrl}
                      title={videoTitle}
                      className="h-full w-full"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : parsedLink.kind === 'video' ? (
                  <video
                    src={parsedLink.embedUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full rounded-lg border border-[#232B36] bg-black"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#323D4D] bg-[#0B0F15] px-6 py-10 text-center">
                    <Video className="mb-2.5 h-6 w-6 text-[#60A5FA]" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#E6EDF3]">{videoTitle}</p>
                    <p className="mt-1 max-w-md text-xs text-[#A3AEB9]">
                      This video link cannot be embedded directly. Open it in a new tab to watch the walkthrough.
                    </p>
                    <a
                      href={parsedLink.embedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Watch Video</span>
                    </a>
                  </div>
                )
              ) : uploadedVideoUrl ? (
                <div>
                  <video
                    src={uploadedVideoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full rounded-lg border border-[#232B36] bg-black"
                  />
                  <p className="mt-2.5 text-center text-xs text-[#7B8794]">
                    Playing video saved in this browser. To let visitors on other devices watch it, add a Google Drive, YouTube, or Loom link under Owner: change video.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[#232B36] bg-[#0F141B] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Video className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-sm font-semibold text-[#E6EDF3]">
                  System Walkthrough Video
                </h3>
                <p className="mt-0.5 text-xs text-[#A3AEB9]">
                  A short demo video of the live AksyRes website will appear here once added.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenVideoManager}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7B8794] transition-colors hover:text-[#E6EDF3] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Owner: add video</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
