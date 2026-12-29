import { motion } from 'framer-motion';
import { Brain, Cloud, Code, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS = [Code, Brain, Cloud, Layers];

const ALL_TECHNICAL_SKILLS = SKILL_CATEGORIES.flatMap(
  (category) => category.items
);

export function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#8EB69B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Tools & technologies."
          subtitle="A focused stack spanning programming languages, AI/Computer Vision, AWS cloud services, and modern web tooling."
        />

        {/* Continuous Horizontal Text Carousel */}
        <div
          aria-label="Technical skills marquee"
          className="carousel-wrapper relative mb-10 overflow-hidden rounded-2xl glass-card py-3 sm:py-3.5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        >
          <div className="animate-carousel flex items-center whitespace-nowrap">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center shrink-0"
              >
                {ALL_TECHNICAL_SKILLS.map((skill) => (
                  <span
                    key={`${dupIdx}-${skill}`}
                    className="inline-flex items-center font-caslon text-xs sm:text-sm font-normal uppercase tracking-[0.18em] text-[#DAF1DE] px-3.5 sm:px-5"
                  >
                    {skill}
                    <span className="ml-7 sm:ml-10 text-[#8EB69B]/75 text-xs">
                      •
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group p-6 sm:p-7 rounded-2xl glass-card transition-all duration-300 hover:border-[#8EB69B]/45"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-[#235347] text-[#DAF1DE] group-hover:bg-[#DAF1DE] group-hover:text-[#051F20] transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-grotesk text-base sm:text-lg font-bold text-[#DAF1DE]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full bg-[#051F20]/55 border border-[#8EB69B]/20 text-xs font-medium text-[#DAF1DE]/90 group-hover:border-[#8EB69B]/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
