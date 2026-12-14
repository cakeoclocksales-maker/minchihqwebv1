import UiShell from './UiShell';
import { StatCard, MiniBarChart, ProgressRow, TxRow, AiBadge, TypingDots } from './atoms';

/**
 * Animated Minchi Business dashboard illustration for the homepage hero.
 * Pure CSS/SVG animation loop: cards load in, chart draws, transactions
 * populate, reconciliation notice appears, AI insight surfaces.
 * Illustrative sample data only — not real customer data.
 */
export default function DashboardHero() {
  return (
    <UiShell title="Minchi Business — Home" toolbar={<AiBadge />} className="w-full">
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {/* Insight cards — sequential load */}
        <div className="card-in sm:col-span-2">
          <div className="rounded-xl border border-navy-100 bg-navy-50/50 p-3.5">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Business overview</p>
              <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-navy-500 border border-navy-100">This month</span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2.5">
              <StatCard label="Income" value="$48,200" delta="+12.4%" />
              <StatCard label="Expenses" value="$31,750" delta="-3.1%" />
              <StatCard label="Position" value="$16,450" accent />
            </div>
          </div>
        </div>

        {/* Income vs expense chart */}
        <div className="card-in ui-d2 h-full rounded-xl border border-navy-100 bg-white p-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Cash flow</p>
            <span className="text-[9px] font-medium text-navy-300">Illustrative</span>
          </div>
          <div className="mt-3 h-20">
            <MiniBarChart bars={[35, 55, 42, 68, 50, 80, 62, 92]} delayBase={0.8} />
          </div>
          <div className="mt-2 flex justify-between text-[9px] text-navy-300">
            <span>Jan</span><span>Apr</span><span>Aug</span><span>Dec</span>
          </div>
        </div>

        {/* Account balances */}
        <div className="card-in ui-d3 h-full rounded-xl border border-navy-100 bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Account balances</p>
          <div className="mt-3 space-y-2.5">
            {[
              ['Business Bank', '$22,400'],
              ['Cash Accounts', '$3,150'],
              ['Digital Wallet', '$1,890'],
            ].map(([name, val]) => (
              <div key={name} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-navy-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-navy-200" aria-hidden />
                  {name}
                </span>
                <span className="text-[11px] font-bold tabular-nums text-navy-800">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent transactions */}
        <div className="card-in ui-d4 sm:col-span-2">
          <div className="rounded-xl border border-navy-100 bg-white p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Recent transactions</p>
            <div className="mt-2.5 space-y-1.5">
              <TxRow name="Supplier invoice — Fresh Foods Co." meta="Expenses · Business Bank" amount="-$1,240.00" tag="Matched" className="row-in ui-d4" />
              <TxRow name="Table 12 — POS sale" meta="Income · Digital Wallet" amount="+$86.50" negative={false} tag="Matched" className="row-in ui-d5" />
              <TxRow name="Utilities — City Power" meta="Expenses · Petty Cash" amount="-$310.00" tag="Review" highlight className="row-in ui-d6" />
            </div>
          </div>
        </div>

        {/* Reconciliation status */}
        <div className="card-in ui-d5 h-full rounded-xl border border-navy-100 bg-white p-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Reconciliation</p>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-amber-600">1 to review</span>
          </div>
          <div className="mt-3">
            <ProgressRow label="November statement" pct={86} />
          </div>
        </div>

        {/* Notifications */}
        <div className="card-in ui-d6 h-full rounded-xl border border-navy-100 bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Notifications</p>
          <div className="mt-2.5 space-y-2">
            <div className="flex items-start gap-2 rounded-lg bg-amber-50 px-2.5 py-2">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden />
              <p className="text-[10px] leading-snug text-amber-800">Bank transaction missing a matching record</p>
            </div>
            <div className="flex items-start gap-2 rounded-lg bg-navy-50 px-2.5 py-2">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" aria-hidden />
              <p className="text-[10px] leading-snug text-navy-600">3 documents ready to share with your accountant</p>
            </div>
          </div>
        </div>

        {/* AI insight */}
        <div className="card-in ui-d7 sm:col-span-2">
          <div className="relative overflow-hidden rounded-xl bg-navy-800 p-3.5">
            <div className="flex items-center gap-2">
              <AiBadge text="Minchi AI insight" />
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-navy-200">
              Expenses for utilities are up <span className="font-semibold text-brand-yellow">9%</span> versus last month. One transaction still needs review before your records are fully reconciled.
            </p>
          </div>
        </div>
      </div>
    </UiShell>
  );
}

/** Small "what needs attention" AI agent response panel, used in the AI section. */
export function AgentAttentionPanel() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <AiBadge text="Minchi AI Agent" />
        <span className="text-[10px] text-navy-300">Answering…</span>
        <TypingDots />
      </div>
      <div className="mt-3 space-y-2">
        <div className="row-in rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-800">
          1 unmatched bank transaction needs review
        </div>
        <div className="row-in ui-d2 rounded-lg border border-navy-100 bg-navy-50/60 px-3 py-2 text-[11px] text-navy-600">
          2 records are missing category information
        </div>
        <div className="row-in ui-d3 rounded-lg border border-navy-100 bg-navy-50/60 px-3 py-2 text-[11px] text-navy-600">
          Wallet balance changed 14% this week
        </div>
        <div className="row-in ui-d4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-700">
          Income is trending 12% above last month
        </div>
      </div>
    </div>
  );
}
