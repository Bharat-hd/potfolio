import { motion } from 'framer-motion';

export default function SectionHeader({ number, label, title, highlight, subtitle, rightSlot }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.48 }}
      className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-8 mb-10 border-b border-slate-200/80"
    >
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2.5 mb-3">
          <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 rounded-md">
            {number}
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            {label}
          </span>
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-[-0.03em] text-slate-900">
          {title}{' '}
          {highlight && (
            <span className="font-serif italic font-normal text-blue-600">{highlight}</span>
          )}
        </h2>
      </div>

      {rightSlot ? (
        <div className="shrink-0">{rightSlot}</div>
      ) : (
        subtitle && (
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md lg:text-right">
            {subtitle}
          </p>
        )
      )}
    </motion.div>
  );
}
