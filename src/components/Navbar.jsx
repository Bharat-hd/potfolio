import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';

const links = [
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certifications', label: 'CREDENTIALS' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [tone, setTone] = useState('hero'); // 'hero' | 'cream' | 'sage' | 'lavender' | 'peach'
  const [activeId, setActiveId] = useState('');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const updateTone = () => {
      const y = window.scrollY + 64;
      setShowTopBtn(window.scrollY > 520);

      const contactEl = document.getElementById('contact');
      const certsEl = document.getElementById('certifications');
      const projectsEl = document.getElementById('projects');
      const aboutEl = document.getElementById('about');

      if (contactEl && y >= contactEl.offsetTop) setTone('peach');
      else if (certsEl && y >= certsEl.offsetTop) setTone('lavender');
      else if (projectsEl && y >= projectsEl.offsetTop) setTone('sage');
      else if (aboutEl && y >= aboutEl.offsetTop) setTone('cream');
      else setTone('hero');

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (atBottom) {
        setActiveId('contact');
        return;
      }
      if (window.scrollY < 260) {
        setActiveId('');
        return;
      }
      const pos = window.scrollY + 180;
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveId(links[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', updateTone, { passive: true });
    updateTone();
    return () => window.removeEventListener('scroll', updateTone);
  }, []);

  const jump = (id) => {
    const wasOpen = mobileOpen;
    setMobileOpen(false);

    const scrollToTarget = () => {
      const el = document.getElementById(id);
      if (!el) return;
      const headerHeight = 64;
      const targetTop = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - headerHeight
      );
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
      // Update URL hash cleanly without triggering a jump/reload
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', `#${id}`);
      }
    };

    if (wasOpen) {
      window.setTimeout(scrollToTarget, 90);
    } else {
      scrollToTarget();
    }
  };

  const activeTone = mobileOpen ? 'cream' : tone;

  const styles = {
    hero: {
      bar: 'bg-transparent border-transparent text-[#FAF7F2]',
      dot: 'bg-[#FFE5D6]',
      link: 'text-[#FAF7F2]/85 hover:text-[#FAF7F2]',
      active: 'text-[#FFE5D6]',
    },
    cream: {
      bar: 'bg-[#FBF7F2] border-[#241C18]/10 text-[#241C18] shadow-[0_1px_12px_rgba(36,28,24,0.06)]',
      dot: 'bg-[#C85E37]',
      link: 'text-[#5C4E45] hover:text-[#C85E37]',
      active: 'text-[#C85E37]',
    },
    sage: {
      bar: 'bg-[#EBF2EE] border-[#2A4236]/12 text-[#1F3128] shadow-[0_1px_12px_rgba(31,49,40,0.06)]',
      dot: 'bg-[#C85E37]',
      link: 'text-[#445C50] hover:text-[#C85E37]',
      active: 'text-[#C85E37]',
    },
    lavender: {
      bar: 'bg-[#F5F0F7] border-[#3B2E45]/12 text-[#2A2030] shadow-[0_1px_12px_rgba(42,32,48,0.06)]',
      dot: 'bg-[#C85E37]',
      link: 'text-[#5C4E66] hover:text-[#C85E37]',
      active: 'text-[#C85E37]',
    },
    peach: {
      bar: 'bg-[#FDEFE7] border-[#241C18]/10 text-[#241C18] shadow-[0_1px_12px_rgba(36,28,24,0.06)]',
      dot: 'bg-[#C85E37]',
      link: 'text-[#5C4E45] hover:text-[#C85E37]',
      active: 'text-[#C85E37]',
    },
  }[activeTone];

  return (
    <>
      {/* Subtle Pastel Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#C85E37] via-[#F2A679] to-[#6DA38C]"
      />

      <header
        className={`fixed top-0 inset-x-0 z-40 w-full border-b transition-colors duration-300 ${styles.bar}`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 xl:px-20 h-16 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap"
          >
            <span className={`h-2 w-2 rounded-full transition-colors ${styles.dot}`} />
            <span className="font-serif text-[17px] sm:text-[18px] font-medium tracking-[-0.01em]">
              {profile.name}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
            {links.map((link) => {
              const isActive = activeId === link.id && tone !== 'hero';
              return (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => jump(link.id)}
                  className={`font-mono text-[10.5px] lg:text-[11px] font-medium tracking-[0.14em] lg:tracking-[0.15em] transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                    isActive ? styles.active : styles.link
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pastelNavDot"
                      className="h-1.5 w-1.5 rounded-full bg-[#C85E37]"
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="md:hidden h-10 w-10 -mr-1.5 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden overflow-hidden bg-[#FBF7F2] border-t border-[#241C18]/8 text-[#241C18] shadow-lg"
            >
              <div className="px-5 py-3 flex flex-col divide-y divide-[#241C18]/6">
                {links.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <button
                      type="button"
                      key={link.id}
                      onClick={() => jump(link.id)}
                      className={`w-full text-left py-3 px-2 font-mono text-[11.5px] font-medium tracking-[0.16em] flex items-center justify-between transition-colors cursor-pointer ${
                        isActive ? 'text-[#C85E37]' : 'text-[#4A3F38] hover:text-[#C85E37]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#C85E37]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Subtle Floating Back-to-Top Pastel Pill (hidden on phones so it never overlaps card text) */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="hidden md:flex fixed bottom-6 right-6 z-40 h-11 w-11 rounded-full bg-white/95 backdrop-blur-md border border-[#E5D3C8] text-[#C85E37] hover:bg-[#C85E37] hover:text-white shadow-[0_12px_28px_-10px_rgba(200,94,55,0.35)] items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
