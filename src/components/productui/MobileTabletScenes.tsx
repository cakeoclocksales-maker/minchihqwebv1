import UiShell from './UiShell';
import { MiniBarChart, ProgressRow, TxRow, AiBadge } from './atoms';

/**
 * Phone + tablet frames showing the Minchi Business mobile experience.
 * Illustrative mockups with sample data — not real customer data.
 */

export function PhoneFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-52 rounded-[2rem] border border-navy-100 bg-navy-800 p-2 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.4)] ${className}`}>
      <div className="absolute left-1/2 top-3.5 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-navy-600" aria-hidden />
      <div className="overflow-hidden rounded-[1.6rem] bg-white">
        <div className="h-6 bg-navy-800" aria-hidden />
        {children}
      </div>
    </div>
  );
}

export function TabletFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-md rounded-[1.5rem] border border-navy-100 bg-navy-800 p-2.5 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.4)] ${className}`}>
      <div className="overflow-hidden rounded-[1.1rem] bg-white">
        {children}
      </div>
    </div>
  );
}

/** Phone screen — dashboard summary */
export function PhoneDashboard() {
  return (
    <PhoneFrame className="card-in">
      <div className="space-y-2.5 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold text-navy-800">Home</p>
          <AiBadge />
        </div>
        <div className="rounded-xl bg-navy-800 p-3">
          <p className="text-[9px] font-medium uppercase tracking-wider text-navy-300">Financial position</p>
          <p className="mt-0.5 font-display text-lg font-bold text-white">$16,450</p>
          <p className="text-[9px] font-semibold text-brand-yellow">+12.4% this month</p>
        </div>
        <div className="rounded-xl border border-navy-100 p-3">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-navy-400">Cash flow</p>
          <div className="mt-2 h-14">
            <MiniBarChart bars={[35, 55, 42, 68, 50, 80]} delayBase={0.6} />
          </div>
        </div>
        <div className="rounded-xl border border-navy-100 p-3">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-navy-400">Recent</p>
          <div className="mt-1.5 space-y-1.5">
            <TxRow name="Fresh Foods Co." meta="Expenses" amount="-$1,240" tag="Matched" />
            <TxRow name="POS sales" meta="Income" amount="+$2,418" negative={false} tag="Matched" />
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

/** Phone screen — mobile reconciliation review */
export function PhoneMatch() {
  return (
    <PhoneFrame className="card-in ui-d2">
      <div className="space-y-2.5 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold text-navy-800">Match</p>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-600">86%</span>
        </div>
        <ProgressRow label="November statement" pct={86} />
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3">
          <p className="text-[10px] font-semibold text-amber-800">1 transaction needs review</p>
          <p className="mt-0.5 text-[9px] leading-snug text-amber-700">Card payment — fuel · -$62.40 has no matching record.</p>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-full bg-navy-800 px-2.5 py-1 text-[9px] font-semibold text-white">Review</span>
            <span className="rounded-full border border-navy-200 px-2.5 py-1 text-[9px] font-semibold text-navy-500">Later</span>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
          <p className="text-[10px] font-semibold text-emerald-700">Fresh Foods Co. matched</p>
          <p className="mt-0.5 text-[9px] text-emerald-600">Bank + record confirmed · -$1,240.00</p>
        </div>
      </div>
    </PhoneFrame>
  );
}

/** Phone screen — AI chatbot */
export function PhoneChat() {
  return (
    <PhoneFrame className="card-in ui-d4">
      <div className="space-y-2 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold text-navy-800">Minchi AI</p>
          <AiBadge />
        </div>
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-navy-800 px-3 py-1.5 text-[10px] text-white">
          Summarize my account activity
        </div>
        <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md border border-navy-100 bg-white px-3 py-1.5 text-[10px] text-navy-700">
          Income is up 12%, expenses down 3%. One transaction needs review.
        </div>
        <div className="w-fit rounded-lg bg-navy-50 px-2.5 py-1.5 text-[9px] font-medium text-navy-500">
          Open Match →
        </div>
      </div>
    </PhoneFrame>
  );
}

/** Tablet screen — full workspace */
export function TabletWorkspace() {
  return (
    <TabletFrame className="card-in ui-d2">
      <UiShell title="Minchi Business — Home">
        <div className="grid gap-3 p-4 sm:grid-cols-2">
          <div className="card-in rounded-xl border border-navy-100 bg-navy-50/50 p-3.5 sm:col-span-2">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Business overview</p>
              <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-navy-500 border border-navy-100">This month</span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2.5">
              {[['Income', '$48,200'], ['Expenses', '$31,750'], ['Position', '$16,450']].map(([l, v]) => (
                <div key={l} className="rounded-xl border border-navy-100 bg-white p-3">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-navy-400">{l}</p>
                  <p className="mt-1 font-display text-lg font-bold text-navy-800">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card-in ui-d2 rounded-xl border border-navy-100 bg-white p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Cash flow</p>
            <div className="mt-3 h-16">
              <MiniBarChart bars={[30, 48, 40, 62, 55, 74, 66, 88]} delayBase={0.8} />
            </div>
          </div>
          <div className="card-in ui-d3 rounded-xl border border-navy-100 bg-white p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Reconciliation</p>
            <div className="mt-3">
              <ProgressRow label="November statement" pct={86} />
            </div>
            <div className="mt-3 rounded-lg bg-amber-50 px-2.5 py-2 text-[10px] leading-snug text-amber-800">
              1 transaction needs review
            </div>
          </div>
        </div>
      </UiShell>
    </TabletFrame>
  );
}
