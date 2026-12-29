import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#8EB69B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="Academic Background"
          title="Undergraduate studies."
        />

        <div className="space-y-4">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="p-6 sm:p-8 rounded-2xl glass-card flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:border-[#8EB69B]/45"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#235347] text-[#DAF1DE] shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-grotesk text-lg sm:text-xl font-bold text-[#DAF1DE]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[#8EB69B] mt-1">
                    {edu.institution}
                    {edu.affiliation ? (
                      <span className="text-[#8EB69B]/75">
                        {' '}
                        · {edu.affiliation}
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>

              <div className="pl-0 sm:pl-14 md:pl-0 shrink-0">
                <span className="font-mono-tech text-xs px-3.5 py-1.5 rounded-full bg-[#163832] text-[#DAF1DE] font-semibold border border-[#8EB69B]/25">
                  {edu.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
