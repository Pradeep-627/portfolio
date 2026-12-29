import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050807]/75 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <div className="w-20 hidden md:block" />

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-xs font-grotesk font-medium text-zinc-300"
          >
            {NAV_LINKS.slice(1, 6).map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 ml-auto md:ml-0">
            <a
              href={PROFILE.resumePath}
              download="Pradeep_Che_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-[11px] font-grotesk font-semibold text-white hover:bg-white/[0.14] transition-all"
            >
              <Download className="w-3 h-3" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-zinc-950 text-[11px] font-grotesk font-semibold tracking-wide hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              {menuOpen ? (
                <X className="w-3 h-3" />
              ) : (
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  <span className="w-1 h-1 rounded-full bg-zinc-950" />
                  <span className="w-1 h-1 rounded-full bg-zinc-950" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-16 right-4 sm:right-6 lg:right-10 z-50 w-[calc(100vw-2rem)] max-w-[16rem] rounded-2xl glass-card-strong p-4 text-white"
            >
              <nav aria-label="Menu navigation" className="space-y-1">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="group flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.08] transition-colors"
                  >
                    <span className="font-grotesk text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                    <span className="font-mono-tech text-[10px] text-zinc-400">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between px-2 text-[11px] font-medium text-zinc-400">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-white transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-white transition-colors"
                >
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PROFILE.resumePath}
                  download="Pradeep_Che_Resume.pdf"
                  className="text-white font-semibold hover:underline"
                >
                  Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
