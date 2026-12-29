import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 110, damping: 22, mass: 0.65 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const textX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const textY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const photoX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const photoRotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const photoRotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-x-clip pt-20 sm:pt-24 pb-6 sm:pb-10"
    >
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 flex-1 flex flex-col justify-between gap-4 sm:gap-0">
        {/* Top Salt.-style PORTFOLIO eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="pt-2 sm:pt-4 text-center relative z-20"
        >
          <p className="font-salt font-black text-xl sm:text-2xl md:text-3xl tracking-[-0.03em] text-white/95 uppercase select-none">
            {PROFILE.greeting}
          </p>
        </motion.div>

        {/* Center Stage: Long RISE UP "PRADEEP" BEHIND Portrait */}
        <div className="relative flex items-center justify-center my-2 sm:my-0 min-h-[340px] sm:min-h-[480px]">
          {/* Long glowing PRADEEP placed BEHIND the portrait (z-0), shifted higher for visibility */}
          <motion.div
            style={{ x: textX, y: textY }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex items-start justify-center pt-2 sm:pt-8 overflow-visible"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.96, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-rise-up uppercase text-white/90 text-glow-minimal tracking-[0.03em] sm:tracking-[0.07em] leading-[0.82] text-[18vw] sm:text-[13.5vw] lg:text-[11rem] xl:text-[12.5rem] whitespace-nowrap select-none text-center"
            >
              {PROFILE.heroTitle}
            </motion.h1>
          </motion.div>

          {/* Portrait placed IN FRONT (z-10), clear and sharp */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{
              x: photoX,
              y: photoY,
              rotateX: photoRotateX,
              rotateY: photoRotateY,
              transformPerspective: 900,
            }}
            className="relative z-10 flex items-end justify-center w-[78vw] max-w-[300px] h-[340px] sm:max-w-none sm:w-[360px] sm:h-[465px] lg:w-[400px] lg:h-[510px]"
          >
            {!imgError ? (
              <img
                src="/portrait.png"
                alt="Pradeep Che"
                onError={() => setImgError(true)}
                className="relative z-10 w-full h-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
              />
            ) : (
              <div className="relative z-10 w-56 h-72 rounded-full glass-card flex flex-col items-center justify-center p-6 text-center">
                <span className="font-rise-up text-5xl text-white">PC</span>
              </div>
            )}
          </motion.div>

          {/* Right vertical scroll indicator */}
          <motion.button
            type="button"
            onClick={scrollToAbout}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            aria-label="Scroll to About section"
            className="hidden sm:flex absolute right-0 z-20 flex-col items-center gap-3 group cursor-pointer"
          >
            <span className="w-[1px] h-14 bg-gradient-to-b from-white to-white/20 group-hover:h-16 transition-all duration-300" />
            <span className="text-[10px] font-mono-tech tracking-[0.25em] text-zinc-400 group-hover:text-white transition-colors [writing-mode:vertical-rl] rotate-180">
              SCROLL
            </span>
          </motion.button>
        </div>

        {/* Bottom Metadata Bar (Neutral Glass) */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 glass-card rounded-2xl px-5 py-4 sm:px-7 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          {/* Bottom-left: Contact details */}
          <div className="space-y-1 text-xs sm:text-[13px] text-zinc-200 min-w-0">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-mono-tech text-zinc-400 shrink-0">E</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium hover:text-white transition-colors break-all sm:break-normal"
              >
                {PROFILE.email}
              </a>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono-tech text-zinc-400 shrink-0">T</span>
              <a
                href={`tel:${PROFILE.phone}`}
                className="font-medium hover:text-white transition-colors"
              >
                {PROFILE.formattedPhone}
              </a>
            </div>
          </div>

          {/* Bottom-right: Short bio + slash-separated links */}
          <div className="max-w-lg space-y-3">
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {PROFILE.heroBio}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-grotesk font-semibold text-white">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-200 hover:text-white transition-colors"
              >
                / LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-200 hover:text-white transition-colors"
              >
                / GitHub
              </a>
              <a
                href={PROFILE.resumePath}
                download="Pradeep_Che_Resume.pdf"
                className="inline-flex items-center gap-1.5 text-white hover:underline"
              >
                / Resume <Download className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-zinc-200 hover:text-white transition-colors"
              >
                / Contact
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
