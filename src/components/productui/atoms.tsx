/** Shared tiny UI atoms for Minchi product illustrations. */

export function StatCard({
  label,
  value,
  delta,
  accent = false,
  className = '',
}: {
  label: string;
  value: string;
  delta?: string;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border p-3.5 ${accent ? 'border-transparent bg-navy-800 text-white' : 'border-navy-100 bg-white'} ${className}`}
    >
      <p className={`text-[10px] font-medium uppercase tracking-wider ${accent ? 'text-navy-300' : 'text-navy-400'}`}>{label}</p>
      <p className="mt-1 font-display text-lg font-bold tracking-tight">{value}</p>
      {delta && (
        <p className={`mt-0.5 text-[10px] font-semibold ${accent ? 'text-brand-yellow' : 'text-emerald-500'}`}>{delta}</p>
      )}
    </div>
  );
}

export function MiniBarChart({ bars, delayBase = 0 }: { bars: number[]; delayBase?: number }) {
  return (
    <div className="flex h-full items-end gap-1.5">
      {bars.map((h, i) => (
        <div key={i} className="flex h-full flex-1 items-end">
          <div
            className={`w-full origin-bottom rounded-t-sm ${i === bars.length - 1 ? 'gradient-brand' : 'bg-navy-100'}`}
            style={{ height: `${h}%`, animation: `grow-bar 1s cubic-bezier(0.16,1,0.3,1) ${delayBase + i * 0.08}s both` }}
          />
        </div>
      ))}
    </div>
  );
}

export function ProgressRow({ label, pct, color = 'gradient-brand' }: { label: string; pct: number; color?: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[10px] font-medium text-navy-500">
        <span>{label}</span>
        <span className="font-semibold text-navy-700">{pct}%</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-navy-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${pct}%`, animation: 'row-in 0.8s cubic-bezier(0.16,1,0.3,1) 0.4s both', transformOrigin: 'left' }}
        />
      </div>
    </div>
  );
}

export function TxRow({
  name,
  meta,
  amount,
  negative = true,
  tag,
  highlight = false,
  className = '',
}: {
  name: string;
  meta: string;
  amount: string;
  negative?: boolean;
  tag: string;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${
        highlight ? 'border-brand-orange/40 bg-brand-orange/5' : 'border-navy-100 bg-white'
      } ${className}`}
    >
      <span className={`h-6 w-6 shrink-0 rounded-md ${negative ? 'bg-navy-50' : 'bg-brand-orange/10'}`} aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-semibold text-navy-800">{name}</p>
        <p className="truncate text-[10px] text-navy-400">{meta}</p>
      </div>
      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${tag === 'Matched' ? 'bg-emerald-50 text-emerald-600' : tag === 'Review' ? 'bg-amber-50 text-amber-600' : 'bg-navy-50 text-navy-500'}`}>
        {tag}
      </span>
      <span className={`shrink-0 text-[11px] font-bold tabular-nums ${negative ? 'text-navy-800' : 'text-emerald-500'}`}>{amount}</span>
    </div>
  );
}

export function AiBadge({ text = 'Minchi AI', className = '' }: { text?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-navy-800 px-2.5 py-1 text-[9px] font-semibold text-white ${className}`}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-brand-orange animate-ping-dot" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-orange" />
      </span>
      {text}
    </span>
  );
}

export function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 rounded-full bg-navy-300 animate-typing-dot" style={{ animationDelay: `${i * 0.18}s` }} />
      ))}
    </span>
  );
}
