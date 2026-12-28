import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Mail,
  Trash2,
} from 'lucide-react';
import { PROFILE, type InquiryRecord } from '../data/portfolioData';

const STORAGE_KEY = 'jordan_reyes_inquiries_v1';

type InquiryType = InquiryRecord['inquiryType'];

const INQUIRY_TYPES: InquiryType[] = [
  'OJT / Internship Placement',
  'Junior IT / Web Role',
  'Website Project Help',
  'Hardware / Tech Support',
];

const TIMELINES = [
  'Start ASAP (OJT Term)',
  'Next Semester / Quarter',
  'Flexible Schedule',
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface InquirySectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  prefillTopic: string | null;
  onClearPrefill: () => void;
  onNotify: (message: string) => void;
}

function loadSavedInquiries(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function InquirySection({
  nameInputRef,
  prefillTopic,
  onClearPrefill,
  onNotify,
}: InquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('OJT / Internship Placement');
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<InquiryRecord | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<InquiryRecord[]>(() => loadSavedInquiries());
  const [historyOpen, setHistoryOpen] = useState(false);

  useEffect(() => {
    if (prefillTopic) {
      setMessage((prev) => {
        const starter = `Hi Leonel, I would like to discuss "${prefillTopic}" and learn more about your approach.`;
        return prev.trim().length === 0 ? starter : prev;
      });
      onClearPrefill();
    }
  }, [prefillTopic, onClearPrefill]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedInquiries));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [savedInquiries]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a brief note (at least 15 characters) so I can respond thoughtfully.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const record: InquiryRecord = {
      id: `${Date.now()}-${randomNum}`,
      referenceCode: `INQ-${randomNum}`,
      name: name.trim(),
      email: email.trim(),
      organization: organization.trim() || 'Independent / Not specified',
      inquiryType,
      timeline,
      message: message.trim(),
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    setSavedInquiries((prev) => [record, ...prev].slice(0, 12));
    setLastSubmitted(record);
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setErrors({});
    onNotify('Message ready to send. Open it in your email app or copy it below.');
  };

  const handleCopyEmail = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedEmail(address);
      onNotify(`Copied ${address} to clipboard.`);
      window.setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      onNotify('Unable to copy email. Please select the address directly.');
    }
  };

  const buildMailtoHref = (record: InquiryRecord) => {
    const subject = encodeURIComponent(`[${record.inquiryType}] Inquiry from ${record.name} (${record.referenceCode})`);
    const cc = encodeURIComponent(PROFILE.secondaryEmail);
    const body = encodeURIComponent(
      `Name: ${record.name}\nEmail: ${record.email}\nOrganization: ${record.organization}\nInquiry Type: ${record.inquiryType}\nTimeline: ${record.timeline}\n\n${record.message}`
    );
    return `mailto:${PROFILE.email}?cc=${cc}&subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async (record: InquiryRecord) => {
    const text = `To: ${PROFILE.email}\nCC: ${PROFILE.secondaryEmail}\nSubject: [${record.inquiryType}] Inquiry from ${record.name} (${record.referenceCode})\nOrganization: ${record.organization}\nTimeline: ${record.timeline}\n\n${record.message}`;
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Message copied to clipboard.');
    } catch {
      onNotify('Unable to access clipboard.');
    }
  };

  const handleDeleteRecord = (id: string) => {
    setSavedInquiries((prev) => prev.filter((item) => item.id !== id));
    if (lastSubmitted?.id === id) {
      setLastSubmitted(null);
    }
  };

  const handleClearAll = () => {
    setSavedInquiries([]);
    setLastSubmitted(null);
    setHistoryOpen(false);
    onNotify('Cleared saved local inquiries.');
  };

  return (
    <section id="contact" className="no-print bg-[#0C1118] py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: direct recruiter contact details */}
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm font-medium text-[#60A5FA]">
              03. Contact
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#E6EDF3] sm:text-3xl lg:text-4xl">
              Send a Message
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3AEB9] sm:text-base">
              Available for a 600-hour IT internship or OJT, entry-level roles, website projects, and tech support.
            </p>

            <div className="mt-7 space-y-5 border-t border-[#232B36] pt-6 sm:mt-8">
              <div>
                <p className="text-xs font-medium text-[#A3AEB9]">Direct Email</p>
                <div className="mt-2 space-y-2.5">
                  {[PROFILE.email, PROFILE.secondaryEmail].map((address) => {
                    const isCopied = copiedEmail === address;
                    return (
                      <div key={address} className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="min-w-0 break-all font-mono text-xs text-[#E6EDF3] sm:text-sm">
                          {address}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyEmail(address)}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#232B36] bg-[#0F141B] px-3 py-1 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#323D4D] hover:bg-[#151B24] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-[#A3AEB9]" aria-hidden="true" />
                          )}
                          <span>{isCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#A3AEB9]">Location & Availability</p>
                <p className="mt-1 text-sm text-[#E6EDF3]">{PROFILE.location}</p>
                <p className="mt-1 text-xs text-[#A3AEB9]">{PROFILE.availability}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#A3AEB9]">Typical Response</p>
                <p className="mt-1 text-sm text-[#E6EDF3]">{PROFILE.responseWindow}</p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-medium">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A3AEB9] transition-colors hover:text-[#E6EDF3]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: validated inquiry form + saved confirmation */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-xl border border-[#232B36] bg-[#0F141B] p-4 sm:p-8">
              {lastSubmitted ? (
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#60A5FA] tabular-nums">
                      Ready to send · Ref {lastSubmitted.referenceCode}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#E6EDF3]">
                      Message ready to send
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3AEB9]">
                      Open it in your email app (addressed to both of my email addresses) or copy the message text below.
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#232B36] bg-[#090C10] p-4 text-sm">
                    <p className="text-xs text-[#A3AEB9]">
                      <span className="font-medium text-[#E6EDF3]">{lastSubmitted.name}</span>
                      <span className="mx-1.5 text-[#7B8794]" aria-hidden="true">·</span>
                      <span>{lastSubmitted.email}</span>
                    </p>
                    <p className="mt-1 text-xs text-[#A3AEB9]">
                      {lastSubmitted.inquiryType} · {lastSubmitted.timeline}
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#C9D1D9]">
                      {lastSubmitted.message}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <a
                      href={buildMailtoHref(lastSubmitted)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap sm:min-h-[42px] sm:w-auto sm:shrink-0"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyDraft(lastSubmitted)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#232B36] bg-[#151B24] px-4 py-2 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#323D4D] cursor-pointer whitespace-nowrap sm:min-h-[42px] sm:w-auto sm:shrink-0"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#A3AEB9]" aria-hidden="true" />
                      <span>Copy Message</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLastSubmitted(null)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center px-3 py-2 text-xs font-medium text-[#A3AEB9] transition-colors hover:text-[#E6EDF3] cursor-pointer whitespace-nowrap sm:w-auto sm:shrink-0"
                    >
                      Write another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-name" className="block text-xs font-medium text-[#E6EDF3]">
                        Full name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="inq-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Taylor Morgan"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'inq-name-error' : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3.5 text-base text-[#E6EDF3] placeholder:text-[#7B8794] transition-colors focus:border-[#3B82F6] focus:outline-none sm:text-sm"
                      />
                      {errors.name && (
                        <p id="inq-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-email" className="block text-xs font-medium text-[#E6EDF3]">
                        Your email
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="taylor@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inq-email-error' : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3.5 text-base text-[#E6EDF3] placeholder:text-[#7B8794] transition-colors focus:border-[#3B82F6] focus:outline-none sm:text-sm"
                      />
                      {errors.email && (
                        <p id="inq-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-org" className="block text-xs font-medium text-[#E6EDF3]">
                        Company, department, or school <span className="font-normal text-[#7B8794]">(optional)</span>
                      </label>
                      <input
                        id="inq-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Acme Operations"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3.5 text-base text-[#E6EDF3] placeholder:text-[#7B8794] transition-colors focus:border-[#3B82F6] focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="inq-timeline" className="block text-xs font-medium text-[#E6EDF3]">
                        Timeline
                      </label>
                      <select
                        id="inq-timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-base text-[#E6EDF3] transition-colors focus:border-[#3B82F6] focus:outline-none sm:text-sm"
                      >
                        {TIMELINES.map((option) => (
                          <option key={option} value={option} className="bg-[#0F141B]">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <fieldset>
                    <legend className="text-xs font-medium text-[#E6EDF3]">Inquiry type</legend>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {INQUIRY_TYPES.map((type) => {
                        const selected = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            className={`min-h-[42px] rounded-md border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-[#E6EDF3]'
                                : 'border-[#232B36] bg-[#090C10] text-[#A3AEB9] hover:border-[#323D4D] hover:text-[#E6EDF3]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label htmlFor="inq-message" className="block text-xs font-medium text-[#E6EDF3]">
                      Message
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share your 600-hour OJT/internship schedule, department focus (web, IoT, or IT support), or project details..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'inq-message-error' : undefined}
                      className="mt-1.5 w-full rounded-md border border-[#232B36] bg-[#090C10] px-3.5 py-3 text-base leading-relaxed text-[#E6EDF3] placeholder:text-[#7B8794] transition-colors focus:border-[#3B82F6] focus:outline-none sm:text-sm"
                    />
                    {errors.message && (
                      <p id="inq-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <p className="text-xs leading-relaxed text-[#A3AEB9]">
                      Checks your message and lets you send it via your email app to both addresses.
                    </p>
                    <button
                      type="submit"
                      className="min-h-[44px] w-full rounded-md bg-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer whitespace-nowrap sm:w-auto sm:shrink-0"
                    >
                      Prepare Email
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Collapsible browser-saved inquiry log */}
            {savedInquiries.length > 0 && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[#232B36] bg-[#0F141B]">
                <button
                  type="button"
                  onClick={() => setHistoryOpen((prev) => !prev)}
                  aria-expanded={historyOpen}
                  className="flex min-h-[46px] w-full items-center justify-between gap-4 px-5 py-3 text-left text-xs font-medium text-[#E6EDF3] transition-colors hover:bg-[#151B24] cursor-pointer"
                >
                  <span>
                    Saved messages on this device ({savedInquiries.length})
                  </span>
                  {historyOpen ? (
                    <ChevronUp className="h-4 w-4 text-[#A3AEB9]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#A3AEB9]" aria-hidden="true" />
                  )}
                </button>

                {historyOpen && (
                  <div className="border-t border-[#232B36] divide-y divide-[#232B36]">
                    {savedInquiries.map((item) => (
                      <div key={item.id} className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <p className="text-xs text-[#A3AEB9]">
                            <span className="font-mono text-[#60A5FA]">{item.referenceCode}</span>
                            <span className="mx-1.5 text-[#7B8794]" aria-hidden="true">·</span>
                            <span>{item.inquiryType}</span>
                            <span className="mx-1.5 text-[#7B8794]" aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{item.createdAt}</span>
                          </p>
                          <p className="mt-1 text-sm font-medium text-[#E6EDF3]">
                            {item.name} ({item.organization})
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs text-[#A3AEB9]">{item.message}</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={buildMailtoHref(item)}
                            aria-label={`Email inquiry ${item.referenceCode}`}
                            className="inline-flex h-8 items-center gap-1 rounded border border-[#232B36] px-2.5 text-xs text-[#E6EDF3] hover:border-[#323D4D]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Email</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteRecord(item.id)}
                            aria-label={`Delete inquiry ${item.referenceCode}`}
                            className="flex h-8 w-8 items-center justify-center rounded border border-[#232B36] text-[#A3AEB9] hover:border-[#323D4D] hover:text-[#FCA5A5] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-end bg-[#0B0F15] px-5 py-2.5">
                      <button
                        type="button"
                        onClick={handleClearAll}
                        className="text-xs font-medium text-[#A3AEB9] transition-colors hover:text-[#FCA5A5] cursor-pointer"
                      >
                        Clear saved messages
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
