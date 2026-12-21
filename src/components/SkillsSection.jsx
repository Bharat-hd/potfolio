import { motion } from 'framer-motion';
import { profile, stats, skillCategories } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full bg-white border-b border-[#111E1A]/10 py-20 sm:py-28">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D7A5F] mb-5">
              <span>01</span>
              <span className="h-[1px] w-8 bg-[#0D7A5F]" />
              <span>About &amp; Capabilities</span>
            </div>

            <h2 className="font-display font-bold text-4xl sm:text-5xl xl:text-[56px] leading-[1.03] tracking-[-0.035em] text-[#111E1A]">
              Turning complex workflows into{' '}
              <span className="font-serif italic font-normal text-[#0D7A5F]">effortless</span>{' '}
              software.
            </h2>

            <p className="mt-6 text-[15px] sm:text-base text-[#4A5B55] leading-relaxed">
              {profile.summary}
            </p>

            {/* Full-Width 2x2 Key Metrics */}
            <div className="mt-10 grid grid-cols-2 border-t border-l border-[#111E1A]/12">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-5 sm:p-6 border-r border-b border-[#111E1A]/12 hover:bg-[#F6F4EE]/70 transition-colors"
                >
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-display font-bold text-3xl sm:text-4xl text-[#111E1A] tabular-nums">
                      {s.value}
                    </span>
                    {s.suffix && (
                      <span className="font-mono text-sm font-bold text-[#D95D39]">{s.suffix}</span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#111E1A] mt-1">{s.label}</p>
                  <p className="text-[11px] text-[#4A5B55] mt-0.5">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Expansive Numbered Capabilities Ledger */}
          <div className="lg:col-span-7 border-t border-[#111E1A]/12">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="py-8 sm:py-9 border-b border-[#111E1A]/12 grid sm:grid-cols-12 gap-4 sm:gap-6 group"
              >
                <div className="sm:col-span-1">
                  <span className="font-serif italic text-2xl sm:text-3xl text-[#D95D39]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111E1A] group-hover:text-[#0D7A5F] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5B55] mt-1">{cat.subtitle}</p>
                </div>
                <div className="sm:col-span-7 flex flex-wrap gap-2 content-start">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-[#F6F4EE] border border-[#111E1A]/10 hover:bg-[#0E2F26] hover:text-[#C8F169] hover:border-[#0E2F26] text-xs font-mono font-medium text-[#111E1A] transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Spoken Languages Strip integrated cleanly */}
            <div className="py-8 grid sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0D7A5F]">
                  Spoken Languages
                </span>
                <h3 className="font-display font-bold text-xl text-[#111E1A] mt-1">
                  Multilingual Team Communicator
                </h3>
              </div>
              <div className="sm:col-span-7 space-y-3.5">
                {profile.languages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between text-xs sm:text-sm mb-1">
                      <span className="font-semibold text-[#111E1A]">{lang.name}</span>
                      <span className="font-mono text-[11px] text-[#4A5B55]">{lang.level}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#EEF3EF] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0D7A5F] to-[#D95D39]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
