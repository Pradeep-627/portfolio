import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

export function FloatingDock() {
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 280);
      const scrollPos = window.scrollY + window.innerHeight * 0.4;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el && (el as HTMLElement).offsetTop <= scrollPos) {
          setActiveIdx(i);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(NAV_LINKS.length - 1, idx));
    const el = document.querySelector(NAV_LINKS[clamped].href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full glass-card-strong"
        >
          <button
            type="button"
            onClick={() => jumpTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Previous section"
            className="p-1.5 rounded-full text-[#8EB69B] hover:text-[#DAF1DE] hover:bg-[#235347]/60 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-0.5 px-1">
            {NAV_LINKS.slice(0, -1).map((link, idx) => {
              const isActive = idx === activeIdx;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(idx);
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-grotesk font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#DAF1DE] text-[#051F20]'
                      : 'text-[#8EB69B] hover:text-[#DAF1DE]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => jumpTo(activeIdx + 1)}
            disabled={activeIdx === NAV_LINKS.length - 1}
            aria-label="Next section"
            className="p-1.5 rounded-full text-[#8EB69B] hover:text-[#DAF1DE] hover:bg-[#235347]/60 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              jumpTo(NAV_LINKS.length - 1);
            }}
            className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#8EB69B] text-[#051F20] text-[11px] font-grotesk font-semibold hover:bg-[#DAF1DE] transition-colors"
          >
            Contact <ArrowRight className="w-3 h-3" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
