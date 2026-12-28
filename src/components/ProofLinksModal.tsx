import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  ExternalLink,
  FolderOpen,
  ListPlus,
  Plus,
  Search,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import {
  CREDENTIALS,
  isSafeHttpUrl,
  type CredentialItem,
  type ProofLinkItem,
  type ProofLinksState,
} from '../data/portfolioData';
import {
  formatVideoSize,
  parseVideoSource,
  type StoredVideoMeta,
} from '../utils/videoStorage';

export type ProofModalTab = 'resume' | 'certificates' | 'capstone' | 'video';

interface ProofLinksModalProps {
  isOpen: boolean;
  initialTab: ProofModalTab;
  proofLinks: ProofLinksState;
  uploadedVideoMeta: StoredVideoMeta | null;
  uploadedVideoUrl: string | null;
  onUploadVideo: (file: File) => Promise<void>;
  onRemoveUploadedVideo: () => Promise<void>;
  onClose: () => void;
  onSave: (next: ProofLinksState) => void;
  onNotify: (message: string) => void;
}

const PROOF_KINDS: ProofLinkItem['kind'][] = [
  'Prototype Photo',
  'Dashboard Screenshot',
  'Manuscript / PDF',
  'Demo Folder',
];

const TARGET_CERTIFICATE_COUNT = 31;

const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MB

