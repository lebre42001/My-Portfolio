import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onNavigateResume: () => void;
  onNavigateCertificates: () => void;
  onNavigateCapstone: () => void;
  onNavigateInquiry: () => void;
}

export default function Navbar({
  onNavigateResume,
  onNavigateCertificates,
  onNavigateCapstone,
  onNavigateInquiry,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Resume', action: onNavigateResume },
    { label: 'Certificates', action: onNavigateCertificates },
    { label: 'Capstone', action: onNavigateCapstone },
  ];

  const handleNav = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#232B36] bg-[#090C10]/94 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:gap-8 lg:px-8">
        {/* Zone 1: Owner portrait + wordmark */}
        <a
          href="#top"
          className="inline-flex min-w-0 items-center gap-2.5 font-display text-base font-semibold tracking-tight text-[#E6EDF3] transition-colors hover:text-white whitespace-nowrap shrink-0 sm:text-lg"
        >
          <img
            src={PROFILE.avatarImage}
            alt={PROFILE.avatarAlt}
            className="h-8 w-8 rounded-lg border border-[#323D4D] bg-white object-cover object-top shrink-0"
          />
          <span>{PROFILE.name}</span>
        </a>

        {/* Zone 2: Clear single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A3AEB9]"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNav(item.action)}
              className="relative py-1 transition-colors hover:text-[#E6EDF3] cursor-pointer whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#60A5FA] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleNav(onNavigateInquiry)}
            className="rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer whitespace-nowrap shrink-0"
          >
            Send Message
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[#232B36] text-[#E6EDF3] md:hidden cursor-pointer shrink-0"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#232B36] bg-[#0F141B] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.action)}
                className="flex min-h-[44px] w-full items-center border-b border-[#232B36]/60 text-left text-sm font-medium text-[#E6EDF3] transition-colors hover:text-[#60A5FA] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav(onNavigateInquiry)}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
            >
              Send Message
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
