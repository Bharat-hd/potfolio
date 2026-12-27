import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Calendar,
  Camera,
  Volume2,
  FileText,
  Check,
  Activity,
  Share2,
  Sparkles,
  ScanText,
  TrendingUp,
  Wrench,
  Sun,
  Wind,
  Gauge,
  FileSpreadsheet,
} from 'lucide-react';

/* 1. Pastel Live Telemetry Chart for MEDA Dashboard */
export function TelemetryPreview({ compact = false }) {
  const [metric, setMetric] = useState('load');
  const [points, setPoints] = useState([46, 58, 52, 70, 64, 80, 72, 86, 80, 92]);

  useEffect(() => {
    const id = setInterval(() => {
      setPoints((prev) => {
        const base = metric === 'load' ? 68 : metric === 'solar' ? 56 : 74;
        const next = Math.max(
          25,
          Math.min(95, Math.round(prev[prev.length - 1] * 0.55 + base * 0.45 + (Math.random() * 20 - 10)))
        );
        return [...prev.slice(1), next];
      });
    }, 1700);
    return () => clearInterval(id);
  }, [metric]);

  const config = {
    load: {
      stroke: '#C85E37',
      fill: '#E59B7E',
      label: 'Load',
      unit: 'MW',
      val: (18400 + points[points.length - 1] * 14).toLocaleString(),
      peak: '19,820 MW',
    },
    solar: {
      stroke: '#B57B1F',
      fill: '#E8C178',
      label: 'Solar',
      unit: '%',
      val: (points[points.length - 1] * 0.58).toFixed(1),
      peak: '54.8 %',
    },
    freq: {
      stroke: '#2F7A5D',
      fill: '#8EC4AD',
      label: 'Freq',
      unit: 'Hz',
      val: (49.85 + points[points.length - 1] * 0.0025).toFixed(2),
      peak: '50.08 Hz',
    },
  };
  const active = config[metric];

  const w = 360;
  const h = compact ? 74 : 124;
  const step = w / (points.length - 1);
  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${h - (p / 100) * (h - 14) - 6}`)
    .join(' ');
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`${compact ? 'p-3.5 h-[168px]' : 'p-5 sm:p-6'} rounded-xl bg-white border border-[#E7DAD0] w-full flex flex-col justify-between shadow-sm`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[#C85E37] animate-pulse shrink-0" />
          <span className="font-mono text-[10px] font-bold text-[#241C18] tabular-nums truncate">
            {active.val} {active.unit}
          </span>
        </div>
        <div className="flex items-center gap-0.5 bg-[#FBF4EE] p-0.5 rounded-full border border-[#ECD8CB]">
          {[
            { id: 'load', label: 'Load' },
            { id: 'solar', label: 'Solar' },
            { id: 'freq', label: 'Hz' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setMetric(tab.id)}
              className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-semibold transition-all ${
                metric === tab.id ? 'bg-[#C85E37] text-white' : 'text-[#6D5F56] hover:text-[#241C18]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-3 gap-2.5 my-4">
          <div className="p-3 rounded-xl bg-[#FDEFE7]">
            <span className="font-mono text-[10px] uppercase text-[#7A5E4E]">Current</span>
            <div className="font-serif text-lg text-[#241C18] tabular-nums">
              {active.val} <span className="text-[11px] font-mono">{active.unit}</span>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#E8F3EE]">
            <span className="font-mono text-[10px] uppercase text-[#436858]">Peak</span>
            <div className="font-serif text-lg text-[#265D46] tabular-nums">{active.peak}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#F2EDF8]">
            <span className="font-mono text-[10px] uppercase text-[#644B86]">Source</span>
            <div className="flex items-center gap-1 font-serif text-base text-[#483266]">
              <Activity className="w-3.5 h-3.5 text-[#7A56A6]" /> MSLDC
            </div>
          </div>
        </div>
      )}

      <svg viewBox={`0 0 ${w} ${h}`} className={`w-full ${compact ? 'h-[92px]' : 'h-32'} overflow-visible`}>
        <defs>
          <linearGradient id={`pastel-grad-${metric}-${compact}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={active.fill} stopOpacity="0.34" />
            <stop offset="100%" stopColor={active.fill} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#pastel-grad-${metric}-${compact})`} />
        <path d={path} fill="none" stroke={active.stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle
          cx={w}
          cy={h - (points[points.length - 1] / 100) * (h - 14) - 6}
          r="4.5"
          fill={active.stroke}
          stroke="#fff"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

/* 2. Pastel CRM Pipeline Stepper for NNIT Smart Parking */
export function WorkflowPreview({ compact = false }) {
  const steps = [
    { name: 'Lead', note: 'Inbound inquiry captured & assigned.' },
    { name: 'Quote', note: 'Catalog pricing & quotation PDF.' },
    { name: 'Approve', note: 'Design workflow signed off.' },
    { name: 'AMC', note: 'Maintenance schedules automated.' },
    { name: 'Invoice', note: 'GST invoice with RBAC tracking.' },
  ];
  const [activeStep, setActiveStep] = useState(2);

  useEffect(() => {
    const id = setInterval(() => setActiveStep((p) => (p + 1) % steps.length), 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`${compact ? 'p-3.5 h-[168px]' : 'p-5 sm:p-6'} rounded-xl bg-white border border-[#E5DAE9] w-full flex flex-col justify-between shadow-sm`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6A4C93]">
          CRM Pipeline
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#E5F2EC] text-[#265D46]">
          <FileText className="w-2.5 h-2.5" /> PDF
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1.5 my-1">
        {steps.map((step, idx) => {
          const isDone = idx < activeStep;
          const isCurrent = idx === activeStep;
          return (
            <button key={step.name} onClick={() => setActiveStep(idx)} className="flex flex-col items-center gap-1">
              <motion.span
                animate={{ scale: isCurrent ? 1.1 : 1 }}
                className={`${compact ? 'h-8 w-8 text-[10px]' : 'h-10 w-10 text-xs'} rounded-full flex items-center justify-center font-mono font-bold border transition-colors ${
                  isDone
                    ? 'bg-[#6DB193] border-[#6DB193] text-white'
                    : isCurrent
                    ? 'bg-[#7A56A6] border-[#7A56A6] text-white shadow-sm'
                    : 'bg-[#F5F0F7] border-[#DFD2E8] text-[#665672]'
                }`}
              >
                {isDone ? <Check className="w-3.5 h-3.5" /> : `0${idx + 1}`}
              </motion.span>
              <span className={`font-mono text-[8.5px] sm:text-[9px] font-semibold truncate max-w-full ${isCurrent ? 'text-[#483266]' : 'text-[#7A6B85]'}`}>
                {step.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className={`${compact ? 'px-2.5 py-2' : 'p-3.5'} rounded-lg bg-[#F5F0F7] border border-[#E5DAE9] flex items-center justify-between gap-2`}>
        <p className={`${compact ? 'text-[11px] truncate' : 'text-sm'} font-medium text-[#241C18]`}>
          <strong className="text-[#7A56A6]">{steps[activeStep].name}:</strong> {steps[activeStep].note}
        </p>
        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-white text-[#6A4C93] shrink-0">
          RBAC
        </span>
      </div>
    </div>
  );
}

/* 3. Pastel Multi-Module Architecture Map for IMC CRM SRS */
export function ModulesPreview({ compact = false }) {
  const mods = [
    { icon: Users, label: 'Clients', detail: 'Profiles, dashboards & history.' },
    { icon: Calendar, label: 'Studio', detail: 'Slot booking & status checks.' },
    { icon: Share2, label: 'Events', detail: 'Packages, staff & payments.' },
    { icon: Camera, label: 'Photo', detail: 'Photography workflows & specs.' },
    { icon: Volume2, label: 'Sound', detail: 'System inventory & crew tasks.' },
  ];
  const [selected, setSelected] = useState(0);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`${compact ? 'p-3.5 h-[168px]' : 'p-5 sm:p-6'} rounded-xl bg-white border border-[#ECD8CB] w-full flex flex-col justify-between shadow-sm`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C85E37]">
          5 Core Modules
        </span>
        <span className="font-mono text-[9.5px] font-semibold text-[#7A6B61]">SRS V1.0</span>
      </div>

      <div className="grid grid-cols-5 gap-1.5 my-1">
        {mods.map((m, i) => {
          const Icon = m.icon;
          const active = i === selected;
          return (
            <button
              key={m.label}
              onClick={() => setSelected(i)}
              className={`flex flex-col items-center justify-center ${compact ? 'py-2' : 'py-3'} px-0.5 rounded-lg border transition-all ${
                active
                  ? 'bg-[#C85E37] border-[#C85E37] text-white'
                  : 'bg-[#FBF4EE] border-[#ECD8CB] text-[#4A3F38] hover:border-[#C85E37]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 mb-1" />
              <span className="font-mono text-[9px] font-semibold truncate max-w-full">{m.label}</span>
            </button>
          );
        })}
      </div>

      <div className={`${compact ? 'px-2.5 py-2' : 'p-3.5'} rounded-lg bg-[#FDEFE7] border border-[#F0D6C6] flex items-center justify-between gap-2`}>
        <p className={`${compact ? 'text-[11px] truncate' : 'text-sm'} font-medium text-[#241C18]`}>
          <strong className="text-[#C85E37]">{mods[selected].label}:</strong> {mods[selected].detail}
        </p>
        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-white text-[#265D46] shrink-0">
          MVC
        </span>
      </div>
    </div>
  );
}

/* 4. Pastel AI + ML Operations Preview for TEIM CRM */
export function AiCrmPreview({ compact = false }) {
  const tabs = [
    {
      id: 'ml',
      label: 'ML',
      icon: TrendingUp,
      title: 'ML Predictions',
      badge: 'Nightly Refresh',
      summary: 'Logistic Regression, K-Means, FP-Growth & XGBoost',
      metrics: [
        { k: 'Lead Conv.', v: '78%', pct: 78, bar: 'bg-[#2F7A5D]' },
        { k: 'Retention', v: '91%', pct: 91, bar: 'bg-[#4E9679]' },
        { k: 'Upsell Fit', v: '66%', pct: 66, bar: 'bg-[#C85E37]' },
      ],
    },
    {
      id: 'amc',
      label: 'AMC',
      icon: Wrench,
      title: 'AMC & Field Ops',
      badge: 'Celery Daily',
      summary: 'Automated expiry checks, service visits & dispatch',
      metrics: [
        { k: 'Reminders', v: 'Auto', pct: 88, bar: 'bg-[#2F7A5D]' },
        { k: 'Visits Gen.', v: '24/7', pct: 74, bar: 'bg-[#7A56A6]' },
        { k: 'Stock Sync', v: 'Live', pct: 95, bar: 'bg-[#C85E37]' },
      ],
    },
    {
      id: 'ocr',
      label: 'OCR',
      icon: ScanText,
      title: 'Visiting Card OCR',
      badge: 'Tesseract',
      summary: 'Image/PDF card → structured lead fields auto-filled',
      metrics: [
        { k: 'Name', v: 'Parsed', pct: 94, bar: 'bg-[#2F7A5D]' },
        { k: 'Phone', v: 'Parsed', pct: 90, bar: 'bg-[#4E9679]' },
        { k: 'Email', v: 'Parsed', pct: 86, bar: 'bg-[#7A56A6]' },
      ],
    },
    {
      id: 'ai',
      label: 'AI',
      icon: Sparkles,
      title: 'Gemini AI Chatbot',
      badge: 'Gemini API',
      summary: 'Instant CRM queries, renewals & follow-up summaries',
      metrics: [
        { k: 'Context', v: 'CRM DB', pct: 89, bar: 'bg-[#7A56A6]' },
        { k: 'Invoices', v: 'PDF', pct: 84, bar: 'bg-[#2F7A5D]' },
        { k: 'Alerts', v: 'Email', pct: 79, bar: 'bg-[#C85E37]' },
      ],
    },
  ];
  const [activeId, setActiveId] = useState('ml');
  const active = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`${compact ? 'p-3.5 h-[168px]' : 'p-5 sm:p-6'} rounded-xl bg-white border border-[#D4E6DC] w-full flex flex-col justify-between shadow-sm`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[#2F7A5D] animate-pulse shrink-0" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#265D46] truncate">
            {active.title}
          </span>
        </div>
        <div className="flex items-center gap-0.5 bg-[#EFF7F2] p-0.5 rounded-full border border-[#CFE4D8] shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[9px] font-semibold transition-all ${
                  isSelected
                    ? 'bg-[#2F7A5D] text-white'
                    : 'text-[#4A685A] hover:text-[#1F3128]'
                }`}
              >
                {!compact && <Icon className="w-2.5 h-2.5" />}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`${compact ? 'space-y-1.5 my-1' : 'space-y-2.5 my-4'}`}>
        {active.metrics.map((m) => (
          <div key={m.k} className="flex items-center gap-2.5">
            <span className="w-[70px] sm:w-[76px] shrink-0 font-mono text-[9.5px] font-semibold text-[#4E6358] truncate">
              {m.k}
            </span>
            <div className="flex-1 min-w-0 h-2 rounded-full bg-[#EFF5F1] overflow-hidden">
              <motion.div
                key={`${activeId}-${m.k}`}
                initial={{ width: 0 }}
                animate={{ width: `${m.pct}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className={`h-full rounded-full ${m.bar}`}
              />
            </div>
            <span className="w-[46px] shrink-0 text-right font-mono text-[9.5px] font-bold text-[#1F3128] tabular-nums whitespace-nowrap">
              {m.v}
            </span>
          </div>
        ))}
      </div>

      <div className={`${compact ? 'px-2.5 py-1.5' : 'p-3.5'} rounded-lg bg-[#EFF7F2] border border-[#D4E6DC] flex items-center justify-between gap-2`}>
        <p className={`${compact ? 'text-[10.5px] truncate' : 'text-sm'} font-medium text-[#1F3128]`}>
          {active.summary}
        </p>
        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-white text-[#265D46] shrink-0">
          {active.badge}
        </span>
      </div>
    </div>
  );
}

/* 5. Pastel Renewable Energy & Predictive Maintenance Preview for RE-Dashboard */
export function RenewablePreview({ compact = false }) {
  const tabs = [
    {
      id: 'kpi',
      label: 'KPI',
      icon: Sun,
      title: 'Wind & Solar KPIs',
      badge: 'Live SCADA',
      summary: 'Generation (kWh), PLF, weather impact & plant availability',
      stats: [
        { k: 'PLF', v: '34.2%', pct: 72, bar: 'bg-[#B57B1F]' },
        { k: 'Grid Avail.', v: '98.4%', pct: 98, bar: 'bg-[#2F7A5D]' },
        { k: 'Machine', v: '96.1%', pct: 96, bar: 'bg-[#C85E37]' },
      ],
    },
    {
      id: 'oem',
      label: 'OEM',
      icon: Wind,
      title: 'Multi-OEM Ingestion',
      badge: 'Auto Excel',
      summary: 'Automated workbooks for Suzlon, Senvion, INOX & Solar',
      stats: [
        { k: 'Suzlon', v: 'Synced', pct: 94, bar: 'bg-[#2F7A5D]' },
        { k: 'Senvion', v: 'Synced', pct: 88, bar: 'bg-[#B57B1F]' },
        { k: 'INOX/Solar', v: 'Synced', pct: 91, bar: 'bg-[#7A56A6]' },
      ],
    },
    {
      id: 'pm',
      label: 'ML PM',
      icon: Gauge,
      title: 'Breakdown Intel',
      badge: 'XGBoost',
      summary: 'Recurrence risk, MTTR & time-to-next-failure forecast',
      stats: [
        { k: 'MTTR', v: '2.4 hrs', pct: 68, bar: 'bg-[#C85E37]' },
        { k: 'Risk Low', v: '84%', pct: 84, bar: 'bg-[#2F7A5D]' },
        { k: 'Model Fit', v: '92%', pct: 92, bar: 'bg-[#B57B1F]' },
      ],
    },
    {
      id: 'dsm',
      label: 'DSM',
      icon: FileSpreadsheet,
      title: 'DSM & Open Access',
      badge: 'PDF/XLSX',
      summary: 'Deviation settlement tracking & Open Access cost calc',
      stats: [
        { k: 'DSM Band', v: 'In Spec', pct: 89, bar: 'bg-[#2F7A5D]' },
        { k: 'OA Savings', v: 'Calc', pct: 79, bar: 'bg-[#B57B1F]' },
        { k: 'Alerts', v: 'SMTP', pct: 90, bar: 'bg-[#C85E37]' },
      ],
    },
  ];
  const [activeId, setActiveId] = useState('kpi');
  const active = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`${compact ? 'p-3.5 h-[168px]' : 'p-5 sm:p-6'} rounded-xl bg-white border border-[#EAD9B2] w-full flex flex-col justify-between shadow-sm`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[#B57B1F] animate-pulse shrink-0" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8A5B10] truncate">
            {active.title}
          </span>
        </div>
        <div className="flex items-center gap-0.5 bg-[#FBF3E0] p-0.5 rounded-full border border-[#EAD9B2] shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[9px] font-semibold transition-all ${
                  isSelected
                    ? 'bg-[#B57B1F] text-white'
                    : 'text-[#7C5A21] hover:text-[#241C18]'
                }`}
              >
                {!compact && <Icon className="w-2.5 h-2.5" />}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`${compact ? 'space-y-1.5 my-1' : 'space-y-2.5 my-4'}`}>
        {active.stats.map((m) => (
          <div key={m.k} className="flex items-center gap-2.5">
            <span className="w-[70px] sm:w-[76px] shrink-0 font-mono text-[9.5px] font-semibold text-[#5E523D] truncate">
              {m.k}
            </span>
            <div className="flex-1 min-w-0 h-2 rounded-full bg-[#FBF5E6] overflow-hidden">
              <motion.div
                key={`${activeId}-${m.k}`}
                initial={{ width: 0 }}
                animate={{ width: `${m.pct}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className={`h-full rounded-full ${m.bar}`}
              />
            </div>
            <span className="w-[46px] shrink-0 text-right font-mono text-[9.5px] font-bold text-[#241C18] tabular-nums whitespace-nowrap">
              {m.v}
            </span>
          </div>
        ))}
      </div>

      <div className={`${compact ? 'px-2.5 py-1.5' : 'p-3.5'} rounded-lg bg-[#FBF3E0] border border-[#EAD9B2] flex items-center justify-between gap-2`}>
        <p className={`${compact ? 'text-[10.5px] truncate' : 'text-sm'} font-medium text-[#241C18]`}>
          {active.summary}
        </p>
        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-white text-[#8A5B10] shrink-0">
          {active.badge}
        </span>
      </div>
    </div>
  );
}

export function renderProjectPreview(type, compact = false) {
  switch (type) {
    case 'aicrm':
      return <AiCrmPreview compact={compact} />;
    case 'renewable':
      return <RenewablePreview compact={compact} />;
    case 'telemetry':
      return <TelemetryPreview compact={compact} />;
    case 'workflow':
      return <WorkflowPreview compact={compact} />;
    case 'modules':
      return <ModulesPreview compact={compact} />;
    default:
      return null;
  }
}
