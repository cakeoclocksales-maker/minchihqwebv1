import UiShell from './UiShell';
import { StatCard, MiniBarChart, ProgressRow, TxRow, AiBadge, TypingDots } from './atoms';

/**
 * Illustrative animated UI mockups for the six Minchi Business modules.
 * All figures are sample data, clearly illustrative — not real customer data.
 * These mockups demonstrate the product concept only; they are not the
 * live application interface.
 */

function SidePanel({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="card-in ui-d4 w-full shrink-0 rounded-xl border border-navy-100 bg-white p-3.5 sm:w-44">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">{title}</p>
      <div className="mt-2.5 space-y-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-navy-400">{k}</span>
            <span className="truncate text-[10px] font-semibold text-navy-800">{v}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-navy-50 px-2 py-1.5">
        <span className="h-4 w-4 shrink-0 rounded bg-navy-200" aria-hidden />
        <span className="truncate text-[9px] font-medium text-navy-500">receipt-0042.pdf attached</span>
      </div>
    </div>
  );
}

/** MODULE 02 — Records */
export function RecordsScene() {
  return (
    <UiShell title="Minchi Business — Records">
      <div className="grid gap-3 p-4 sm:grid-cols-[1fr_auto]">
        <div>
          <div className="card-in flex items-center gap-2 rounded-lg border border-navy-100 bg-white px-3 py-2">
            <span className="h-3 w-3 rounded-full border-2 border-navy-200" aria-hidden />
            <span className="text-[10px] text-navy-300">Search transactions…</span>
            <span className="ml-auto rounded-full bg-navy-50 px-2 py-0.5 text-[9px] font-semibold text-navy-500">Filter</span>
          </div>
          <div className="mt-2 space-y-1.5">
            <TxRow name="Fresh Foods Co. — weekly order" meta="Nov 28 · Expenses · Business Bank" amount="-$1,240.00" tag="Matched" className="row-in" />
            <TxRow name="POS sales — dinner service" meta="Nov 28 · Income · Digital Wallet" amount="+$2,418.00" negative={false} tag="Matched" className="row-in ui-d1" />
            <TxRow name="City Power — utilities" meta="Nov 27 · Expenses · Petty Cash" amount="-$310.00" tag="Review" highlight className="row-in ui-d2" />
            <TxRow name="Marketing — social campaign" meta="Nov 26 · Expenses · Business Bank" amount="-$450.00" tag="Matched" className="row-in ui-d3" />
            <TxRow name="Catering deposit — event booking" meta="Nov 26 · Income · Business Bank" amount="+$980.00" negative={false} tag="Matched" className="row-in ui-d4" />
          </div>
        </div>
        <SidePanel
          title="Transaction details"
          rows={[
            ['Category', 'Utilities'],
            ['Account', 'Petty Cash'],
            ['Method', 'Bank transfer'],
            ['Status', 'To review'],
          ]}
        />
      </div>
    </UiShell>
  );
}

