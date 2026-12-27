/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import CaseStudies from './components/CaseStudies';
import CaseStudyModal from './components/CaseStudyModal';
import Footer from './components/Footer';
import Hero from './components/Hero';
import InquirySection from './components/InquirySection';
import Navbar from './components/Navbar';
import ProofLinksModal, { type ProofModalTab } from './components/ProofLinksModal';
import ResumeHub, { type ResumeTab } from './components/ResumeHub';
import Toast from './components/Toast';
import {
  DEFAULT_PROOF_LINKS,
  PROOF_STORAGE_KEY,
  type CaseStudy,
  type ProofLinksState,
} from './data/portfolioData';
import {
  deleteUploadedDemoVideo,
  loadUploadedDemoVideo,
  saveUploadedDemoVideo,
  type StoredVideoMeta,
} from './utils/videoStorage';

function loadProofLinks(): ProofLinksState {
  try {
    const raw = window.localStorage.getItem(PROOF_STORAGE_KEY);
    if (!raw) return DEFAULT_PROOF_LINKS;
    const parsed = JSON.parse(raw);
    return {
      resumeDriveUrl:
        typeof parsed.resumeDriveUrl === 'string' && parsed.resumeDriveUrl.trim()
          ? parsed.resumeDriveUrl
          : DEFAULT_PROOF_LINKS.resumeDriveUrl,
      resumeFileName:
        typeof parsed.resumeFileName === 'string' && parsed.resumeFileName.trim()
          ? parsed.resumeFileName
          : DEFAULT_PROOF_LINKS.resumeFileName,
      certificatesFolderUrl:
        typeof parsed.certificatesFolderUrl === 'string' && parsed.certificatesFolderUrl.trim()
          ? parsed.certificatesFolderUrl
          : DEFAULT_PROOF_LINKS.certificatesFolderUrl,
      certificateLinks:
        parsed.certificateLinks && typeof parsed.certificateLinks === 'object'
          ? parsed.certificateLinks
          : {},
      customCertificates: Array.isArray(parsed.customCertificates)
        ? parsed.customCertificates
        : [],
      capstoneProofs: Array.isArray(parsed.capstoneProofs)
        ? parsed.capstoneProofs
        : [],
      demoVideoUrl:
        typeof parsed.demoVideoUrl === 'string' && parsed.demoVideoUrl.trim()
          ? parsed.demoVideoUrl
          : DEFAULT_PROOF_LINKS.demoVideoUrl,
      demoVideoTitle:
        typeof parsed.demoVideoTitle === 'string' && parsed.demoVideoTitle.trim()
          ? parsed.demoVideoTitle
          : DEFAULT_PROOF_LINKS.demoVideoTitle,
      demoVideoNote:
        typeof parsed.demoVideoNote === 'string' && parsed.demoVideoNote.trim()
          ? parsed.demoVideoNote
          : DEFAULT_PROOF_LINKS.demoVideoNote,
    };
  } catch {
    return DEFAULT_PROOF_LINKS;
  }
}

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState(0);
  const [prefillTopic, setPrefillTopic] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [proofLinks, setProofLinks] = useState<ProofLinksState>(() => loadProofLinks());
  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [proofModalTab, setProofModalTab] = useState<ProofModalTab>('resume');
  const [resumeTab, setResumeTab] = useState<ResumeTab>('experience');
  const [uploadedVideoMeta, setUploadedVideoMeta] = useState<StoredVideoMeta | null>(null);
  const [uploadedVideoUrl, setUploadedVideoUrl] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const videoUrlRef = useRef<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  useEffect(() => {
    let active = true;
    void loadUploadedDemoVideo().then((record) => {
      if (!active || !record) return;
      const nextUrl = URL.createObjectURL(record.blob);
      videoUrlRef.current = nextUrl;
      setUploadedVideoUrl(nextUrl);
      setUploadedVideoMeta({
        name: record.name,
        size: record.size,
        type: record.type,
        updatedAt: record.updatedAt,
      });
    });
    return () => {
      active = false;
      if (videoUrlRef.current) {
        URL.revokeObjectURL(videoUrlRef.current);
        videoUrlRef.current = null;
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSaveProofLinks = useCallback((next: ProofLinksState) => {
    setProofLinks(next);
    try {
      window.localStorage.setItem(PROOF_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, []);

  const handleUploadVideo = useCallback(
    async (file: File) => {
      const saved = await saveUploadedDemoVideo(file);
      if (videoUrlRef.current) {
        URL.revokeObjectURL(videoUrlRef.current);
      }
      const nextUrl = URL.createObjectURL(saved.blob);
      videoUrlRef.current = nextUrl;
      setUploadedVideoUrl(nextUrl);
      setUploadedVideoMeta({
        name: saved.name,
        size: saved.size,
        type: saved.type,
        updatedAt: saved.updatedAt,
      });
      showToast(`Uploaded "${saved.name}" to this browser.`);
    },
    [showToast]
  );

  const handleRemoveUploadedVideo = useCallback(async () => {
    await deleteUploadedDemoVideo();
    if (videoUrlRef.current) {
      URL.revokeObjectURL(videoUrlRef.current);
      videoUrlRef.current = null;
    }
    setUploadedVideoUrl(null);
    setUploadedVideoMeta(null);
    showToast('Removed uploaded video from this browser.');
  }, [showToast]);

  const openProofModal = useCallback((tab: ProofModalTab) => {
    setProofModalTab(tab);
    setProofModalOpen(true);
  }, []);

  const scrollToSection = useCallback((id: string, focusInquiry = false) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusInquiry) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  const handleInquireAboutProject = useCallback(
    (topic: string) => {
      setSelectedStudy(null);
      setPrefillTopic(topic);
      scrollToSection('contact', true);
    },
    [scrollToSection]
  );

  const handleClearPrefill = useCallback(() => {
    setPrefillTopic(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#090C10] text-[#E6EDF3]">
      <Navbar
        onNavigateResume={() => {
          setResumeTab('experience');
          scrollToSection('resume');
        }}
        onNavigateCertificates={() => {
          setResumeTab('credentials');
          scrollToSection('resume');
        }}
        onNavigateCapstone={() => scrollToSection('work')}
        onNavigateInquiry={() => scrollToSection('contact', true)}
      />

      <main>
        <Hero
          onViewResume={() => {
            setResumeTab('experience');
            scrollToSection('resume');
          }}
          onJumpToInquiry={() => scrollToSection('contact', true)}
        />
        <ResumeHub
          activeTab={resumeTab}
          onTabChange={setResumeTab}
          proofLinks={proofLinks}
          onOpenProofModal={openProofModal}
          onNotify={showToast}
        />
        <CaseStudies
          capstoneProofCount={proofLinks.capstoneProofs.length}
          demoVideoUrl={proofLinks.demoVideoUrl}
          demoVideoTitle={proofLinks.demoVideoTitle}
          demoVideoNote={proofLinks.demoVideoNote}
          uploadedVideoUrl={uploadedVideoUrl}
          uploadedVideoMeta={uploadedVideoMeta}
          onSelectCaseStudy={(study, previewIndex = 0) => {
            setSelectedPreviewIndex(previewIndex);
            setSelectedStudy(study);
          }}
          onOpenVideoManager={() => openProofModal('video')}
        />
        <InquirySection
          nameInputRef={nameInputRef}
          prefillTopic={prefillTopic}
          onClearPrefill={handleClearPrefill}
          onNotify={showToast}
        />
      </main>

      <Footer onOpenProofManager={() => openProofModal('resume')} />

      <CaseStudyModal
        study={selectedStudy}
        initialPreviewIndex={selectedPreviewIndex}
        onClose={() => setSelectedStudy(null)}
        onInquireAbout={handleInquireAboutProject}
      />

      <ProofLinksModal
        isOpen={proofModalOpen}
        initialTab={proofModalTab}
        proofLinks={proofLinks}
        uploadedVideoMeta={uploadedVideoMeta}
        uploadedVideoUrl={uploadedVideoUrl}
        onUploadVideo={handleUploadVideo}
        onRemoveUploadedVideo={handleRemoveUploadedVideo}
        onClose={() => setProofModalOpen(false)}
        onSave={handleSaveProofLinks}
        onNotify={showToast}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
