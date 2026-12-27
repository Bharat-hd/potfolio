import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 w-full bg-[#F4ECE0] text-[#241C18] py-16 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 xl:px-20 border-t border-[#E6D9C9]"
    >
      <div className="w-full max-w-[1440px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#6D5F56] mb-4 sm:mb-5"
        >
          <span className="text-[#C85E37] font-semibold">(02)</span> · EXPERIENCE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="font-serif text-[34px] sm:text-[54px] lg:text-[64px] leading-[1.06] tracking-[-0.025em] text-[#241C18] mb-10 sm:mb-16"
        >
          Where I&apos;ve <span className="italic font-light text-[#C85E37]">worked</span>
        </motion.h2>

        <div className="space-y-5 sm:space-y-6">
          {experiences.map((exp, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-5 sm:p-8 lg:p-10 rounded-3xl bg-white/90 border border-[#E7DAC9] hover:border-[#DEBEA8] shadow-[0_18px_42px_-26px_rgba(36,28,24,0.14)] grid lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-start transition-colors"
              >
                {/* Left Date & Role Pill */}
                <div className="lg:col-span-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] font-semibold tracking-[0.14em] uppercase mb-4 ${
                      isPrimary
                        ? 'bg-[#E5F2EC] text-[#265D46]'
                        : 'bg-[#FDECE4] text-[#9E4524]'
                    }`}
                  >
                    <Briefcase className="w-3 h-3" />
                    {exp.type}
                  </span>

                  <div className="flex items-center gap-2 font-mono text-xs sm:text-[13px] font-semibold text-[#5C4E45]">
                    <Calendar className="w-3.5 h-3.5 text-[#C85E37]" />
                    <span>{exp.period.replace('–', '—')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#6D5F56] mt-2">
                    <MapPin className="w-3.5 h-3.5 text-[#3B7A62]" />
                    <span>{exp.location}</span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-full bg-[#FBF4EC] border border-[#E7D5C4] font-mono text-[10px] font-semibold text-[#7A3A20]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Role Details */}
                <div className="lg:col-span-8">
                  <h3 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-tight text-[#241C18]">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-xs tracking-[0.1em] uppercase text-[#C85E37] font-semibold mt-1.5 mb-5">
                    {exp.company}
                  </p>

                  <ul className="space-y-3 text-[15px] leading-[1.68] text-[#4A3F38]">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#C85E37] shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-[#241C18]/8 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-[#F4F8F6] border border-[#D4E3DB] font-mono text-[11px] font-medium text-[#2A4A3C]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
