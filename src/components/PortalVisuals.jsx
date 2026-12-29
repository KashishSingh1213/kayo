import { motion } from 'framer-motion';

export function RadialRing({
  value = 68,
  size = 112,
  stroke = 9,
  color = '#1E847A',
  trackColor = 'rgba(255,255,255,0.16)',
  label = '',
  sublabel = '',
  textClass = 'text-white',
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span
          className={`font-bold ${
            size <= 54 ? 'text-[11px]' : size <= 76 ? 'text-sm' : 'text-xl'
          } ${textClass}`}
        >
          {label || `${value}%`}
        </span>
        {sublabel && (
          <span className={`mt-1 text-[9px] font-semibold uppercase tracking-wider opacity-75 ${textClass}`}>
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

export function CostDonutChart({ data = [], size = 168, stroke = 20 }) {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const segments = data.reduce((acc, item) => {
    const startOffset = acc.length > 0 ? acc[acc.length - 1].endOffset : 0;
    const pct = item.value / total;
    const dash = pct * circumference;
    acc.push({ ...item, pct, dash, startOffset, endOffset: startOffset + dash });
    return acc;
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {segments.map((item, idx) => (
          <motion.circle
            key={item.label}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={item.color}
            strokeWidth={stroke}
            strokeDasharray={`${item.dash} ${circumference}`}
            strokeDashoffset={-item.startOffset}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 * idx, duration: 0.55 }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">Indicative</span>
        <span className="text-base font-bold text-ink">
          ₹{Math.round(total / 1000)}k
        </span>
      </div>
    </div>
  );
}

export function RevealCard({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
        checked ? 'bg-brand-800' : 'bg-slate-200'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
        className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm ${
          checked ? 'ml-5.5' : 'ml-0.5'
        }`}
      />
    </button>
  );
}
