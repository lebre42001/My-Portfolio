import { Link2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenProofManager: () => void;
}

export default function Footer({ onOpenProofManager }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[#232B36] bg-[#090C10]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-7 text-xs text-[#A3AEB9] sm:flex-row sm:items-center sm:px-6 sm:py-8 lg:px-8">
        <p>
          <span className="font-medium text-[#E6EDF3]">{PROFILE.name}</span>
          <span className="mx-2 text-[#7B8794]" aria-hidden="true">·</span>
          <span>© {year}</span>
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-6">
          <a href="#resume" className="transition-colors hover:text-[#E6EDF3]">
            Resume
          </a>
          <a href="#work" className="transition-colors hover:text-[#E6EDF3]">
            Capstone
          </a>
          <a href="#contact" className="transition-colors hover:text-[#E6EDF3]">
            Contact
          </a>
          <button
            type="button"
            onClick={onOpenProofManager}
            className="inline-flex items-center gap-1.5 text-[#7B8794] transition-colors hover:text-[#E6EDF3] cursor-pointer"
          >
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Owner: Edit Links</span>
          </button>
        </nav>
      </div>
    </footer>
  );
}
