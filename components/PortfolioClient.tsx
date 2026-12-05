'use client';

import { useState } from 'react';
import { PROFILE } from '@/data/profile';
import AboutEducationSection from './AboutEducationSection';
import CertificationsSection from './CertificationsSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import HeroSection from './HeroSection';
import Navbar from './Navbar';
import ProjectsSection from './ProjectsSection';
import ResumeSection from './ResumeSection';
import ScrollToTopButton from './ScrollToTopButton';
import SkillsSection from './SkillsSection';

interface PortfolioClientProps {
  resumeAvailable: boolean;
  resumeDownloadUrl: string | null;
}

export default function PortfolioClient({
  resumeAvailable,
  resumeDownloadUrl,
}: PortfolioClientProps) {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleHeroDownloadResume = () => {
    if (resumeAvailable && resumeDownloadUrl) {
      const link = document.createElement('a');
      link.href = resumeDownloadUrl;
      link.download = PROFILE.resumeDownloadFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setResumeModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#060B18] text-slate-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection onDownloadResume={handleHeroDownloadResume} />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <ResumeSection
          resumeAvailable={resumeAvailable}
          resumeDownloadUrl={resumeDownloadUrl}
          modalOpen={resumeModalOpen}
          onOpenModal={() => setResumeModalOpen(true)}
          onCloseModal={() => setResumeModalOpen(false)}
        />
        <ContactSection />
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
