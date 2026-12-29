import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#8EB69B]/15 py-8 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8EB69B] text-center sm:text-left">
        <div className="flex items-center gap-3">
          <span className="font-grotesk font-bold tracking-[0.1em] text-[#DAF1DE]">
            {PROFILE.name}
          </span>
          <span>·</span>
          <span>{PROFILE.headline}</span>
        </div>

        <div className="flex items-center gap-5 font-grotesk font-medium">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#DAF1DE] transition-colors"
          >
            / LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#DAF1DE] transition-colors"
          >
            / GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#DAF1DE] transition-colors"
          >
            / Email
          </a>
        </div>
      </div>
    </footer>
  );
}
