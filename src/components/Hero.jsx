import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import heroArt from '../assets/hero-3d-dev.jpg';
import { profile } from '../data/portfolioData';

const dynamicWords = ['scalable', 'reliable', 'modern', 'real-time'];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % dynamicWords.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const el = document.createElement('textarea');
      el.value = profile.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] overflow-hidden text-[#FAF7F2] flex flex-col justify-between"
      style={{
        background:
          'linear-gradient(180deg, #B5542F 0%, #B85732 45%, #BA5A35 100%)',
      }}
    >
      {/* Subtle warm radial light blooms for studio depth */}
      <div className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#E59268]/22 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-10 left-[18%] h-[320px] w-[320px] rounded-full bg-[#F5B996]/14 blur-[100px]" />

      {/* Seamless 3D Developer Illustration Anchored Right */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex items-end justify-end absolute right-0 bottom-0 top-0 w-[60%] xl:w-[58%] pointer-events-none select-none overflow-hidden"
      >
        <motion.img
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          src={heroArt}
          alt="3D illustration of Bharat Sharma standing beside dual-monitor coding desk"
          className="h-full w-auto max-w-none object-contain object-right-bottom hero-art-blend"
        />
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-20 pt-24 pb-10">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="max-w-[580px] xl:max-w-[620px]">
            {/* Refined Glass Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/12 border border-white/25 backdrop-blur-md shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8F169] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8F169]" />
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#FAF7F2]">
                {profile.role}
              </span>
              <span className="text-white/35">·</span>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#FFE5D6]">
                Available
              </span>
            </motion.div>

            {/* Monumental Editorial Serif Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
            >
              <h1 className="font-serif font-normal text-[68px] sm:text-[92px] xl:text-[108px] leading-[0.94] tracking-[-0.032em] text-[#FAF7F2]">
                {profile.firstName}
              </h1>
              <span className="font-serif italic font-light text-[34px] sm:text-[46px] xl:text-[54px] text-[#FFE3D3]/90 tracking-[-0.02em]">
                {profile.lastName}
              </span>
            </motion.div>

            {/* Subtle Editorial Divider Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="origin-left h-[1.5px] w-16 bg-gradient-to-r from-[#FFE3D3] to-transparent my-6"
            />

            {/* Polished Subheadline with Rotating Italic Word */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="font-serif font-normal text-[27px] sm:text-[36px] xl:text-[40px] leading-[1.2] tracking-[-0.015em] text-[#FAF7F2]"
            >
              Building{' '}
              <span className="inline-flex items-baseline relative min-w-[3.4em]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={dynamicWords[wordIdx]}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="italic font-light text-[#FFE3D3] border-b border-[#FFE3D3]/45 pb-0.5"
                  >
                    {dynamicWords[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              web apps and the systems that power them.
            </motion.h2>

            {/* Clean Scannable Bio */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#FAF7F2]/82 max-w-[500px] font-light"
            >
              Full Stack Developer with 1.5 years crafting{' '}
              <strong className="font-medium text-[#FAF7F2]">React.js dashboards</strong>,{' '}
              <strong className="font-medium text-[#FAF7F2]">Django REST APIs</strong>, and
              end-to-end <strong className="font-medium text-[#FAF7F2]">CRM platforms</strong> —
              currently pursuing M.Tech in Pune.
            </motion.p>

            {/* Polished CTA + Social Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF7F2] hover:bg-[#FFE8DA] text-[#9E4121] font-mono text-[11px] font-bold tracking-[0.14em] uppercase shadow-[0_12px_28px_-10px_rgba(70,22,8,0.45)] hover:-translate-y-0.5 transition-all group"
              >
                Explore Work
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm text-[#FAF7F2] font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C8F169]" />
                    <span className="text-[#C8F169]">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="h-10 w-10 rounded-full bg-white/10 hover:bg-[#FAF7F2] border border-white/25 text-[#FAF7F2] hover:text-[#9E4121] backdrop-blur-sm flex items-center justify-center transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="h-10 w-10 rounded-full bg-white/10 hover:bg-[#FAF7F2] border border-white/25 text-[#FAF7F2] hover:text-[#9E4121] backdrop-blur-sm flex items-center justify-center transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="h-10 w-10 rounded-full bg-white/10 hover:bg-[#FAF7F2] border border-white/25 text-[#FAF7F2] hover:text-[#9E4121] backdrop-blur-sm flex items-center justify-center transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Mobile / Tablet Inline 3D Illustration */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="lg:hidden mt-8 aspect-[4/4.3] max-w-sm rounded-2xl overflow-hidden border border-[#FAF7F2]/20"
            >
              <img
                src={heroArt}
                alt="3D illustration of Bharat Sharma at coding desk"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clean Aligned Bottom Metadata Rail + Scroll Cue */}
      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-20 pb-7 pt-4">
        <div className="w-full max-w-[1440px] mx-auto pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-[#FAF7F2]/85">
            <span>PUNE, INDIA</span>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8F169] animate-pulse" />
              AVAILABLE FOR WORK
            </span>
            <span className="text-white/30">|</span>
            <span>1.5+ YEARS</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline text-[#FFE3D3]">12 CERTIFICATIONS</span>
          </div>

          <button
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[#FAF7F2]/90 hover:text-[#FFE3D3] transition-colors group"
          >
            SCROLL
            <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
