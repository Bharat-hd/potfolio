import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  Send,
  ArrowUp,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Award,
  Code2,
  ShieldCheck,
  Brain,
} from 'lucide-react';
import { certifications, profile } from '../data/portfolioData';

const certTabs = ['All', 'Web & Full Stack', 'Cloud, Security & AI', 'Machine Learning'];

const certStyle = {
  blue: { icon: Code2, pill: 'bg-[#E7F3EE] text-[#265D46]', dot: 'bg-[#3C8668]' },
  orange: { icon: ShieldCheck, pill: 'bg-[#FDECE4] text-[#9E4524]', dot: 'bg-[#C85E37]' },
  indigo: { icon: Brain, pill: 'bg-[#EFE9F7] text-[#553B7A]', dot: 'bg-[#7A56A6]' },
};

export default function ContactSection() {
  const [certTab, setCertTab] = useState('All');
  const [copiedField, setCopiedField] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const visibleCerts =
    certTab === 'All' ? certifications : certifications.filter((c) => c.category === certTab);

  const copyText = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement('textarea');
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Hi Bharat,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="w-full">
      {/* (04) Soft Pastel Lavender Pearl Certifications Band */}
      <section
        id="certifications"
        className="scroll-mt-16 w-full bg-[#F5F0F7] text-[#2A2030] py-16 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 xl:px-20 border-t border-[#E5DAE9]"
      >
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#665672] mb-3 sm:mb-4">
                <span className="text-[#C85E37] font-semibold">(04)</span> · CERTIFICATIONS
              </p>
              <h2 className="font-serif text-[32px] sm:text-5xl lg:text-[54px] leading-[1.08] text-[#2A2030]">
                Verified <span className="italic font-light text-[#C85E37]">credentials</span>{' '}
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#7A56A6] align-middle ml-1">
                  ({visibleCerts.length})
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap xl:flex-nowrap gap-1 p-1.5 rounded-2xl sm:rounded-full bg-white border border-[#E2D6E8] shadow-sm w-full lg:w-auto lg:shrink-0">
              {certTabs.map((tab) => {
                const active = certTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setCertTab(tab)}
                    className={`relative isolate whitespace-nowrap px-3 sm:px-3.5 py-1.5 rounded-full font-mono text-[9.5px] sm:text-[10px] font-semibold tracking-[0.1em] sm:tracking-[0.12em] uppercase transition-colors ${
                      active ? 'text-white' : 'text-[#5C4E66] hover:text-[#2A2030]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pastelCertPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#7A56A6] shadow-sm z-0"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            <AnimatePresence mode="popLayout">
              {visibleCerts.map((c) => {
                const style = certStyle[c.color] || certStyle.orange;
                const Icon = style.icon || Award;
                return (
                  <motion.div
                    layout
                    key={`${c.title}-${c.issuer}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.24 }}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5DAE9] hover:border-[#C9B3D6] hover:-translate-y-1 shadow-[0_10px_28px_-20px_rgba(42,32,48,0.16)] transition-all flex flex-col justify-between min-h-[128px]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold ${style.pill}`}
                      >
                        <Icon className="w-3 h-3 shrink-0" />
                        {c.issuer}
                      </span>
                      <span className="font-mono text-[10px] text-[#7A6B85] shrink-0">
                        {c.date}
                      </span>
                    </div>
                    <p className="font-serif text-[19px] leading-snug text-[#2A2030]">{c.title}</p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* (05) Warm Pastel Peach-Apricot Contact Band & Light Footer */}
      <footer
        id="contact"
        className="scroll-mt-16 w-full text-[#241C18] pt-16 sm:pt-24 lg:pt-28 pb-10 px-5 sm:px-10 lg:px-16 xl:px-20 border-t border-[#ECD8CB]"
        style={{
          background:
            'linear-gradient(135deg, #FDEFE7 0%, #FAF4ED 52%, #EDF4F0 100%)',
        }}
      >
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 pb-12 sm:pb-16 border-b border-[#E5D3C7] items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#6D5F56] mb-4 sm:mb-5">
                <span className="text-[#C85E37] font-semibold">(05)</span> · CONTACT
              </p>
              <h2 className="font-serif text-[34px] sm:text-6xl xl:text-[66px] leading-[1.05] tracking-[-0.025em] text-[#241C18]">
                Let&apos;s build something{' '}
                <span className="italic font-light text-[#C85E37]">meaningful.</span>
              </h2>
              <p className="mt-5 sm:mt-6 text-[14.5px] sm:text-base leading-[1.7] text-[#5C4E45] max-w-md">
                Open to Full Stack Developer opportunities, freelance React &amp; Django projects,
                and engineering collaborations based in Pune or remote.
              </p>

              <div className="mt-7 sm:mt-9 space-y-3">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-white/90 border border-[#ECD8CB] flex items-center justify-between gap-2.5 sm:gap-4 shadow-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#FDECE4] text-[#C85E37] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A6B61]">
                        EMAIL
                      </span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-[13px] sm:text-base font-medium text-[#241C18] hover:text-[#C85E37] truncate block transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyText(profile.email, 'email')}
                    aria-label="Copy email"
                    className="font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] px-2.5 sm:px-3 py-1.5 rounded-full bg-[#FBF4EE] border border-[#E5CEBF] hover:bg-[#C85E37] hover:text-white inline-flex items-center gap-1 sm:gap-1.5 shrink-0 transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3 h-3" /> COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> COPY
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-white/90 border border-[#ECD8CB] flex items-center justify-between gap-2.5 sm:gap-4 shadow-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#E5F2EC] text-[#2F7A5D] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A6B61]">
                        PHONE
                      </span>
                      <a
                        href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                        className="text-[13px] sm:text-base font-medium text-[#241C18] hover:text-[#2F7A5D] transition-colors"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyText(profile.phone, 'phone')}
                    aria-label="Copy phone"
                    className="font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] px-2.5 sm:px-3 py-1.5 rounded-full bg-[#FBF4EE] border border-[#E5CEBF] hover:bg-[#C85E37] hover:text-white inline-flex items-center gap-1 sm:gap-1.5 shrink-0 transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3 h-3" /> COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> COPY
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-white/90 border border-[#ECD8CB] flex items-center gap-3 shadow-sm">
                  <span className="h-10 w-10 rounded-xl bg-[#EFE9F7] text-[#6A4C93] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A6B61]">
                      LOCATION
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[#241C18]">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#E5D3C7] hover:border-[#C85E37] hover:text-[#C85E37] font-mono text-xs font-semibold tracking-[0.12em] uppercase shadow-sm transition-colors"
                >
                  LINKEDIN <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#E5D3C7] hover:border-[#2F7A5D] hover:text-[#2F7A5D] font-mono text-xs font-semibold tracking-[0.12em] uppercase shadow-sm transition-colors"
                >
                  GITHUB <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Crisp White Editorial Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-6 p-5 sm:p-8 lg:p-10 rounded-3xl bg-white border border-[#ECD8CB] shadow-[0_22px_52px_-28px_rgba(200,94,55,0.18)] space-y-5"
            >
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#241C18]">
                  Send a Quick Note
                </h3>
                <p className="text-xs sm:text-sm text-[#6D5F56] mt-1">
                  Opens your email client pre-addressed to {profile.email}.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pastel-name"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6D5F56] mb-1.5"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="pastel-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Rohan Patil"
                    className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E7D8CD] text-sm text-[#241C18] placeholder:text-[#A09084] focus:outline-none focus:bg-white focus:border-[#C85E37] focus:ring-4 focus:ring-[#FDECE4] transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pastel-email"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6D5F56] mb-1.5"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="pastel-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="rohan@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E7D8CD] text-sm text-[#241C18] placeholder:text-[#A09084] focus:outline-none focus:bg-white focus:border-[#C85E37] focus:ring-4 focus:ring-[#FDECE4] transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="pastel-msg"
                  className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6D5F56] mb-1.5"
                >
                  MESSAGE
                </label>
                <textarea
                  id="pastel-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about the opportunity or project..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E7D8CD] text-sm text-[#241C18] placeholder:text-[#A09084] focus:outline-none focus:bg-white focus:border-[#C85E37] focus:ring-4 focus:ring-[#FDECE4] resize-none transition-all"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C85E37] hover:bg-[#AD4B28] text-white font-mono text-xs font-semibold tracking-[0.14em] uppercase shadow-md shadow-[#C85E37]/25 hover:-translate-y-0.5 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  SEND MESSAGE
                </button>
                {submitted && (
                  <span className="font-mono text-xs font-semibold text-[#2F7A5D] bg-[#E5F2EC] px-3 py-1.5 rounded-full">
                    Opening email client...
                  </span>
                )}
              </div>
            </form>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6D5F56]">
            <p>© {new Date().getFullYear()} {profile.name} · PUNE, INDIA</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-[#C85E37] hover:text-[#241C18] font-semibold transition-colors"
            >
              BACK TO TOP <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
