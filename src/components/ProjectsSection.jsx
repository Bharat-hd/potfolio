import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  X,
  Layers,
  LayoutGrid,
  List,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { renderProjectPreview } from './LivePreviews';

const filters = [
  { id: 'All', label: 'ALL' },
  { id: 'AI & ML', label: 'AI & ML' },
  { id: 'Analytics', label: 'ANALYTICS' },
  { id: 'CRM & SRS', label: 'CRM & SRS' },
];

const cardThemes = {
  'teim-crm': {
    headerBg: 'bg-gradient-to-br from-[#E6F4EC] via-[#FBFDFC] to-[#F3EDF9]',
    border: 'border-[#CFE4D8] hover:border-[#8EC4AD]',
    pill: 'bg-[#E5F2EC] text-[#265D46]',
    num: 'text-[#2F7A5D]',
    tagLabel: 'AI & ML · MULTI-BRANCH CRM',
  },
  're-dashboard': {
    headerBg: 'bg-gradient-to-br from-[#FBF3E0] via-[#FFFDF7] to-[#E6F4EC]',
    border: 'border-[#EAD9B2] hover:border-[#D4B06A]',
    pill: 'bg-[#FBF3E0] text-[#8A5B10]',
    num: 'text-[#B57B1F]',
    tagLabel: 'WIND & SOLAR · PREDICTIVE ML',
  },
  'meda-dashboard': {
    headerBg: 'bg-gradient-to-br from-[#FDEFE7] via-[#FBFDFC] to-[#E7F3EE]',
    border: 'border-[#D9E7DF] hover:border-[#DFB29C]',
    pill: 'bg-[#FDECE4] text-[#9E4524]',
    num: 'text-[#C85E37]',
    tagLabel: 'LIVE TELEMETRY',
  },
  'nnit-crm': {
    headerBg: 'bg-gradient-to-br from-[#F3EDF9] via-[#FCFAFE] to-[#FDEFE7]',
    border: 'border-[#DFD5E9] hover:border-[#BFA4D6]',
    pill: 'bg-[#EFE9F7] text-[#553B7A]',
    num: 'text-[#7A56A6]',
    tagLabel: 'CRM · 5 ENTITIES',
  },
  'imc-crm': {
    headerBg: 'bg-gradient-to-br from-[#FDEFE4] via-[#FFFCF9] to-[#F6ECE4]',
    border: 'border-[#EAD6C7] hover:border-[#DDA98B]',
    pill: 'bg-[#FDECE4] text-[#9E4524]',
    num: 'text-[#C85E37]',
    tagLabel: 'SRS V1.0 · MVC',
  },
};

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('gallery'); // 'gallery' | 'list'
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (p) =>
            p.category === activeFilter ||
            (Array.isArray(p.filterCategories) && p.filterCategories.includes(activeFilter))
        );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  const currentIdx = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const goProject = (dir) => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + dir + projects.length) % projects.length;
    setSelectedProject(projects[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 w-full bg-[#EBF2EE] text-[#1F3128] py-16 sm:py-24 px-5 sm:px-10 lg:px-16 xl:px-20 border-t border-[#D6E4DC] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-14 right-[-6rem] h-72 w-72 rounded-full bg-[#FDECE4]/70 blur-[90px]" />
      <div className="pointer-events-none absolute bottom-10 left-[-6rem] h-72 w-72 rounded-full bg-[#EFE9F7]/70 blur-[90px]" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto">
        {/* Compact Header + Filter Pills + View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#4B6357] mb-3">
              <span className="text-[#C85E37] font-semibold">(03)</span> · SELECTED PROJECTS
            </p>
            <h2 className="font-serif text-[34px] sm:text-[48px] lg:text-[54px] leading-[1.05] tracking-[-0.025em] text-[#1F3128]">
              Things I&apos;ve <span className="italic font-light text-[#C85E37]">built</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2.5">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-white/95 border border-[#D4E2DA] shadow-sm">
              {filters.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setActiveFilter(f.id)}
                    className={`relative isolate whitespace-nowrap px-2.5 sm:px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] transition-colors ${
                      isActive ? 'text-white' : 'text-[#445C50] hover:text-[#1F3128]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pastelProjectFilter"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#C85E37] shadow-sm z-0"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-white/95 border border-[#D4E2DA] shadow-sm">
              <button
                onClick={() => setViewMode('gallery')}
                aria-label="Gallery view"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-all ${
                  viewMode === 'gallery'
                    ? 'bg-[#2F7A5D] text-white'
                    : 'text-[#445C50] hover:text-[#1F3128]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cards</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-all ${
                  viewMode === 'list'
                    ? 'bg-[#2F7A5D] text-white'
                    : 'text-[#445C50] hover:text-[#1F3128]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3-COLUMN EQUAL-HEIGHT CARDS */}
        {viewMode === 'gallery' ? (
          <motion.div
            layout
            className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => {
                const theme = cardThemes[project.id] || cardThemes['meda-dashboard'];
                const numStr = `0${projects.findIndex((p) => p.id === project.id) + 1}`;
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className={`group flex flex-col h-full rounded-2xl bg-white border ${theme.border} shadow-[0_10px_30px_-20px_rgba(31,49,40,0.14)] hover:shadow-[0_18px_40px_-20px_rgba(200,94,55,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C85E37]`}
                  >
                    {/* Compact Interactive Preview Header */}
                    <div className={`p-3.5 ${theme.headerBg} border-b border-[#E6EFEA]`}>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`font-serif italic text-lg font-medium ${theme.num}`}>
                            {numStr}
                          </span>
                          <span className="font-mono text-[9.5px] font-bold tracking-[0.12em] uppercase text-[#566B60] truncate">
                            {theme.tagLabel}
                          </span>
                        </div>
                        <span className="h-7 w-7 rounded-full bg-white border border-[#E5DDD5] text-[#C85E37] group-hover:bg-[#C85E37] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {renderProjectPreview(project.previewType, true)}
                    </div>

                    {/* Compact Body */}
                    <div className="p-4 sm:p-5 flex flex-col flex-1">
                      <h3 className="font-serif text-[20px] sm:text-[21px] leading-[1.2] text-[#1F3128] group-hover:text-[#C85E37] transition-colors">
                        {project.shortTitle || project.title}
                      </h3>

                      <p className="mt-1.5 text-[13px] leading-[1.58] text-[#4E6358] line-clamp-2 mb-4">
                        {project.tagline}
                      </p>

                      <div className="mt-auto pt-3 border-t border-[#E6EFEA] flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1 min-w-0">
                          {project.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-semibold whitespace-nowrap ${theme.pill}`}
                            >
                              {t === 'Django REST Framework' ? 'DRF' : t}
                            </span>
                          ))}
                          {project.tech.length > 3 && (
                            <span className="px-1.5 py-0.5 rounded-full font-mono text-[9.5px] font-semibold bg-[#F3F7F5] text-[#4E6358]">
                              +{project.tech.length - 3}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[9.5px] font-semibold text-[#5A7065] whitespace-nowrap shrink-0">
                          {project.period.replace(' – Present', '+')}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Compact Index View */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white border border-[#D4E2DA] shadow-sm overflow-hidden divide-y divide-[#E4EFE8]"
          >
            {filtered.map((project) => {
              const theme = cardThemes[project.id] || cardThemes['meda-dashboard'];
              const numStr = `0${projects.findIndex((p) => p.id === project.id) + 1}`;
              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="group p-4 sm:p-5 grid lg:grid-cols-12 gap-3 items-center hover:bg-[#F7FBF8] transition-colors cursor-pointer"
                >
                  <div className="lg:col-span-1">
                    <span className={`font-serif italic text-xl font-medium ${theme.num}`}>
                      {numStr}
                    </span>
                  </div>
                  <div className="lg:col-span-5">
                    <h3 className="font-serif text-lg sm:text-xl text-[#1F3128] group-hover:text-[#C85E37] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#4E6358] mt-0.5 line-clamp-1">{project.tagline}</p>
                  </div>
                  <div className="lg:col-span-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold ${theme.pill}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="lg:col-span-2 flex items-center lg:justify-end gap-2.5">
                    <span className="font-mono text-[10px] font-semibold text-[#5A7065] whitespace-nowrap">
                      {project.period}
                    </span>
                    <span className="h-8 w-8 rounded-full bg-[#FBF4EE] border border-[#EBD6C8] text-[#C85E37] group-hover:bg-[#C85E37] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Full Case Study Slide-Over Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#241C18]/30 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="pastel-modal-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl h-full overflow-y-auto bg-[#FBF7F2] text-[#241C18] border-l border-[#E7DAD0] p-5 sm:p-10 shadow-2xl flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E7DAD0]">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FDECE4] text-[#9E4524] font-mono text-[10px] font-semibold tracking-[0.14em] uppercase">
                    0{currentIdx + 1} / 0{projects.length} · {selectedProject.category} ·{' '}
                    {selectedProject.period}
                  </span>
                  <h3
                    id="pastel-modal-title"
                    className="font-serif text-2xl sm:text-4xl text-[#241C18] mt-3 leading-tight"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="h-10 w-10 rounded-full bg-white border border-[#E5D5C8] hover:bg-[#C85E37] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="my-6">{renderProjectPreview(selectedProject.previewType, false)}</div>

              <p className="text-[15px] leading-[1.7] text-[#4A3F38] mb-6">
                {selectedProject.summary}
              </p>

              <div className="p-5 rounded-2xl bg-white border border-[#EAE0D7] mb-6">
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C85E37] mb-3 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5" /> KEY HIGHLIGHTS
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.impact.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#241C18]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C85E37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h4 className="font-serif text-2xl text-[#241C18] mb-3">Key Features</h4>
              <ul className="space-y-2.5 mb-7">
                {selectedProject.details.map((line, i) => {
                  const colonIdx = line.indexOf(':');
                  const hasLabel = colonIdx > 0 && colonIdx < 36;
                  return (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#4A3F38] leading-relaxed"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C85E37] mt-2 shrink-0" />
                      <span>
                        {hasLabel ? (
                          <>
                            <strong className="font-semibold text-[#241C18]">
                              {line.slice(0, colonIdx + 1)}
                            </strong>
                            {line.slice(colonIdx + 1)}
                          </>
                        ) : (
                          line
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {selectedProject.techGroups ? (
                <div className="pt-5 border-t border-[#E7DAD0] mb-8">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C85E37] mb-3">
                    LANGUAGES &amp; TECH STACK
                  </h4>
                  <div className="rounded-2xl bg-white border border-[#EAE0D7] divide-y divide-[#F0E6DD] overflow-hidden">
                    {selectedProject.techGroups.map((group) => (
                      <div
                        key={group.label}
                        className="px-4 py-3 grid sm:grid-cols-12 gap-2 items-start"
                      >
                        <span className="sm:col-span-4 font-mono text-[10px] font-bold uppercase tracking-wider text-[#6D5F56] pt-1">
                          {group.label}
                        </span>
                        <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="px-2.5 py-0.5 rounded-full font-mono text-[10.5px] bg-[#FBF4EE] border border-[#E7DAD0] text-[#241C18]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="pt-5 border-t border-[#E7DAD0] flex flex-wrap gap-2 mb-8">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full font-mono text-[11px] bg-white border border-[#E7DAD0] text-[#241C18]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto pt-5 border-t border-[#E7DAD0] flex items-center justify-between gap-2.5 sm:gap-3">
                <button
                  onClick={() => goProject(-1)}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-white border border-[#E5D5C8] hover:border-[#C85E37] hover:text-[#C85E37] font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5 shrink-0" /> Previous
                </button>
                <button
                  onClick={() => goProject(1)}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-[#C85E37] hover:bg-[#AD4B28] text-white font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  Next Project <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
