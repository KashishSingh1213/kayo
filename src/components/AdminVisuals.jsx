import { motion } from 'framer-motion';

export function MiniSparkline({ data = [], color = '#0F4742', height = 34, width = 88 }) {
  if (data.length < 2) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - 4 - ((v - min) / span) * (height - 8);
    return [x, y];
  });
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

  return (
    <svg width={width} height={height} className="overflow-visible">
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3" fill={color} />
    </svg>
  );
}

export function AreaTrendChart({ data = [] }) {
  const width = 540;
  const height = 210;
  const padX = 28;
  const padY = 20;
  const max = Math.max(...data.map((d) => d.enquiries), 1) * 1.15;

  const toPt = (val, i) => {
    const x = padX + (i / (data.length - 1)) * (width - padX * 2);
    const y = height - padY - (val / max) * (height - padY * 2);
    return [x, y];
  };

  const enqPts = data.map((d, i) => toPt(d.enquiries, i));
  const convPts = data.map((d, i) => toPt(d.converted, i));

  const lineD = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const areaD = (pts) =>
    `${lineD(pts)} L ${pts[pts.length - 1][0].toFixed(1)} ${(height - padY).toFixed(1)} L ${pts[0][0].toFixed(1)} ${(height - padY).toFixed(1)} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-52 w-full min-w-[360px]">
        <defs>
          <linearGradient id="enqGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F4742" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0F4742" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0.25, 0.5, 0.75, 1].map((g) => {
          const y = height - padY - g * (height - padY * 2);
          return <line key={g} x1={padX} x2={width - padX} y1={y} y2={y} stroke="#E1EAE8" strokeDasharray="4 4" />;
        })}

        {/* Areas */}
        <motion.path d={areaD(enqPts)} fill="url(#enqGrad)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }} />
        <motion.path d={areaD(convPts)} fill="url(#convGrad)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }} />

        {/* Lines */}
        <motion.path
          d={lineD(enqPts)}
          fill="none"
          stroke="#0B332F"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={lineD(convPts)}
          fill="none"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Points & X Labels */}
        {data.map((d, i) => (
          <g key={d.label}>
            <circle cx={enqPts[i][0]} cy={enqPts[i][1]} r="4" fill="#fff" stroke="#0B332F" strokeWidth="2.2" />
            <circle cx={convPts[i][0]} cy={convPts[i][1]} r="3.5" fill="#fff" stroke="#10B981" strokeWidth="2" />
            <text
              x={enqPts[i][0]}
              y={height - 4}
              textAnchor="middle"
              className="fill-[#48605D] text-[11px] font-medium"
            >
              {d.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HorizontalBars({ items = [] }) {
  const max = Math.max(...items.map((x) => x.count), 1);
  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => (
        <div key={item.label}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-semibold text-ink">{item.label}</span>
            <span className="font-bold text-brand-900">{item.count}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(item.count / max) * 100}%` }}
              transition={{ duration: 0.8, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{ backgroundColor: item.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminBadge({ children, variant = 'teal' }) {
  const map = {
    teal: 'bg-brand-50 text-brand-900 border-brand-100',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    amber: 'bg-accent-soft text-[#7C4B12] border-amber-200',
    sky: 'bg-sky-50 text-sky-800 border-sky-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
    red: 'bg-red-50 text-red-700 border-red-200',
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${map[variant] || map.slate}`}>
      {children}
    </span>
  );
}
