import { motion } from 'framer-motion';
import { education, profile, stats } from '../data/portfolioData';

const tickerItems = [
  'REACT.JS',
  'DJANGO REST',
  'PYTHON',
  'JAVASCRIPT',
  'MYSQL',
  'MONGODB',
  'TAILWIND CSS',
  'CHART.JS',
  'LIVE DASHBOARDS',
  'CRM SYSTEMS',
  'AWS CLOUD',
  'NODE.JS',
];

const coreStack = [
  { label: 'LANGUAGES', items: 'JavaScript, Python, Java, SQL, HTML5, CSS3', tint: 'bg-[#FDECE4] text-[#9E4524]' },
  { label: 'FRAMEWORKS', items: 'React.js, Django, Django REST Framework, Flask, Node.js, Tailwind CSS', tint: 'bg-[#E5F2EC] text-[#265D46]' },
  { label: 'DATABASES', items: 'MySQL, MongoDB, Database Design, Relational Modeling', tint: 'bg-[#EFE9F7] text-[#553B7A]' },
  { label: 'DATA & TOOLS', items: 'Chart.js, Pandas, Matplotlib, Git, GitHub, AWS, REST APIs, MS Excel', tint: 'bg-[#FBF0D9] text-[#855A18]' },
];

export default function AboutSection({ portraitSrc }) {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 w-full bg-[#FBF7F2] text-[#241C18] overflow-hidden"
    >
      {/* Delicate Pastel Tech Ticker Ribbon */}
      <div className="w-full bg-[#F7ECE4] border-b border-[#E8D7CB] py-3.5 overflow-hidden marquee-wrap">
        <div className="pastel-marquee flex items-center gap-8 shrink-0 whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6A5144]"
            >
              <span>{item}</span>
              <span className="text-[#C85E37]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Subtle pastel ambient glows */}
      <div className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-[#FCE9DE]/70 blur-[90px]" />
      <div className="pointer-events-none absolute bottom-12 left-[-5rem] h-72 w-72 rounded-full bg-[#E5F1EA]/80 blur-[90px]" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto py-16 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 xl:px-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#6D5F56] mb-4 sm:mb-5"
        >
          <span className="text-[#C85E37] font-semibold">(01)</span> · ABOUT
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-[31px] sm:text-[50px] lg:text-[62px] leading-[1.1] sm:leading-[1.08] tracking-[-0.025em] text-[#241C18] max-w-5xl mb-10 sm:mb-16"
        >
          I care about the details — from clean{' '}
          <span className="italic font-light text-[#C85E37]">Django</span> APIs to the last
          responsive pixel.
        </motion.h2>

        {/* Attractive Pastel Impact Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12 sm:mb-16">
          {[
            { ...stats[0], bg: 'bg-[#FDEFE7] border-[#F0D6C6]', accent: 'text-[#C85E37]' },
            { ...stats[1], bg: 'bg-[#EAF3EE] border-[#CFE2D7]', accent: 'text-[#316B53]' },
            { ...stats[2], bg: 'bg-[#F3EDF8] border-[#DFD2EC]', accent: 'text-[#6A4C93]' },
            { ...stats[3], bg: 'bg-[#FBF3E0] border-[#EAD9B2]', accent: 'text-[#A6701D]' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`p-4 sm:p-6 rounded-2xl border ${stat.bg} hover:-translate-y-1 transition-transform`}
            >
              <div className="flex items-baseline gap-1">
                <span className={`font-serif text-[34px] sm:text-5xl font-medium ${stat.accent}`}>
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="font-mono text-[11px] sm:text-xs font-bold uppercase text-[#5C4E45]">
                    {stat.suffix}
                  </span>
                )}
              </div>
              <p className="text-[13px] sm:text-sm font-semibold text-[#241C18] mt-1">{stat.label}</p>
              <p className="text-[11px] sm:text-xs text-[#6D5F56] mt-0.5 leading-snug">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Two-Column Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="p-2.5 sm:p-3 rounded-3xl bg-white border border-[#E9DDD4] shadow-[0_20px_50px_-28px_rgba(36,28,24,0.16)] max-w-[440px] mx-auto lg:mx-0">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#F5E6DC]">
                {portraitSrc ? (
                  <img
                    src={portraitSrc}
                    alt="Bharat Sharma stylized developer portrait"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#F6D3BF] to-[#E5A78A] flex items-center justify-center">
                    <span className="font-serif italic text-7xl text-[#8F3A1D]">BS</span>
                  </div>
                )}
              </div>

              <div className="px-2 pt-3.5 pb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#6D5F56]">
                <span>{profile.shortLocation}</span>
                <span className="text-[#C85E37] font-semibold">English · Hindi · Marathi</span>
              </div>
            </div>
          </motion.div>

          {/* Right Bio + Pastel Core Stack + Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 space-y-10 sm:space-y-12"
          >
            <div className="space-y-4 sm:space-y-5 text-[15px] sm:text-[17px] leading-[1.72] text-[#4A3F38] max-w-2xl">
              <p>
                I&apos;m a <strong className="font-semibold text-[#241C18]">Full Stack Developer</strong>{' '}
                with 1.5 years of hands-on experience designing, building, and maintaining scalable
                web applications across <strong className="font-semibold text-[#241C18]">React.js</strong>,{' '}
                <strong className="font-semibold text-[#241C18]">Python</strong>,{' '}
                <strong className="font-semibold text-[#241C18]">Django</strong>, REST APIs, Node.js,
                and MySQL.
              </p>
              <p>
                My work centers on real-world <strong className="font-semibold text-[#241C18]">CRM systems</strong>,
                role-based operational tools, and <strong className="font-semibold text-[#241C18]">live data monitoring dashboards</strong>{' '}
                — backed by 12 certifications across web development, AWS cloud, cybersecurity, and
                machine learning.
              </p>
            </div>

            {/* Pastel Core Stack Table */}
            <div className="p-5 sm:p-7 rounded-3xl bg-white border border-[#EAE0D7] shadow-sm">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C85E37] mb-5">
                Core Stack
              </h3>
              <div className="divide-y divide-[#241C18]/8">
                {coreStack.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 first:pt-0 last:pb-0 grid sm:grid-cols-12 gap-2.5 sm:gap-4 items-center"
                  >
                    <span
                      className={`sm:col-span-4 inline-flex w-fit px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold tracking-[0.14em] ${row.tint}`}
                    >
                      {row.label}
                    </span>
                    <span className="sm:col-span-8 text-[14px] sm:text-[15px] text-[#241C18] leading-relaxed">
                      {row.items}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Block */}
            <div>
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C85E37] mb-5">
                Education
              </h3>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-5 rounded-2xl bg-white border border-[#EAE0D7] hover:border-[#E2B9A4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 transition-colors"
                  >
                    <div>
                      <p className="font-serif text-[21px] font-medium text-[#241C18]">
                        {edu.degree}
                      </p>
                      <p className="text-[13px] text-[#6D5F56] mt-0.5">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>
                    <div className="flex sm:flex-col sm:items-end gap-2 sm:gap-1 shrink-0">
                      <span className="font-mono text-[11px] text-[#6D5F56]">{edu.period}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FDECE4] text-[#9E4524] font-mono text-[11px] font-semibold">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
