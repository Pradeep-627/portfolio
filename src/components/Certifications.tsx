import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#8EB69B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow="Certifications"
          title="Verified credentials & training."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="p-6 sm:p-7 rounded-2xl glass-card flex items-start gap-4 transition-all hover:border-[#8EB69B]/45"
            >
              <div className="p-3 rounded-xl bg-[#235347] text-[#DAF1DE] shrink-0">
                <BadgeCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B] font-semibold">
                  {cert.issuer}
                </p>
                <h3 className="font-grotesk text-lg font-bold text-[#DAF1DE] mt-1">
                  {cert.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