/** MODULE 03 — Match (split-screen reconciliation) */
export function MatchScene() {
  return (
    <UiShell title="Minchi Business — Match">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">November reconciliation</p>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-600">86% matched</span>
        </div>
        <div className="mt-1.5">
          <ProgressRow label="Statement progress" pct={86} />
        </div>
        <div className="relative mt-3 grid gap-3 sm:grid-cols-2">
          {/* Bank statement side */}
          <div className="card-in rounded-xl border border-navy-100 bg-white p-3">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-navy-400">Bank statement · imported</p>
            <div className="mt-2 space-y-1.5">
              {[
                ['Fresh Foods Co.', '-$1,240.00', 'Matched'],
                ['Card payment — fuel', '-$62.40', 'Review'],
                ['Deposit — event booking', '+$980.00', 'Matched'],
              ].map(([n, a, t], i) => (
                <div key={n} className={`row-in ui-d${i + 1} flex items-center justify-between rounded-lg border px-2.5 py-1.5 ${t === 'Matched' ? 'border-emerald-200 bg-emerald-50/60' : 'border-amber-300 bg-amber-50'}`}>
                  <div>
                    <p className="text-[10px] font-semibold text-navy-800">{n}</p>
                    <p className="text-[9px] text-navy-400">Bank feed</p>
                  </div>
                  <span className="text-[10px] font-bold tabular-nums text-navy-800">{a}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Minchi records side */}
          <div className="card-in ui-d2 rounded-xl border border-navy-100 bg-white p-3">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-navy-400">Minchi Business records</p>
            <div className="mt-2 space-y-1.5">
              {[
                ['Weekly supplier order', '-$1,240.00', 'Matched'],
                ['No record found', '—', 'Review'],
                ['Catering deposit', '+$980.00', 'Matched'],
              ].map(([n, a, t], i) => (
                <div key={n} className={`row-in ui-d${i + 2} flex items-center justify-between rounded-lg border px-2.5 py-1.5 ${t === 'Matched' ? 'border-emerald-200 bg-emerald-50/60' : 'border-navy-100 bg-white border-dashed'}`}>
                  <div>
                    <p className="text-[10px] font-semibold text-navy-800">{n}</p>
                    <p className="text-[9px] text-navy-400">Business record</p>
                  </div>
                  <span className="text-[10px] font-bold tabular-nums text-navy-800">{a}</span>
                </div>
              ))}
            </div>
          </div>
          {/* SVG connectors between the two sides (desktop only) */}
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <line x1="49.4" y1="34" x2="50.6" y2="34" className="match-line" stroke="#10b981" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            <line x1="49.4" y1="67" x2="50.6" y2="67" className="match-line" stroke="#10b981" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <p className="mt-3 rounded-lg bg-navy-50 px-3 py-2 text-[10px] leading-snug text-navy-500">
          Matches are suggestions for your review — you confirm every reconciliation decision.
        </p>
      </div>
    </UiShell>
  );
}

/** MODULE 04 — Accounts */
export function AccountsScene() {
  return (
    <UiShell title="Minchi Business — Accounts">
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {[
          ['Business Bank', '$22,400', 'Bank account · selected', true],
          ['Cash Accounts', '$3,150', 'Cash accounts', false],
          ['Digital Wallet', '$1,890', 'Digital wallet', false],
          ['Petty Cash', '$240', 'Petty cash', false],
        ].map(([name, val, kind, sel], i) => (
          <div
            key={name as string}
            className={`card-in ui-d${i + 1} rounded-xl border p-3.5 ${sel ? 'border-brand-orange/50 bg-brand-orange/5 ring-1 ring-brand-orange/40' : 'border-navy-100 bg-white'}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-navy-800">{name}</span>
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${sel ? 'bg-brand-orange text-white' : 'bg-navy-50 text-navy-400'}`}>
                {sel ? 'Selected' : 'View'}
              </span>
            </div>
            <p className="mt-1 font-display text-xl font-bold tabular-nums text-navy-800">{val}</p>
            <p className="text-[9px] text-navy-400">{kind}</p>
          </div>
        ))}
        <div className="card-in ui-d5 sm:col-span-2 rounded-xl border border-navy-100 bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Business Bank — recent activity</p>
          <div className="mt-2 space-y-1.5">
            <TxRow name="Catering deposit — event booking" meta="Nov 26 · Income" amount="+$980.00" negative={false} tag="Matched" className="row-in ui-d5" />
            <TxRow name="Marketing — social campaign" meta="Nov 26 · Expenses" amount="-$450.00" tag="Matched" className="row-in ui-d6" />
          </div>
        </div>
      </div>
    </UiShell>
  );
}

/** MODULE 05 — Reports */
export function ReportsScene() {
  return (
    <UiShell title="Minchi Business — Reports">
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        <div className="card-in sm:col-span-2 flex flex-wrap items-center gap-2">
          {['This month', 'Last 3 months', 'Year to date'].map((p, i) => (
            <span key={p} className={`rounded-full px-3 py-1 text-[10px] font-semibold ${i === 0 ? 'bg-navy-800 text-white' : 'border border-navy-100 bg-white text-navy-500'}`}>
              {p}
            </span>
          ))}
        </div>
        <div className="card-in ui-d1 rounded-xl border border-navy-100 bg-white p-3.5">
          <div className="grid grid-cols-2 gap-2.5">
            <StatCard label="Income" value="$48,200" delta="+12.4%" />
            <StatCard label="Expenses" value="$31,750" delta="-3.1%" />
          </div>
          <div className="mt-3 h-16">
            <MiniBarChart bars={[30, 48, 40, 62, 55, 74, 66, 88]} delayBase={0.7} />
          </div>
        </div>
        <div className="card-in ui-d2 rounded-xl border border-navy-100 bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">Top categories</p>
          <div className="mt-3 space-y-2.5">
            <ProgressRow label="Supplies" pct={42} />
            <ProgressRow label="Staff" pct={31} color="bg-navy-800" />
            <ProgressRow label="Utilities" pct={18} color="bg-amber-400" />
            <ProgressRow label="Other" pct={9} color="bg-navy-200" />
          </div>
        </div>
        <div className="card-in ui-d3 sm:col-span-2 flex items-center justify-between rounded-xl border border-navy-100 bg-navy-50/60 p-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-lg bg-white border border-navy-100" aria-hidden />
            <div>
              <p className="text-[11px] font-semibold text-navy-800">Monthly summary — November</p>
              <p className="text-[9px] text-navy-400">Ready to share with your accountant</p>
            </div>
          </div>
          <span className="rounded-full bg-navy-800 px-3 py-1 text-[9px] font-semibold text-white">Preview report</span>
        </div>
      </div>
    </UiShell>
  );
}

/** MODULE 06 — Docs */
export function DocsScene() {
  return (
    <UiShell title="Minchi Business — Docs">
      <div className="p-4">
        <div className="card-in flex items-center gap-2">
          {['All documents', 'Invoices', 'Receipts', 'Contracts'].map((f, i) => (
            <span key={f} className={`rounded-full px-3 py-1 text-[10px] font-semibold ${i === 0 ? 'bg-navy-800 text-white' : 'border border-navy-100 bg-white text-navy-500'}`}>
              {f}
            </span>
          ))}
          <span className="ml-auto rounded-full gradient-brand px-3 py-1 text-[10px] font-semibold text-white">Upload</span>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            ['Invoice — Fresh Foods', 'PDF · linked to transaction', 'Shared'],
            ['Utilities — November', 'PDF · linked to transaction', 'Private'],
            ['Lease agreement', 'PDF · contracts folder', 'Private'],
          ].map(([name, meta, access], i) => (
            <div key={name} className={`card-in ui-d${i + 1} rounded-xl border border-navy-100 bg-white p-3`}>
              <div className="flex h-14 items-center justify-center rounded-lg bg-navy-50">
                <span className="h-6 w-4 rounded-sm bg-navy-200" aria-hidden />
              </div>
              <p className="mt-2 truncate text-[10px] font-semibold text-navy-800">{name}</p>
              <p className="truncate text-[9px] text-navy-400">{meta}</p>
              <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${access === 'Shared' ? 'bg-emerald-50 text-emerald-600' : 'bg-navy-50 text-navy-500'}`}>
                {access === 'Shared' ? 'Shared with accountant' : 'Private'}
              </span>
            </div>
          ))}
        </div>
        <div className="card-in ui-d4 mt-3 flex items-center gap-2.5 rounded-xl border border-brand-orange/40 bg-brand-orange/5 p-3">
          <span className="h-7 w-7 shrink-0 rounded-lg gradient-brand" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold text-navy-800">Uploading receipt-0042.pdf…</p>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white">
              <div className="h-full w-2/3 rounded-full gradient-brand" style={{ animation: 'row-in 1.4s ease 1.6s both', transformOrigin: 'left' }} />
            </div>
          </div>
        </div>
      </div>
    </UiShell>
  );
}

/** Hero — floating small module previews around the dashboard */
export function FloatingPreviews() {
  return (
    <>
      <div className="absolute -left-4 xl:-left-10 top-14 hidden w-40 scale-90 xl:scale-100 lg:block animate-float-slow">
        <UiShell title="Match">
          <div className="space-y-1.5 p-3">
            <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50/60 px-2.5 py-1.5">
              <span className="text-[10px] font-semibold text-navy-800">Fresh Foods Co.</span>
              <span className="text-[9px] font-semibold text-emerald-600">Matched</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5">
              <span className="text-[10px] font-semibold text-navy-800">Card — fuel</span>
              <span className="text-[9px] font-semibold text-amber-600">Review</span>
            </div>
          </div>
        </UiShell>
      </div>
      <div className="absolute -right-4 xl:-right-12 top-24 hidden w-40 scale-90 xl:scale-100 lg:block animate-float-medium">
        <UiShell title="Accounts">
          <div className="space-y-1.5 p-3">
            {[['Business Bank', '$22,400'], ['Digital Wallet', '$1,890']].map(([n, v]) => (
              <div key={n} className="flex items-center justify-between rounded-lg border border-navy-100 px-2.5 py-1.5">
                <span className="text-[10px] font-semibold text-navy-800">{n}</span>
                <span className="text-[10px] font-bold tabular-nums text-navy-800">{v}</span>
              </div>
            ))}
          </div>
        </UiShell>
      </div>
      <div className="absolute -right-2 xl:-right-6 bottom-6 hidden w-44 scale-90 xl:scale-100 lg:block animate-float-slow">
        <UiShell title="Docs">
          <div className="space-y-1.5 p-3">
            {['Invoice — Fresh Foods', 'Utilities — November'].map((d) => (
              <div key={d} className="flex items-center gap-2 rounded-lg border border-navy-100 px-2.5 py-1.5">
                <span className="h-4 w-3 rounded-sm bg-navy-200" aria-hidden />
                <span className="truncate text-[10px] font-medium text-navy-700">{d}</span>
              </div>
            ))}
          </div>
        </UiShell>
      </div>
      <div className="absolute -left-2 xl:-left-8 bottom-16 hidden w-40 scale-90 xl:scale-100 lg:block animate-float-medium">
        <UiShell title="Reports">
          <div className="p-3">
            <div className="h-12">
              <MiniBarChart bars={[40, 62, 48, 80, 58, 92]} delayBase={1.4} />
            </div>
          </div>
        </UiShell>
      </div>
    </>
  );
}

/** Chatbot conversation illustration */
export function ChatbotScene() {
  return (
    <div className="ui-shell">
      <div className="ui-titlebar">
        <span className="ui-dot" /><span className="ui-dot" /><span className="ui-dot" />
        <span className="ml-3 text-[11px] font-medium text-navy-400">Minchi AI Chatbot</span>
        <AiBadge className="ml-auto" />
      </div>
      <div className="space-y-2.5 p-4">
        <div className="card-in ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-navy-800 px-3.5 py-2 text-[11px] text-white">
          Show my recent transactions
        </div>
        <div className="card-in ui-d1 w-fit max-w-[85%] rounded-2xl rounded-bl-md border border-navy-100 bg-white px-3.5 py-2 text-[11px] text-navy-700">
          Here are your 3 most recent transactions:
        </div>
        <div className="card-in ui-d2 w-fit max-w-[85%] space-y-1.5">
          <TxRow name="Fresh Foods Co." meta="Expenses · Nov 28" amount="-$1,240.00" tag="Matched" />
          <TxRow name="POS dinner service" meta="Income · Nov 28" amount="+$2,418.00" negative={false} tag="Matched" />
        </div>
        <div className="card-in ui-d3 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-navy-800 px-3.5 py-2 text-[11px] text-white">
          What are my unmatched transactions?
        </div>
        <div className="card-in ui-d4 w-fit max-w-[85%] rounded-2xl rounded-bl-md border border-navy-100 bg-white px-3.5 py-2 text-[11px] text-navy-700">
          <span className="inline-flex items-center gap-2">1 transaction needs review <TypingDots /></span>
        </div>
      </div>
    </div>
  );
}
