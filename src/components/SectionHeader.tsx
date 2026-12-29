import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-14"
    >
      <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 mb-4">
        <span className="font-mono-tech text-[11px] font-semibold text-white">
          {index}
        </span>
        <span className="h-3 w-[1px] bg-white/20" />
        <span className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-grotesk text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