export default function ProofLinksModal({
  isOpen,
  initialTab,
  proofLinks,
  uploadedVideoMeta,
  uploadedVideoUrl,
  onUploadVideo,
  onRemoveUploadedVideo,
  onClose,
  onSave,
  onNotify,
}: ProofLinksModalProps) {
  const [activeTab, setActiveTab] = useState<ProofModalTab>(initialTab);
  const [resumeUrl, setResumeUrl] = useState(proofLinks.resumeDriveUrl);
  const [resumeLabel, setResumeLabel] = useState(proofLinks.resumeFileName);
  const [folderUrl, setFolderUrl] = useState(proofLinks.certificatesFolderUrl);
  const [certLinks, setCertLinks] = useState<Record<string, string>>(proofLinks.certificateLinks);
  const [customCerts, setCustomCerts] = useState<CredentialItem[]>(proofLinks.customCertificates);
  const [capstoneProofs, setCapstoneProofs] = useState<ProofLinkItem[]>(proofLinks.capstoneProofs);

  // Demo video state
  const [videoUrl, setVideoUrl] = useState(proofLinks.demoVideoUrl || '');
  const [videoTitle, setVideoTitle] = useState(
    proofLinks.demoVideoTitle || 'AksyRes System Walkthrough'
  );
  const [videoNote, setVideoNote] = useState(proofLinks.demoVideoNote || '');
  const [videoError, setVideoError] = useState('');
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  // Certificates modal search & bulk import
  const [certSearch, setCertSearch] = useState('');
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [bulkNotice, setBulkNotice] = useState('');

  // Add new certificate inputs
  const [newCertTitle, setNewCertTitle] = useState('');
  const [newCertIssuer, setNewCertIssuer] = useState('');
  const [newCertYear, setNewCertYear] = useState('2026');
  const [newCertUrl, setNewCertUrl] = useState('');
  const [newCertError, setNewCertError] = useState('');

  // Add new capstone proof inputs
  const [newProofLabel, setNewProofLabel] = useState('');
  const [newProofKind, setNewProofKind] = useState<ProofLinkItem['kind']>('Prototype Photo');
  const [newProofUrl, setNewProofUrl] = useState('');
  const [newProofNote, setNewProofNote] = useState('');
  const [newProofError, setNewProofError] = useState('');

  const [resumeError, setResumeError] = useState('');
  const [folderError, setFolderError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setResumeUrl(proofLinks.resumeDriveUrl);
    setResumeLabel(proofLinks.resumeFileName || 'Resume_CV.pdf (Google Drive)');
    setFolderUrl(proofLinks.certificatesFolderUrl || '');
    setCertLinks({ ...proofLinks.certificateLinks });
    setCustomCerts([...proofLinks.customCertificates]);
    setCapstoneProofs([...proofLinks.capstoneProofs]);
    setVideoUrl(proofLinks.demoVideoUrl || '');
    setVideoTitle(proofLinks.demoVideoTitle || 'AksyRes System Walkthrough');
    setVideoNote(proofLinks.demoVideoNote || '');
    setVideoError('');
    setCertSearch('');
    setShowBulkImport(false);
    setBulkText('');
    setBulkNotice('');
    setResumeError('');
    setFolderError('');
    setNewCertError('');
    setNewProofError('');
  }, [isOpen, initialTab, proofLinks]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const allCertificates = useMemo(
    () => [...CREDENTIALS, ...customCerts],
    [customCerts]
  );

  const visibleCertificates = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    if (!q) return allCertificates;
    return allCertificates.filter((item) =>
      `${item.title} ${item.issuer} ${item.year}`.toLowerCase().includes(q)
    );
  }, [allCertificates, certSearch]);

  const linkedCertCount = useMemo(
    () =>
      allCertificates.filter((cred) =>
        isSafeHttpUrl(certLinks[cred.id] ?? cred.driveUrl ?? '')
      ).length,
    [allCertificates, certLinks]
  );

  if (!isOpen) return null;

  const handleAddCertificate = () => {
    setNewCertError('');
    if (!newCertTitle.trim()) {
      setNewCertError('Please enter a certificate title.');
      return;
    }
    if (newCertUrl.trim() && !isSafeHttpUrl(newCertUrl)) {
      setNewCertError('Please paste a valid https:// Google Drive or verification link.');
      return;
    }
    const id = `custom-cert-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const entry: CredentialItem = {
      id,
      type: 'Certification',
      title: newCertTitle.trim(),
      issuer: newCertIssuer.trim() || 'Training / Certificate Provider',
      year: newCertYear.trim() || '2026',
      note: 'Certificate linked via Google Drive.',
      driveUrl: newCertUrl.trim(),
    };
    setCustomCerts((prev) => [...prev, entry]);
    if (newCertUrl.trim()) {
      setCertLinks((prev) => ({ ...prev, [id]: newCertUrl.trim() }));
    }
    setNewCertTitle('');
    setNewCertIssuer('');
    setNewCertYear('2026');
    setNewCertUrl('');
  };

  const handleBulkImport = () => {
    setBulkNotice('');
    setNewCertError('');
    const lines = bulkText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      setNewCertError('Paste at least one line (e.g. Title | Issuer | Year | https://drive.google.com/...).');
      return;
    }

    const baseIndex = customCerts.length + CREDENTIALS.filter((c) => c.type === 'Certification').length;
    const addedCerts: CredentialItem[] = [];
    const addedLinks: Record<string, string> = {};
    let skipped = 0;

    lines.forEach((line, idx) => {
      const id = `bulk-cert-${Date.now()}-${idx}`;
      const parts = line.split('|').map((p) => p.trim());

      if (parts.length === 1) {
        if (isSafeHttpUrl(parts[0])) {
          const num = String(baseIndex + addedCerts.length + 1).padStart(2, '0');
          addedCerts.push({
            id,
            type: 'Certification',
            title: `Certificate ${num}`,
            issuer: 'Google Drive Upload',
            year: '2026',
            note: 'Bulk imported from Google Drive link.',
            driveUrl: parts[0],
          });
          addedLinks[id] = parts[0];
        } else {
          // Title-only line so user can paste Drive URL afterwards
          addedCerts.push({
            id,
            type: 'Certification',
            title: parts[0],
            issuer: 'Training Provider',
            year: '2026',
            note: 'Add Google Drive proof link below.',
          });
        }
        return;
      }

      if (parts.length === 2) {
        const [title, url] = parts;
        if (!title || (url && !isSafeHttpUrl(url))) {
          skipped += 1;
          return;
        }
        addedCerts.push({
          id,
          type: 'Certification',
          title,
          issuer: 'Google Drive Upload',
          year: '2026',
          note: 'Certificate linked via Google Drive.',
          driveUrl: url || undefined,
        });
        if (url) addedLinks[id] = url;
        return;
      }

      if (parts.length === 3) {
        const [title, issuer, third] = parts;
        const isUrl = isSafeHttpUrl(third);
        addedCerts.push({
          id,
          type: 'Certification',
          title: title || `Certificate ${baseIndex + addedCerts.length + 1}`,
          issuer: issuer || 'Training Provider',
          year: isUrl ? '2026' : third || '2026',
          note: isUrl ? 'Certificate linked via Google Drive.' : 'Add Google Drive proof link below.',
          driveUrl: isUrl ? third : undefined,
        });
        if (isUrl) addedLinks[id] = third;
        return;
      }

      const [title, issuer, year, url] = parts;
      if (url && !isSafeHttpUrl(url)) {
        skipped += 1;
        return;
      }
      addedCerts.push({
        id,
        type: 'Certification',
        title: title || `Certificate ${baseIndex + addedCerts.length + 1}`,
        issuer: issuer || 'Training Provider',
        year: year || '2026',
        note: url ? 'Certificate linked via Google Drive.' : 'Add Google Drive proof link below.',
        driveUrl: url || undefined,
      });
      if (url) addedLinks[id] = url;
    });

    if (addedCerts.length > 0) {
      setCustomCerts((prev) => [...prev, ...addedCerts]);
      setCertLinks((prev) => ({ ...prev, ...addedLinks }));
      setBulkText('');
      setBulkNotice(
        `Added ${addedCerts.length} certificate${addedCerts.length === 1 ? '' : 's'}${
          skipped > 0 ? ` (${skipped} skipped due to invalid URL)` : ''
        }. Click Save Links to keep them.`
      );
    } else {
      setNewCertError('No valid certificate rows found. Ensure URLs start with https://');
    }
  };

  const handleGenerateRemainingSlots = () => {
    const existingCertCount = allCertificates.filter((c) => c.type === 'Certification').length;
    const needed = TARGET_CERTIFICATE_COUNT - existingCertCount;
    if (needed <= 0) {
      setBulkNotice(`You already have ${existingCertCount} certificate entries ready.`);
      return;
    }
    const generated: CredentialItem[] = [];
    for (let i = 1; i <= needed; i += 1) {
      const slotNumber = String(existingCertCount + i).padStart(2, '0');
      generated.push({
        id: `slot-cert-${Date.now()}-${i}`,
        type: 'Certification',
        title: `Certificate ${slotNumber}`,
        issuer: 'Training / Workshop',
        year: '2026',
        note: 'Paste your Google Drive link or rename this entry.',
      });
    }
    setCustomCerts((prev) => [...prev, ...generated]);
    setBulkNotice(`Created ${needed} blank certificate slots (total ${TARGET_CERTIFICATE_COUNT}).`);
  };

  const handleUpdateCustomCertMeta = (
    id: string,
    field: 'title' | 'issuer' | 'year',
    value: string
  ) => {
    setCustomCerts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveCustomCert = (id: string) => {
    setCustomCerts((prev) => prev.filter((item) => item.id !== id));
    setCertLinks((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleAddCapstoneProof = () => {
    setNewProofError('');
    if (!newProofLabel.trim()) {
      setNewProofError('Please add a short label (e.g. "ESP32 Hardware Prototype").');
      return;
    }
    if (!isSafeHttpUrl(newProofUrl)) {
      setNewProofError('Please paste a valid https:// Google Drive link or image URL.');
      return;
    }
    const entry: ProofLinkItem = {
      id: `proof-${Date.now()}`,
      label: newProofLabel.trim(),
      url: newProofUrl.trim(),
      kind: newProofKind,
      note: newProofNote.trim() || undefined,
    };
    setCapstoneProofs((prev) => [...prev, entry]);
    setNewProofLabel('');
    setNewProofUrl('');
    setNewProofNote('');
  };

  const handleVideoFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setVideoError('');
    if (!file.type.startsWith('video/') && !/\.(mp4|webm|mov|m4v|ogg)$/i.test(file.name)) {
      setVideoError('Please choose a video file (MP4, WebM, or MOV).');
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      setVideoError(
        `This file is ${formatVideoSize(file.size)}. Please upload a video under 100 MB, or paste a Google Drive / YouTube link above.`
      );
      return;
    }

    setUploadingVideo(true);
    try {
      await onUploadVideo(file);
    } catch {
      setVideoError('Could not save this video in your browser. Try a smaller file or paste a video link above.');
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleSaveAll = () => {
    if (resumeUrl.trim() && !isSafeHttpUrl(resumeUrl)) {
      setActiveTab('resume');
      setResumeError('Please enter a valid https:// Google Drive URL (or leave blank).');
      return;
    }
    if (folderUrl.trim() && !isSafeHttpUrl(folderUrl)) {
      setActiveTab('certificates');
      setFolderError('Please enter a valid https:// Google Drive folder URL (or leave blank).');
      return;
    }
    if (videoUrl.trim() && !isSafeHttpUrl(videoUrl)) {
      setActiveTab('video');
      setVideoError('Please enter a valid https:// video URL (Google Drive, YouTube, Loom, Vimeo, or MP4), or leave blank.');
      return;
    }
    for (const [key, val] of Object.entries(certLinks)) {
      if (val.trim() && !isSafeHttpUrl(val)) {
        setActiveTab('certificates');
        const label =
          allCertificates.find((c) => c.id === key)?.title ?? 'a certificate';
        setNewCertError(`Invalid link URL for "${label}". Please start with https://`);
        return;
      }
    }

    onSave({
      resumeDriveUrl: resumeUrl.trim(),
      resumeFileName: resumeLabel.trim() || 'Resume_CV.pdf (Google Drive)',
      certificatesFolderUrl: folderUrl.trim(),
      certificateLinks: certLinks,
      customCertificates: customCerts,
      capstoneProofs,
      demoVideoUrl: videoUrl.trim(),
      demoVideoTitle: videoTitle.trim() || 'AksyRes System Walkthrough',
      demoVideoNote: videoNote.trim(),
    });
    onNotify('Links and video settings saved in this browser.');
    onClose();
  };

  const parsedVideoPreview = parseVideoSource(videoUrl);

  const existingCertCount = allCertificates.filter((c) => c.type === 'Certification').length;
  const missingSlots = Math.max(0, TARGET_CERTIFICATE_COUNT - existingCertCount);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="proof-modal-title"
      className="no-print fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#05070A]/85 p-2.5 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-2 w-full max-w-3xl overflow-hidden rounded-xl border border-[#323D4D] bg-[#0F141B] shadow-2xl shadow-black/60 sm:my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#232B36] bg-[#0B0F15] px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#60A5FA]">Google Drive Proof Manager</p>
            <h3
              id="proof-modal-title"
              className="mt-1 break-words font-display text-lg font-semibold leading-snug text-[#E6EDF3] sm:text-xl"
            >
              Link Resume, 31 Certificates & Capstone Proof
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close proof links manager"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#232B36] bg-[#0F141B] text-[#E6EDF3] hover:border-[#323D4D] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#232B36] bg-[#0B0F15]/60 px-4 py-3 sm:gap-3 sm:px-6">
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-[#232B36] bg-[#090C10] p-1">
            {(
              [
                { id: 'resume', label: 'Resume (Drive)' },
                { id: 'certificates', label: `Certificates (${existingCertCount}/31)` },
                { id: 'video', label: 'Demo Video' },
                { id: 'capstone', label: 'Capstone Proof' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#151B24] text-[#E6EDF3] ring-1 ring-[#323D4D]'
                    : 'text-[#A3AEB9] hover:text-[#E6EDF3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'certificates' && (
            <p className="font-mono text-xs text-[#919BA6] tabular-nums">
              {linkedCertCount} individual {linkedCertCount === 1 ? 'link' : 'links'} saved
            </p>
          )}
        </div>

        {/* Body */}
        <div className="max-h-[66vh] overflow-y-auto px-4 py-4 sm:max-h-[62vh] sm:px-6 sm:py-5">
          {activeTab === 'resume' && (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#919BA6]">
                Paste the shareable Google Drive link to your uploaded Resume/CV PDF (set Drive sharing to &ldquo;Anyone with the link can view&rdquo;).
              </p>

              <div>
                <label htmlFor="drive-resume-label" className="block text-xs font-medium text-[#E6EDF3]">
                  Button / File label
                </label>
                <input
                  id="drive-resume-label"
                  type="text"
                  value={resumeLabel}
                  onChange={(e) => setResumeLabel(e.target.value)}
                  placeholder="Leonel_Abrea_OJT_Resume.pdf"
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3.5 text-sm text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="drive-resume-url" className="block text-xs font-medium text-[#E6EDF3]">
                  Google Drive Resume URL
                </label>
                <input
                  id="drive-resume-url"
                  type="url"
                  value={resumeUrl}
                  onChange={(e) => {
                    setResumeUrl(e.target.value);
                    setResumeError('');
                  }}
                  placeholder="https://drive.google.com/file/d/..."
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3.5 text-sm text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                />
                {resumeError && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{resumeError}</span>
                  </p>
                )}
              </div>

              {isSafeHttpUrl(resumeUrl) && (
                <a
                  href={resumeUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Test link in new tab</span>
                </a>
              )}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="space-y-6">
              {/* All 31 certificates Google Drive folder shortcut */}
              <div className="rounded-lg border border-[#323D4D] bg-[#0B0F15] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="drive-certs-folder-url"
                    className="text-xs font-semibold text-[#E6EDF3]"
                  >
                    Google Drive Folder (All 31 Certificates)
                  </label>
                  {isSafeHttpUrl(folderUrl) && (
                    <a
                      href={folderUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>Test folder</span>
                    </a>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#919BA6]">
                  Fastest option: link the entire Drive folder containing all 31 certificates, then optionally add individual entries below.
                </p>
                <input
                  id="drive-certs-folder-url"
                  type="url"
                  value={folderUrl}
                  onChange={(e) => {
                    setFolderUrl(e.target.value);
                    setFolderError('');
                  }}
                  placeholder="https://drive.google.com/drive/folders/..."
                  className="mt-2.5 min-h-[40px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                />
                {folderError && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{folderError}</span>
                  </p>
                )}
              </div>

              {/* Bulk import / quick slot generator toolbar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowBulkImport((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#323D4D] bg-[#151B24] px-3.5 py-1.5 text-xs font-medium text-[#E6EDF3] hover:bg-[#1E2633] cursor-pointer"
                >
                  <ListPlus className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  <span>{showBulkImport ? 'Hide Bulk Paste' : 'Bulk Paste Certificates'}</span>
                </button>

                {missingSlots > 0 && (
                  <button
                    type="button"
                    onClick={handleGenerateRemainingSlots}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#232B36] bg-[#0B0F15] px-3.5 py-1.5 text-xs font-medium text-[#E6EDF3] hover:border-[#323D4D] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#919BA6]" aria-hidden="true" />
                    <span>Create {missingSlots} blank slots (to 31)</span>
                  </button>
                )}
              </div>

              {showBulkImport && (
                <div className="rounded-lg border border-[#232B36] bg-[#0B0F15] p-4">
                  <p className="text-xs font-medium text-[#E6EDF3]">
                    Paste one certificate per line:
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#919BA6]">
                    Title | Issuer | Year | https://drive.google.com/... (or just Drive URLs)
                  </p>
                  <textarea
                    rows={5}
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                    placeholder={`Intro to Cybersecurity | Cisco | 2025 | https://drive.google.com/file/d/...\nWeb Dev Seminar | DICT | 2024 | https://drive.google.com/file/d/...\nhttps://drive.google.com/file/d/...`}
                    className="mt-2.5 w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 py-2.5 font-mono text-xs leading-relaxed text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleBulkImport}
                      className="min-h-[36px] rounded-md bg-[#3B82F6] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2563EB] cursor-pointer"
                    >
                      Import Lines
                    </button>
                    {bulkText && (
                      <button
                        type="button"
                        onClick={() => setBulkText('')}
                        className="text-xs text-[#919BA6] hover:text-[#E6EDF3] cursor-pointer"
                      >
                        Clear box
                      </button>
                    )}
                  </div>
                </div>
              )}

              {bulkNotice && (
                <p className="rounded-md border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-2 text-xs text-[#93C5FD]">
                  {bulkNotice}
                </p>
              )}

              {newCertError && (
                <p className="flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{newCertError}</span>
                </p>
              )}

              {/* Search existing certificate list inside modal */}
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6D7784]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={certSearch}
                  onChange={(e) => setCertSearch(e.target.value)}
                  placeholder="Filter certificates by name, issuer, or year..."
                  className="min-h-[38px] w-full rounded-md border border-[#232B36] bg-[#090C10] pl-8 pr-3 text-xs text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              {/* Certificate entries */}
              <div className="space-y-3">
                {visibleCertificates.map((cred) => {
                  const isCustom = customCerts.some((c) => c.id === cred.id);
                  return (
                    <div
                      key={cred.id}
                      className="rounded-lg border border-[#232B36] bg-[#0B0F15] p-3.5"
                    >
                      {isCustom ? (
                        <div className="flex items-start justify-between gap-2">
                          <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-6">
                            <input
                              type="text"
                              value={cred.title}
                              onChange={(e) =>
                                handleUpdateCustomCertMeta(cred.id, 'title', e.target.value)
                              }
                              aria-label="Certificate title"
                              className="min-h-[34px] rounded border border-[#232B36] bg-[#090C10] px-2.5 text-xs font-medium text-[#E6EDF3] sm:col-span-3 focus:border-[#3B82F6] focus:outline-none"
                            />
                            <input
                              type="text"
                              value={cred.issuer}
                              onChange={(e) =>
                                handleUpdateCustomCertMeta(cred.id, 'issuer', e.target.value)
                              }
                              aria-label="Certificate issuer"
                              className="min-h-[34px] rounded border border-[#232B36] bg-[#090C10] px-2.5 text-xs text-[#919BA6] sm:col-span-2 focus:border-[#3B82F6] focus:outline-none"
                            />
                            <input
                              type="text"
                              value={cred.year}
                              onChange={(e) =>
                                handleUpdateCustomCertMeta(cred.id, 'year', e.target.value)
                              }
                              aria-label="Certificate year"
                              className="min-h-[34px] rounded border border-[#232B36] bg-[#090C10] px-2.5 font-mono text-xs text-[#919BA6] focus:border-[#3B82F6] focus:outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomCert(cred.id)}
                            aria-label={`Remove ${cred.title}`}
                            className="rounded p-1.5 text-[#919BA6] hover:text-[#FCA5A5] cursor-pointer shrink-0"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <p className="text-sm font-medium text-[#E6EDF3]">{cred.title}</p>
                          <p className="text-xs text-[#919BA6]">
                            {cred.issuer} · {cred.year}
                          </p>
                        </div>
                      )}

                      <input
                        type="url"
                        value={certLinks[cred.id] ?? ''}
                        onChange={(e) => {
                          const value = e.target.value;
                          setCertLinks((prev) => ({ ...prev, [cred.id]: value }));
                          setNewCertError('');
                        }}
                        placeholder="https://drive.google.com/file/d/..."
                        aria-label={`Google Drive URL for ${cred.title}`}
                        className="mt-2.5 min-h-[36px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Add a single certificate */}
              <div className="border-t border-[#232B36] pt-5">
                <h4 className="text-sm font-semibold text-[#E6EDF3]">Add Single Certificate</h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    value={newCertTitle}
                    onChange={(e) => setNewCertTitle(e.target.value)}
                    placeholder="Certificate title"
                    className="min-h-[40px] rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#6D7784] sm:col-span-2 focus:border-[#3B82F6] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newCertYear}
                    onChange={(e) => setNewCertYear(e.target.value)}
                    placeholder="Year"
                    className="min-h-[40px] rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={newCertIssuer}
                    onChange={(e) => setNewCertIssuer(e.target.value)}
                    placeholder="Issuer (e.g. Cisco, DICT, Coursera)"
                    className="min-h-[40px] rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                  />
                  <input
                    type="url"
                    value={newCertUrl}
                    onChange={(e) => setNewCertUrl(e.target.value)}
                    placeholder="Google Drive link (https://...)"
                    className="min-h-[40px] rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#6D7784] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddCertificate}
                  className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#323D4D] bg-[#151B24] px-3.5 py-1.5 text-xs font-medium text-[#E6EDF3] hover:bg-[#1E2633] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Certificate</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'video' && (
            <div className="space-y-6">
              <p className="text-xs leading-relaxed text-[#A3AEB9]">
                Add a short walkthrough video proving your live website works. Paste a shareable link so everyone visiting your portfolio can watch it—or upload a video file directly for preview on this device.
              </p>

              {/* Video title & caption */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="demo-video-title" className="block text-xs font-medium text-[#E6EDF3]">
                    Video title
                  </label>
                  <input
                    id="demo-video-title"
                    type="text"
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    placeholder="AksyRes System Walkthrough"
                    className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#7B8794] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="demo-video-note" className="block text-xs font-medium text-[#E6EDF3]">
                    Short description <span className="font-normal text-[#7B8794]">(optional)</span>
                  </label>
                  <input
                    id="demo-video-note"
                    type="text"
                    value={videoNote}
                    onChange={(e) => setVideoNote(e.target.value)}
                    placeholder="e.g. 2-min tour of live reporting & MDRRMO dashboard"
                    className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#7B8794] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              {/* Option 1: Link a video */}
              <div className="rounded-lg border border-[#323D4D] bg-[#0B0F15] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="demo-video-url"
                    className="text-xs font-semibold text-[#E6EDF3]"
                  >
                    Option 1: Paste a Video Link (Best for sharing)
                  </label>
                  {parsedVideoPreview && (
                    <a
                      href={videoUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>Test ({parsedVideoPreview.provider})</span>
                    </a>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#A3AEB9]">
                  Supports Google Drive (&ldquo;Anyone with the link can view&rdquo;), YouTube, Loom, Vimeo, or direct `.mp4` / `.webm` URLs.
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    id="demo-video-url"
                    type="url"
                    value={videoUrl}
                    onChange={(e) => {
                      setVideoUrl(e.target.value);
                      setVideoError('');
                    }}
                    placeholder="https://drive.google.com/file/d/... or https://youtu.be/..."
                    className="min-h-[40px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#7B8794] focus:border-[#3B82F6] focus:outline-none"
                  />
                  {videoUrl && (
                    <button
                      type="button"
                      onClick={() => setVideoUrl('')}
                      aria-label="Clear video link"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#232B36] text-[#A3AEB9] hover:text-[#FCA5A5] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Option 2: Upload a video file */}
              <div className="rounded-lg border border-[#232B36] bg-[#0B0F15] p-4">
                <p className="text-xs font-semibold text-[#E6EDF3]">
                  Option 2: Upload a Video File
                </p>
                <p className="mt-1 text-xs text-[#A3AEB9]">
                  Pick a short MP4, WebM, or MOV file (max 100 MB). Uploaded videos are stored only in this browser—use Option 1 when sharing your live link with recruiters.
                </p>

                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,video/*"
                  onChange={handleVideoFileChange}
                  className="sr-only"
                />

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={uploadingVideo}
                    onClick={() => videoInputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#323D4D] bg-[#151B24] px-4 py-1.5 text-xs font-medium text-[#E6EDF3] hover:bg-[#1E2633] disabled:opacity-60 cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>
                      {uploadingVideo
                        ? 'Saving video...'
                        : uploadedVideoMeta
                          ? 'Replace uploaded video'
                          : 'Choose video file'}
                    </span>
                  </button>

                  {uploadedVideoMeta && (
                    <button
                      type="button"
                      onClick={() => {
                        void onRemoveUploadedVideo();
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#A3AEB9] hover:text-[#FCA5A5] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove uploaded video</span>
                    </button>
                  )}
                </div>

                {uploadedVideoMeta && uploadedVideoUrl && (
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#A3AEB9]">
                      <Video className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                      <span className="truncate font-medium text-[#E6EDF3]">
                        {uploadedVideoMeta.name}
                      </span>
                      <span className="font-mono text-[#7B8794] shrink-0">
                        {formatVideoSize(uploadedVideoMeta.size)}
                      </span>
                    </div>
                    <video
                      src={uploadedVideoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="aspect-video w-full max-w-md rounded-lg border border-[#232B36] bg-black"
                    />
                  </div>
                )}
              </div>

              {videoError && (
                <p className="flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{videoError}</span>
                </p>
              )}
            </div>
          )}

          {activeTab === 'capstone' && (
            <div className="space-y-6">
              <p className="text-xs leading-relaxed text-[#A3AEB9]">
                Add Google Drive links to your IoT hardware prototype photos, wiring diagrams, web dashboard screenshots, or capstone manuscript PDF so reviewers can verify your completed work.
              </p>

              {capstoneProofs.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#323D4D] bg-[#0B0F15] px-5 py-6 text-center">
                  <FolderOpen className="mx-auto mb-2 h-5 w-5 text-[#7B8794]" aria-hidden="true" />
                  <p className="text-xs text-[#A3AEB9]">
                    No capstone proof links added yet. Add your first Google Drive photo, folder, or manuscript link below.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {capstoneProofs.map((proof) => (
                    <div
                      key={proof.id}
                      className="flex items-start justify-between gap-3 rounded-lg border border-[#232B36] bg-[#0B0F15] px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-[#A3AEB9]">{proof.kind}</p>
                        <p className="text-sm font-medium text-[#E6EDF3]">{proof.label}</p>
                        <a
                          href={proof.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate text-xs text-[#60A5FA] hover:underline"
                        >
                          <span className="truncate">{proof.url}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setCapstoneProofs((prev) => prev.filter((item) => item.id !== proof.id))
                        }
                        aria-label={`Remove ${proof.label}`}
                        className="rounded p-1.5 text-[#A3AEB9] hover:text-[#FCA5A5] cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-[#232B36] pt-5">
                <h4 className="text-sm font-semibold text-[#E6EDF3]">Add Proof Image or Drive Link</h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={newProofLabel}
                    onChange={(e) => setNewProofLabel(e.target.value)}
                    placeholder="e.g. ESP32 Sensor Prototype Photo"
                    className="min-h-[40px] rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#7B8794] focus:border-[#3B82F6] focus:outline-none"
                  />
                  <select
                    value={newProofKind}
                    onChange={(e) => setNewProofKind(e.target.value as ProofLinkItem['kind'])}
                    className="min-h-[40px] rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] focus:border-[#3B82F6] focus:outline-none"
                  >
                    {PROOF_KINDS.map((kind) => (
                      <option key={kind} value={kind} className="bg-[#0F141B]">
                        {kind}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="url"
                  value={newProofUrl}
                  onChange={(e) => setNewProofUrl(e.target.value)}
                  placeholder="https://drive.google.com/... or direct image URL"
                  className="mt-3 min-h-[40px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#7B8794] focus:border-[#3B82F6] focus:outline-none"
                />
                <input
                  type="text"
                  value={newProofNote}
                  onChange={(e) => setNewProofNote(e.target.value)}
                  placeholder="Optional caption (e.g. Final hardware assembly tested during defense)"
                  className="mt-3 min-h-[40px] w-full rounded-md border border-[#232B36] bg-[#090C10] px-3 text-xs text-[#E6EDF3] placeholder:text-[#7B8794] focus:border-[#3B82F6] focus:outline-none"
                />
                {newProofError && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{newProofError}</span>
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleAddCapstoneProof}
                  className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#323D4D] bg-[#151B24] px-3.5 py-1.5 text-xs font-medium text-[#E6EDF3] hover:bg-[#1E2633] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Proof Link</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-[#232B36] bg-[#0B0F15] px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 sm:py-4">
          <p className="text-xs text-[#A3AEB9]">Links are saved privately in this browser.</p>
          <div className="flex w-full items-center gap-2.5 sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] flex-1 rounded-md border border-[#232B36] bg-[#0F141B] px-4 py-2 text-xs font-medium text-[#E6EDF3] hover:border-[#323D4D] cursor-pointer sm:min-h-[40px] sm:flex-none"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              className="min-h-[42px] flex-1 rounded-md bg-[#3B82F6] px-5 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] cursor-pointer sm:min-h-[40px] sm:flex-none"
            >
              Save Links
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
