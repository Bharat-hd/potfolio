import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, Brain, Code2 } from 'lucide-react';
import { education, certifications } from '../data/portfolioData';

const certTabs = ['All', 'Web & Full Stack', 'Cloud, Security & AI', 'Machine Learning'];

const certIcon = {
  blue: Code2,
  orange: ShieldCheck,
  indigo: Brain,
};

export default function CredentialsSection() {
  const [certFilter, setCertFilter] = useState('All');

  const visibleCerts =
    certFilter === 'All'
      ? certifications
      : certifications.filter((c) => c.category === certFilter);

  return (
    <section id="credentials" className="w-full bg-white border-b border-[#111E1A]/10 py-20 sm:py-28">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-10 border-b border-[#111E1A]/12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D7A5F] mb-4">
              <span>04</span>
              <span className="h-[1px] w-8 bg-[#0D7A5F]" />
              <span>Education &amp; Credentials</span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl xl:text-[56px] leading-[1.02] tracking-[-0.035em] text-[#111E1A]">
              Degrees &amp;{' '}
              <span className="font-serif italic font-normal text-[#D95D39]">12 verified</span>{' '}
              certifications
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A5B55] max-w-md lg:text-right">
            Strong academic base in Computer Engineering supported by industry credentials from AWS,
            Google, IBM, Duke University &amp; I.T. Vedant.
          </p>
        </div>

        {/* Full-Width 3-Column Architectural Education Strip */}
        <div className="grid md:grid-cols-3 border-b border-[#111E1A]/12 md:divide-x divide-y md:divide-y-0 divide-[#111E1A]/12">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-serif italic text-3xl text-[#D95D39]">0{idx + 1}</span>
                  <span className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider bg-[#EEF3EF] text-[#0E2F26]">
                    {edu.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[#111E1A] group-hover:text-[#0D7A5F] transition-colors leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-sm sm:text-[15px] font-semibold text-[#364641] mt-2">
                  {edu.institution}
                </p>
                <p className="text-xs text-[#4A5B55] mt-0.5">{edu.location}</p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#111E1A]/8 flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#4A5B55]">{edu.period}</span>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#0E2F26] text-[#C8F169]">
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Directory Header + Filter */}
        <div className="pt-14 pb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-[#D95D39]" />
            <h3 className="font-display font-bold text-2xl text-[#111E1A]">
              Certifications Directory{' '}
              <span className="font-mono text-sm font-semibold text-[#0D7A5F] ml-1">
                ({visibleCerts.length})
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {certTabs.map((tab) => {
              const active = certFilter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setCertFilter(tab)}
                  className={`relative isolate whitespace-nowrap px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold transition-colors ${
                    active
                      ? 'text-[#C8F169]'
                      : 'text-[#111E1A] bg-[#F6F4EE] border border-[#111E1A]/10 hover:border-[#0D7A5F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="certEditorialPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0E2F26] z-0"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width 4×3 Equal Hairline Certifications Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111E1A]/12"
        >
          <AnimatePresence mode="popLayout">
            {visibleCerts.map((cert) => {
              const Icon = certIcon[cert.color] || Award;
              return (
                <motion.div
                  layout
                  key={`${cert.title}-${cert.issuer}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24 }}
                  className="p-5 sm:p-6 border-r border-b border-[#111E1A]/12 bg-white hover:bg-[#F6F4EE] transition-colors flex flex-col justify-between min-h-[144px] group"
                >
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D7A5F]">
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-[10px] text-[#4A5B55] shrink-0">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-[15px] text-[#111E1A] group-hover:text-[#0E2F26] leading-snug">
                    {cert.title}
                  </h4>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
