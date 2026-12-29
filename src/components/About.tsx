import { motion } from 'framer-motion';
import { Code2, Cloud, Eye, Globe } from 'lucide-react';
import { CORE_SKILLS, PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const FOCUS_PILLARS = [
  {
    icon: Eye,
    title: 'AI & Computer Vision',
    description:
      'Building practical Machine Learning, OpenCV, YOLO, and EasyOCR pipelines for real-world automation.',
  },
  {
    icon: Cloud,
    title: 'AWS Cloud Computing',
    description:
      'Architecting serverless and static cloud workloads using S3, Lambda, API Gateway, CloudFront, EC2, and IAM.',
  },
  {
    icon: Code2,
    title: 'Web & Backend Systems',
    description:
      'Developing responsive web applications and RESTful Python backends with clean SQL/MySQL data modeling.',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#8EB69B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Software Engineer"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Bio, Skills & Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-base sm:text-lg text-[#DAF1DE]/85 leading-relaxed">
              {PROFILE.summary}
            </p>

            {/* Core Skills */}
            <div className="space-y-2.5 pt-1">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B] font-semibold">
                Core Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full bg-[#163832]/75 border border-[#8EB69B]/25 text-xs font-grotesk font-semibold text-[#DAF1DE]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl glass-card">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B]">
                  Degree
                </p>
                <p className="mt-1 text-sm font-grotesk font-bold text-[#DAF1DE]">
                  B.E. CSE (2028)
                </p>
              </div>
              <div className="p-4 rounded-2xl glass-card">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#8EB69B]" /> Languages
                </p>
                <p className="mt-1 text-sm font-grotesk font-bold text-[#DAF1DE]">
                  {PROFILE.languages.join(', ')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Focus Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 18, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className="p-5 rounded-2xl glass-card transition-all hover:border-[#8EB69B]/45"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-[#235347] text-[#DAF1DE] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-grotesk text-base font-bold text-[#DAF1DE]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#8EB69B] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
