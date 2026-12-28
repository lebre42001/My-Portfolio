import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, FolderOpen, Link2, Printer, Search } from 'lucide-react';
import {
  CREDENTIALS,
  EXPERIENCE_LIST,
  PROFILE,
  SKILL_GROUPS,
  isSafeHttpUrl,
  type ProofLinksState,
} from '../data/portfolioData';
import type { ProofModalTab } from './ProofLinksModal';

export type ResumeTab = 'experience' | 'skills' | 'credentials';
type SkillFilter = 'All' | 'Web Development' | 'IoT & LoRa' | 'IT Troubleshooting';
type CertFilter = 'All' | 'Linked';

interface ResumeHubProps {
  activeTab: ResumeTab;
  onTabChange: (tab: ResumeTab) => void;
  proofLinks: ProofLinksState;
  onOpenProofModal: (tab: ProofModalTab) => void;
  onNotify: (message: string) => void;
}

export default function ResumeHub({
  activeTab,
  onTabChange,
  proofLinks,
  onOpenProofModal,
  onNotify,
}: ResumeHubProps) {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [certQuery, setCertQuery] = useState('');
  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const allCredentials = useMemo(
    () => [...CREDENTIALS, ...proofLinks.customCertificates],
    [proofLinks.customCertificates]
  );

  const hasResumeDriveUrl = isSafeHttpUrl(proofLinks.resumeDriveUrl);
  const hasCertsFolderUrl = isSafeHttpUrl(proofLinks.certificatesFolderUrl);

  const linkedCertCount = useMemo(
    () =>
      allCredentials.filter((cred) =>
        isSafeHttpUrl(proofLinks.certificateLinks[cred.id] ?? cred.driveUrl ?? '')
      ).length,
    [allCredentials, proofLinks.certificateLinks]
  );

  const filteredCredentials = useMemo(() => {
    const q = certQuery.trim().toLowerCase();
    return allCredentials.filter((cred) => {
      const url = proofLinks.certificateLinks[cred.id] ?? cred.driveUrl ?? '';
      if (certFilter === 'Linked' && !isSafeHttpUrl(url)) return false;
      if (!q) return true;
      return `${cred.title} ${cred.issuer} ${cred.year} ${cred.type}`.toLowerCase().includes(q);
    });
  }, [allCredentials, certFilter, certQuery, proofLinks.certificateLinks]);

  const INITIAL_CERT_LIMIT = 12;
  const displayedCredentials =
    showAllCerts || certQuery.trim() ? filteredCredentials : filteredCredentials.slice(0, INITIAL_CERT_LIMIT);

  const visibleSkillGroups =
    skillFilter === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === skillFilter);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.resumeSummaryText);
      setCopiedSummary(true);
      onNotify('Plain-text OJT resume summary copied to clipboard.');
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      onNotify('Unable to access clipboard. Please copy manually from Print / Save PDF.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="border-b border-[#232B36] bg-[#0C1118] py-12 sm:py-16 lg:py-24 print-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA] print-text-muted">
              01. Resume & Qualifications
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#E6EDF3] sm:text-3xl lg:text-4xl print-text-dark">
              Resume & Experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3AEB9] sm:text-base print-text-muted">
              Explore my capstone leadership, IT lab experience, skills, and 31 certificates—ready for a 600-hour OJT or internship.
            </p>
          </div>

          <div className="no-print grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:shrink-0">
            {hasResumeDriveUrl && (
              <a
                href={proofLinks.resumeDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap sm:w-auto sm:shrink-0"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Resume (Drive)</span>
              </a>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap sm:w-auto sm:shrink-0 ${
                hasResumeDriveUrl
                  ? 'border border-[#323D4D] bg-[#151B24] text-[#E6EDF3] hover:bg-[#1E2633]'
                  : 'bg-[#E6EDF3] text-[#090C10] hover:bg-white'
              }`}
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-[#232B36] bg-[#0F141B] px-3.5 py-2 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#323D4D] hover:bg-[#151B24] cursor-pointer whitespace-nowrap sm:w-auto sm:shrink-0"
            >
              {copiedSummary ? (
                <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#A3AEB9]" aria-hidden="true" />
              )}
              <span>{copiedSummary ? 'Copied' : 'Copy Text Summary'}</span>
            </button>
          </div>
        </div>

        {/* Print-only letterhead */}
        <div className="print-only mt-6 hidden border-b border-gray-300 pb-4">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.avatarImage}
              alt={PROFILE.avatarAlt}
              className="h-16 w-16 shrink-0 rounded-md border border-gray-300 bg-white object-cover object-top"
            />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{PROFILE.name}</h3>
              <p className="mt-1 text-sm text-gray-700">
                {PROFILE.title} · {PROFILE.location} · {PROFILE.email} · {PROFILE.secondaryEmail}
              </p>
            </div>
          </div>
        </div>

        {/* Precision IDE document workspace */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#232B36] bg-[#0F141B] sm:mt-10 print-surface">
          {/* Interactive tab toolbar */}
          <div className="no-print flex flex-col justify-between gap-3 border-b border-[#232B36] bg-[#0B0F15] px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-3.5 lg:px-6">
            <div
              role="tablist"
              aria-label="Resume sections"
              className="flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-[#232B36] bg-[#090C10] p-1 sm:inline-flex sm:w-fit"
            >
              {(
                [
                  { id: 'experience', label: 'Experience' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'credentials', label: 'Certificates (31)' },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onTabChange(tab.id)}
                    className={`flex-1 rounded-md px-2.5 py-2 text-center text-xs font-medium transition-colors cursor-pointer whitespace-nowrap sm:flex-none sm:px-3.5 sm:py-1.5 sm:shrink-0 ${
                      isActive
                        ? 'bg-[#151B24] text-[#E6EDF3] ring-1 ring-[#323D4D]'
                        : 'text-[#A3AEB9] hover:text-[#E6EDF3]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'skills' ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Web Development', 'IoT & LoRa', 'IT Troubleshooting'] as const).map(
                  (category) => {
                    const active = skillFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSkillFilter(category)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#3B82F6]/15 text-[#60A5FA] ring-1 ring-[#3B82F6]/40'
                            : 'text-[#A3AEB9] hover:text-[#E6EDF3]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  }
                )}
              </div>
            ) : (
              <p className="font-mono text-xs text-[#A3AEB9] tabular-nums">
                {activeTab === 'experience'
                  ? `${EXPERIENCE_LIST.length} entries · 600 hrs OJT`
                  : linkedCertCount > 0
                    ? `${linkedCertCount} of 31 linked`
                    : '31 certificates acquired'}
              </p>
            )}
          </div>

          {/* Tab Panel: Experience (always shown on print) */}
          <div
            role="tabpanel"
            className={`${activeTab === 'experience' ? 'block' : 'hidden print:block'} divide-y divide-[#232B36]`}
          >
            <div className="print-only hidden px-6 pt-5 pb-2">
              <h3 className="text-base font-bold text-gray-900">Student Experience & Capstone</h3>
            </div>
            {EXPERIENCE_LIST.map((role) => (
              <article key={role.id} className="p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                  <div className="min-w-0 lg:col-span-4">
                    <p className="font-mono text-xs font-medium text-[#60A5FA] tabular-nums print-text-muted">
                      {role.period}
                      <span className="mx-2 text-[#7B8794]" aria-hidden="true">·</span>
                      {role.duration}
                    </p>
                    <h3 className="mt-2 break-words font-display text-lg font-semibold text-[#E6EDF3] sm:text-xl print-text-dark">
                      {role.company}
                    </h3>
                    {role.location && (
                      <p className="mt-1 text-sm text-[#A3AEB9] print-text-muted">{role.location}</p>
                    )}
                    <p className="mt-2.5 text-xs leading-relaxed text-[#A3AEB9] sm:mt-3 print-text-muted">{role.focus}</p>
                  </div>

                  <div className="min-w-0 lg:col-span-8">
                    <h4 className="break-words text-base font-semibold text-[#E6EDF3] print-text-dark">
                      {role.role}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3AEB9] print-text-muted">
                      {role.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#C9D1D9] print-text-dark">
                      {role.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 sm:gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                          />
                          <span className="min-w-0 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 break-words font-mono text-xs leading-relaxed text-[#A3AEB9] print-text-muted">
                      {role.stack.join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Tab Panel: Skills & Stack (always shown on print) */}
          <div
            role="tabpanel"
            className={`${activeTab === 'skills' ? 'block' : 'hidden print:block'} divide-y divide-[#232B36]`}
          >
            <div className="print-only hidden px-6 pt-5 pb-2">
              <h3 className="text-base font-bold text-gray-900">Technical Skills</h3>
            </div>
            {(activeTab === 'skills' ? visibleSkillGroups : SKILL_GROUPS).map((group) => (
              <div key={group.id} className="p-4 sm:p-6 lg:p-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#E6EDF3] print-text-dark">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A3AEB9] print-text-muted">
                      {group.description}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-[#60A5FA] shrink-0 print-text-muted">
                    {group.category}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="border-t border-[#232B36] pt-3.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-[#E6EDF3] print-text-dark">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-[#A3AEB9] tabular-nums shrink-0 print-text-muted">
                          {skill.years}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#A3AEB9] print-text-muted">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tab Panel: Credentials & 31 Google Drive Certificates (always shown on print) */}
          <div
            role="tabpanel"
            className={`${activeTab === 'credentials' ? 'block' : 'hidden print:block'} p-4 sm:p-6 lg:p-8`}
          >
            <div className="print-only hidden pb-3">
              <h3 className="text-base font-bold text-gray-900">
                Education, Certifications & Training (31 Certificates)
              </h3>
            </div>

            {/* Drive folder banner */}
            <div className="no-print mb-6 flex flex-col justify-between gap-4 rounded-lg border border-[#232B36] bg-[#0B0F15] p-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-start gap-3">
                <FolderOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#E6EDF3]">
                    31 Certificates Folder (Google Drive)
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#A3AEB9]">
                    {hasCertsFolderUrl
                      ? allCredentials.length > 0
                        ? 'Open the complete Google Drive folder containing all 31 certificates, or browse individual links below.'
                        : 'Click Open Drive Folder to view and download all 31 certificates directly on Google Drive.'
                      : 'All 31 certificates are available on request via the contact form below, or once linked to Google Drive.'}
                  </p>
                </div>
              </div>

              {hasCertsFolderUrl && (
                <a
                  href={proofLinks.certificatesFolderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] whitespace-nowrap sm:min-h-[38px] sm:w-auto sm:shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Drive Folder</span>
                </a>
              )}
            </div>

            {/* Filter + search row (shown only when certificates exist) */}
            {allCredentials.length > 0 && (
              <div className="no-print mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="inline-flex w-fit items-center gap-1 rounded-md border border-[#232B36] bg-[#090C10] p-1">
                  {(['All', 'Linked'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setCertFilter(option)}
                      className={`rounded px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        certFilter === option
                          ? 'bg-[#151B24] text-[#E6EDF3] ring-1 ring-[#323D4D]'
                          : 'text-[#A3AEB9] hover:text-[#E6EDF3]'
                      }`}
                    >
                      {option === 'All'
                        ? `All (${allCredentials.length})`
                        : `Linked (${linkedCertCount})`}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7B8794]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={certQuery}
                    onChange={(e) => setCertQuery(e.target.value)}
                    placeholder="Search certificates..."
                    aria-label="Search certificates"
                    className="min-h-[38px] w-full rounded-md border border-[#232B36] bg-[#090C10] pl-8 pr-3 text-xs text-[#E6EDF3] placeholder:text-[#7B8794] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Compact 2-column grid for scalable certificate list */}
            {allCredentials.length === 0 ? (
              hasCertsFolderUrl ? (
                <div className="no-print flex justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenProofModal('certificates')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7B8794] transition-colors hover:text-[#E6EDF3] cursor-pointer"
                  >
                    <Link2 className="h-3 w-3" aria-hidden="true" />
                    <span>Owner: add individual certificate links</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-[#323D4D] bg-[#0B0F15] px-5 py-8 text-center">
                  <p className="text-sm font-medium text-[#E6EDF3]">
                    Individual certificate links will appear here soon
                  </p>
                  <p className="mt-1 text-xs text-[#A3AEB9]">
                    To request copies of my 31 certificates right away, send a quick message below.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenProofModal('certificates')}
                    className="no-print mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#7B8794] transition-colors hover:text-[#E6EDF3] cursor-pointer"
                  >
                    <Link2 className="h-3 w-3" aria-hidden="true" />
                    <span>Owner: add certificate links</span>
                  </button>
                </div>
              )
            ) : filteredCredentials.length === 0 ? (
              <div className="rounded-lg border border-[#232B36] bg-[#0B0F15] px-5 py-8 text-center">
                <p className="text-sm text-[#E6EDF3]">No certificates match this filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setCertFilter('All');
                    setCertQuery('');
                  }}
                  className="mt-3 text-xs font-medium text-[#60A5FA] hover:underline cursor-pointer"
                >
                  Reset certificate filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
                {(activeTab === 'credentials' ? displayedCredentials : allCredentials).map((cred) => {
                  const linkedUrl = proofLinks.certificateLinks[cred.id] ?? cred.driveUrl ?? '';
                  const hasValidLink = isSafeHttpUrl(linkedUrl);
                  return (
                    <div
                      key={cred.id}
                      className="border-t border-[#232B36] py-4"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-base font-semibold leading-snug text-[#E6EDF3] print-text-dark">
                          {cred.title}
                        </h3>
                        <span className="font-mono text-xs text-[#60A5FA] tabular-nums shrink-0 print-text-muted">
                          {cred.year}
                        </span>
                      </div>

                      <p className="mt-0.5 text-xs text-[#A3AEB9] print-text-muted">
                        <span>{cred.type}</span>
                        <span className="mx-1.5 text-[#7B8794]" aria-hidden="true">·</span>
                        <span>{cred.issuer}</span>
                      </p>

                      {cred.note && (
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A3AEB9] print-text-muted">
                          {cred.note}
                        </p>
                      )}

                      {hasValidLink && (
                        <div className="no-print mt-2">
                          <a
                            href={linkedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View Certificate (Drive)</span>
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Show All / Collapse toggle when > 12 certificates */}
            {filteredCredentials.length > INITIAL_CERT_LIMIT && !certQuery.trim() && (
              <div className="no-print mt-5 flex justify-center border-t border-[#232B36] pt-4">
                <button
                  type="button"
                  onClick={() => setShowAllCerts((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center rounded-md border border-[#323D4D] bg-[#151B24] px-4 py-1.5 text-xs font-medium text-[#E6EDF3] hover:bg-[#1E2633] cursor-pointer"
                >
                  {showAllCerts
                    ? 'Show fewer certificates'
                    : `Show all ${filteredCredentials.length} certificates`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
