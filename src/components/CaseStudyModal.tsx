import { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  initialPreviewIndex?: number;
  onClose: () => void;
  onInquireAbout: (topic: string) => void;
}

function DualPathLoRaFlow() {
  const onlineSteps = [
    'Civilian Phone',
    'Laravel PWA / TWA',
    'Liveness + Photo + GPS',
    'MDRRMO Admin',
  ];
  const offlineSteps = [
    'Nearby Phone (No Data)',
    'ESP32 Wi-Fi Portal',
    '16-Record Queue',
    'Raw-LoRa Relay',
    'NODE_1 Backhaul',
    'Laravel & Similarity',
  ];

  return (
    <div className="mt-6 rounded-xl border border-[#232B36] bg-[#090C10] p-4 sm:p-5">
      <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
        Dual-Path Reporting & Offline LoRa Flow
      </h4>
      <p className="mt-1 text-xs text-[#A3AEB9]">
        How AksyRes routes community road-accident reports to MDRRMO under connected and low-connectivity conditions.
      </p>

      <div className="mt-4 space-y-4">
        <div>
          <p className="font-mono text-[11px] font-medium text-[#60A5FA]">
            Online Path (Internet Available)
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {onlineSteps.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-md border border-[#232B36] bg-[#0F141B] px-2.5 py-1.5 font-mono text-[11px] text-[#E6EDF3]">
                  {step}
                </span>
                {i < onlineSteps.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#7B8794]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#232B36] pt-4">
          <p className="font-mono text-[11px] font-medium text-[#60A5FA]">
            Offline Path (Weak / No Mobile Data — Raw LoRa Multihop)
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {offlineSteps.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-md border border-[#232B36] bg-[#0F141B] px-2.5 py-1.5 font-mono text-[11px] text-[#E6EDF3]">
                  {step}
                </span>
                {i < offlineSteps.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#7B8794]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-xs text-[#A3AEB9]">
            Relays preserve the originating node ID; NODE_1 bridges accepted traffic to Laravel and resolves registered origin-node reference coordinates. A bounded response cache supports later reply retrieval.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyModal({
  study,
  initialPreviewIndex = 0,
  onClose,
  onInquireAbout,
}: CaseStudyModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [activePreviewIdx, setActivePreviewIdx] = useState(initialPreviewIndex);

  useEffect(() => {
    setImgFailed(false);
    setActivePreviewIdx(initialPreviewIndex);
  }, [study?.id, initialPreviewIndex]);

  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) {
    return null;
  }

  const gallery = study.previewGallery ?? [];
  const activePreview = gallery[activePreviewIdx] ?? gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="no-print fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#05070A]/85 p-2.5 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-2 w-full max-w-4xl overflow-hidden rounded-xl border border-[#323D4D] bg-[#0F141B] shadow-2xl shadow-black/60 sm:my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-3 border-b border-[#232B36] bg-[#0B0F15] px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="text-xs text-[#A3AEB9]">
              <span>{study.category}</span>
              <span className="mx-1.5 text-[#7B8794]" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{study.year}</span>
            </p>
            <h3
              id="case-study-modal-title"
              className="mt-1 break-words font-display text-lg font-semibold leading-snug tracking-tight text-[#E6EDF3] sm:text-2xl"
            >
              {study.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#232B36] bg-[#0F141B] text-[#E6EDF3] transition-colors hover:border-[#323D4D] hover:bg-[#151B24] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Single hero image for non-gallery cards */}
        {gallery.length === 0 && study.image && !imgFailed && (
          <div className="max-h-72 w-full overflow-hidden border-b border-[#232B36] bg-[#090C10]">
            <img
              src={study.image}
              alt={study.imageAlt ?? study.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full max-h-72 w-full object-cover"
            />
          </div>
        )}

        {/* Body */}
        <div className="max-h-[76vh] overflow-y-auto px-4 py-4 sm:max-h-[72vh] sm:px-8 sm:py-6">
          {/* Interactive Real Interface Previews Gallery */}
          {gallery.length > 0 && activePreview && (
            <div className="mb-6 overflow-hidden rounded-xl border border-[#232B36] bg-[#090C10]">
              <div className="flex flex-col gap-2.5 border-b border-[#232B36] bg-[#0B0F15] px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-4">
                <div
                  role="tablist"
                  aria-label="AksyRes interface previews"
                  className="flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-[#232B36] bg-[#090C10] p-1 sm:inline-flex sm:w-fit"
                >
                  {gallery.map((item, idx) => {
                    const friendlyLabels = [
                      'Admin Dashboard',
                      'Online App (PWA)',
                      'Offline LoRa Portal',
                    ];
                    const tabLabel = study.isCapstone
                      ? (friendlyLabels[idx] ?? item.shortLabel)
                      : item.shortLabel;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activePreviewIdx}
                        onClick={() => setActivePreviewIdx(idx)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          idx === activePreviewIdx
                            ? 'bg-[#3B82F6] text-white'
                            : 'text-[#A3AEB9] hover:text-[#E6EDF3]'
                        }`}
                      >
                        {tabLabel}
                      </button>
                    );
                  })}
                </div>

                <a
                  href={activePreview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD] whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open full image</span>
                </a>
              </div>

              <div className="flex max-h-[340px] justify-center overflow-auto bg-[#070A0E] p-3 sm:max-h-[420px] sm:p-4">
                <img
                  src={activePreview.url}
                  alt={activePreview.alt}
                  className="h-auto w-auto max-w-full rounded-md border border-[#232B36]"
                />
              </div>

              <div className="border-t border-[#232B36] bg-[#0B0F15] px-5 py-3">
                <p className="text-xs font-semibold text-[#E6EDF3]">{activePreview.label}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A3AEB9]">
                  {activePreview.subtitle}
                </p>
              </div>
            </div>
          )}

          <p className="font-mono text-sm font-medium text-[#60A5FA] tabular-nums">
            Outcome: {study.outcomeMetric}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#C9D1D9]">{study.summary}</p>

          {/* Dual-Path LoRa Architecture Schematic for AksyRes */}
          {study.isCapstone && <DualPathLoRaFlow />}

          {study.webDetail && (
            <div className="mt-6 space-y-6 border-t border-[#232B36] pt-6">
              <div>
                <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                  Project Context & Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A3AEB9]">
                  {study.webDetail.problem}
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                  Architecture & Implementation
                </h4>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#C9D1D9]">
                  {study.webDetail.architecture.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                  Measured Outcomes & Delivery
                </h4>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#C9D1D9]">
                  {study.webDetail.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {study.webDetail.boundaries && study.webDetail.boundaries.length > 0 && (
                <div className="rounded-lg border border-[#232B36] bg-[#0B0F15] p-4">
                  <h4 className="font-display text-sm font-semibold text-[#E6EDF3]">
                    Scope & Operational Boundaries
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#A3AEB9]">
                    {study.webDetail.boundaries.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#7B8794]"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t border-[#232B36] pt-4">
                <p className="text-xs text-[#A3AEB9]">
                  <span className="font-medium text-[#E6EDF3]">Stack: </span>
                  <span className="font-mono">{study.webDetail.stack.join(' · ')}</span>
                </p>
                <p className="mt-1.5 text-xs text-[#A3AEB9]">
                  {study.webDetail.repoLabel} · {study.webDetail.demoLabel}
                </p>
              </div>
            </div>
          )}

          {study.troubleshootingDetail && (
            <div className="mt-6 space-y-6 border-t border-[#232B36] pt-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                    Reported Symptom
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3AEB9]">
                    {study.troubleshootingDetail.symptom}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                    Environment
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3AEB9]">
                    {study.troubleshootingDetail.environment}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[#232B36] bg-[#0B0F15] p-4">
                <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                  Root Cause Analysis
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#C9D1D9]">
                  {study.troubleshootingDetail.rootCause}
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                  Resolution Steps
                </h4>
                <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#C9D1D9]">
                  {study.troubleshootingDetail.resolutionSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs text-[#60A5FA] tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#E6EDF3]">
                  Verification & Prevention
                </h4>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#C9D1D9]">
                  {study.troubleshootingDetail.verificationAndPrevention.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-col-reverse gap-2.5 border-t border-[#232B36] bg-[#0B0F15] px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] w-full rounded-md border border-[#232B36] bg-[#0F141B] px-4 py-2 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#323D4D] cursor-pointer sm:min-h-[40px] sm:w-auto"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => onInquireAbout(study.title)}
            className="min-h-[42px] w-full rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer sm:min-h-[40px] sm:w-auto"
          >
            Ask about this project
          </button>
        </div>
      </div>
    </div>
  );
}
