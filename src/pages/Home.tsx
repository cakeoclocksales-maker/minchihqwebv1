import { Link } from 'react-router-dom';
import { ArrowRight, Check, LayoutDashboard, ListOrdered, GitCompareArrows, Wallet, BarChart3, FolderOpen, Sparkles, MessagesSquare, Building2, Handshake, Clock, UserCheck, Share2, Puzzle } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import DashboardHero, { AgentAttentionPanel } from '../components/productui/DashboardHero';
import { RecordsScene, MatchScene, AccountsScene, ReportsScene, DocsScene, FloatingPreviews, ChatbotScene } from '../components/productui/moduleScenes';
import { PhoneDashboard, PhoneMatch, PhoneChat, TabletWorkspace } from '../components/productui/MobileTabletScenes';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const clientLogos = [
'A2',
'Aliment',
'Baboo Ocean',
'Breathe Collections',
'Cactus',
'COCO Kitchen',
'Cozy Corner',
'Crave',
'Crust',
'Dream Cabana',
'Smoke Kitchen',
'Hakuna Matata',
'HASHI Japanese',
'Heimat Hugs',
'K Plus Food',
'Kabala Sunset',
'Kabalana Surf Hostel',
'Kisa',
'KOBA Lounge',
'Lamana',
'Ling',
'Malu',
'Mellow',
'Mermaids Kitchen',
'Roaming Retreat',
'Rollingpin',
'Shans Star',
'Tap Bar',
'Tapioca',
'The Bus Stop',
'The Cinnamon Trail',
'The Garlic',
'The Roost',
'Townhouse',
'Unsung',
'Zupiri',
];

const benefits = [
  { icon: LayoutDashboard, title: 'Everything in One Place', body: 'Bring transactions, accounts, records and documents together in a single organised workspace.' },
  { icon: Puzzle, title: 'Work Your Way', body: 'Continue using your existing systems and work with the professionals you already trust.' },
  { icon: BarChart3, title: 'Better Financial Visibility', body: 'Understand financial information across all of your accounts, clearly and in context.' },
  { icon: Clock, title: 'Less Manual Work', body: 'Simplify repetitive information-management and reconciliation tasks, at your pace.' },
  { icon: Sparkles, title: 'Intelligent Insights', body: 'Discover important information and patterns through reports and Minchi AI.' },
  { icon: Handshake, title: 'Professional Collaboration', body: 'Organise your information and share relevant records with the professionals you work with.' },
];

const modules = [
  {
    num: '01',
    name: 'Home / Dashboard',
    icon: LayoutDashboard,
    headline: 'See what matters. Understand what needs attention.',
    purpose: 'A central insights dashboard giving you an overview of your business information and financial activity — income, expenses, account balances, recent transactions, reconciliation progress and AI-generated insights.',
    benefit: 'Understand your business position at a glance.',
    capabilities: ['Business overview', 'Income & expenses', 'Account balances', 'Reconciliation progress', 'AI insights'],
    Scene: null as unknown as typeof RecordsScene, // hero dashboard reused
    isHero: true,
  },
  {
    num: '02',
    name: 'Records',
    icon: ListOrdered,
    headline: 'Every transaction. Properly organized.',
    purpose: 'A central place to manage business transactions and related records — income and expenses, categories, payment methods, account references, status and supporting documents, with search and filtering.',
    benefit: 'Keep transactions organized, accessible and easier to review.',
    capabilities: ['Structured transaction list', 'Categories & accounts', 'Search & filtering', 'Document attachments'],
    Scene: RecordsScene,
    isHero: false,
  },
  {
    num: '03',
    name: 'Match',
    icon: GitCompareArrows,
    headline: 'Reconciliation made easier.',
    purpose: 'Compare imported bank statement transactions against your business records side by side. See matched transactions, spot discrepancies and keep reconciliation progress moving — every match is confirmed by you.',
    benefit: 'Identify matches and differences more easily and maintain better financial records.',
    capabilities: ['Bank statement imports', 'Side-by-side matching', 'Discrepancy flags', 'Reconciliation progress'],
    Scene: MatchScene,
    isHero: false,
  },
  {
    num: '04',
    name: 'Accounts',
    icon: Wallet,
    headline: 'Your financial accounts, connected in one place.',
    purpose: 'Organise and manage your bank accounts, cash accounts, digital wallets, petty cash and other supported financial accounts — with balances, activity and account-specific summaries.',
    benefit: 'Know where your money is recorded and understand activity across accounts.',
    capabilities: ['Bank, cash & wallet accounts', 'Petty cash', 'Balances & activity', 'Account summaries'],
    Scene: AccountsScene,
    isHero: false,
  },
  {
    num: '05',
    name: 'Reports',
    icon: BarChart3,
    headline: 'Turn information into better decisions.',
    purpose: 'Meaningful reports and summaries — income and expense reports, transaction and account summaries, trends, period comparisons and category breakdowns.',
    benefit: 'Understand your financial information and make more informed decisions.',
    capabilities: ['Income & expense reports', 'Period comparisons', 'Category breakdowns', 'Shareable summaries'],
    Scene: ReportsScene,
    isHero: false,
  },
  {
    num: '06',
    name: 'Docs',
    icon: FolderOpen,
    headline: 'Your important documents, always accessible.',
    purpose: 'Organise business documents in folders and categories, preview them, link them to related transactions and share them with the professionals you trust.',
    benefit: 'Keep important documents organized, accessible and ready to share.',
    capabilities: ['Document library', 'Folders & search', 'Linked to transactions', 'Sharing controls'],
    Scene: DocsScene,
    isHero: false,
  },
];

const adaptMessages = [
  { icon: Puzzle, title: 'Already have a system? Good.', body: 'Keep using it. Bring your existing business information into Minchi.' },
  { icon: Handshake, title: 'Already have a professional? Good.', body: 'Continue working with them. Organize your information and share it easily.' },
  { icon: Clock, title: "Can't update everything in real time? That's okay.", body: 'Update information at your own pace. Staying up to date simply makes things easier.' },
  { icon: UserCheck, title: 'Prefer to manage things yourself?', body: 'Organize and maintain your information independently.' },
  { icon: Share2, title: 'Need professional support?', body: 'Share relevant information with the professionals you trust, with your authorization.' },
];

const steps = [
  { num: '01', title: 'Organize', body: 'Bring your existing transactions, records and documents together.' },
  { num: '02', title: 'Maintain', body: 'Manage and update your information at your own pace.' },
  { num: '03', title: 'Understand', body: 'Use insights, reports and intelligent assistance to understand your information.' },
  { num: '04', title: 'Share', body: 'Share relevant information with the professionals you work with.' },
];

const chatSuggestions = [
  '"Show my recent transactions."',
  '"What are my unmatched transactions?"',
  '"Summarize my account activity."',
  '"Explain this report."',
  '"Find my uploaded documents."',
];

export default function Home() {
  return (
    <>
      <Seo
        title="Minchi | Your business information. Finally, in one place."
        description="Minchi Business is an intelligent information and financial data management platform — organize transactions, manage accounts, reconcile bank information, understand your financial position and collaborate with the professionals you trust."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi | Your business information. Finally, in one place.',
            '/',
            'Organize your transactions, manage your accounts, reconcile bank information, understand your financial position and share information with the professionals you trust.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== Hero ===== */}
      <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div className="absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-brand-yellow opacity-[0.07] blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[5fr_7fr]">
            <div className="max-w-2xl">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-500 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                  Minchi Business
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h1 className="mt-7 font-display text-5xl sm:text-6xl lg:text-[4.2rem] font-bold leading-[0.98] tracking-tightest text-navy-800">
                  Your business information. <span className="gradient-brand-text">Finally, in one place.</span>
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg lg:text-xl font-light text-navy-500 leading-relaxed max-w-xl">
                  Organize your transactions, manage your accounts, reconcile bank information, understand your financial position and share information with the professionals you trust.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl border border-navy-100 bg-white/70 backdrop-blur p-5">
                  <p className="font-display text-lg font-bold text-navy-800">Minchi adapts to you.</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-500">
                    Your systems. Your professionals. Your pace. Keep using your existing systems, work with your preferred professionals and manage your information at your own pace.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={4}>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/business"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white/70 px-7 py-4 text-sm font-semibold text-navy-800 backdrop-blur transition-all duration-300 hover:bg-white hover:border-navy-200 hover:gap-3"
                  >
                    Explore Minchi Business
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2} className="relative">
              <FloatingPreviews />
              <div className="relative mx-auto max-w-2xl lg:max-w-none">
                <DashboardHero />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Trusted by growing businesses (preserved) ===== */}
      <section className="relative pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative border-y border-navy-100 bg-white/60 py-8 overflow-hidden">
            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
              Trusted by growing businesses
            </p>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
              <div className="marquee w-max items-center gap-14 pr-14">
                {[...clientLogos, ...clientLogos].map((name, i) => (
                  <span key={`${name}-${i}`} className="flex shrink-0 items-center gap-2.5 text-lg font-display font-semibold text-navy-300 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-navy-100" aria-hidden />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Why businesses choose Minchi (preserved + refreshed) ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Why businesses choose Minchi</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Trusted with the details that matter.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-3">
            {[
              { value: '50+', label: 'cafes, restaurants, shops and villas run on Minchi every day' },
              { value: '5', label: 'connected sections — Business, Apps, AI, Pro and IoT' },
              { value: '1', label: 'platform where all your business information lives' },
            ].map((s) => (
              <div key={s.value} className="bg-white px-8 py-10 text-center sm:text-left">
                <p className="font-display text-5xl font-bold tracking-tightest gradient-brand-text">{s.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <b.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Explore Minchi Business — Product Modules ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Explore Minchi Business</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Everything connected. <span className="gradient-brand-text">Everything clearer.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                One intelligent workspace to manage your business information, transactions, accounts and financial activities.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 space-y-20 lg:space-y-28">
            {modules.map((m) => {
              const Scene = m.Scene;
              return (
                <div key={m.num} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={m.num === '01' ? 'lg:order-1' : m.num === '02' || m.num === '04' || m.num === '06' ? 'lg:order-2' : 'lg:order-1'}>
                    <Reveal>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">
                        <span className="font-display text-sm font-bold gradient-brand-text">{m.num}</span>
                        · {m.name}
                      </span>
                    </Reveal>
                    <Reveal delay={1}>
                      <h3 className="mt-4 font-display text-3xl lg:text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                        {m.headline}
                      </h3>
                    </Reveal>
                    <Reveal delay={2}>
                      <p className="mt-5 text-base leading-relaxed text-navy-500">{m.purpose}</p>
                    </Reveal>
                    <Reveal delay={3}>
                      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                        {m.capabilities.map((c) => (
                          <li key={c} className="flex items-start gap-2 text-sm text-navy-700">
                            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-navy-50">
                              <Check className="h-2.5 w-2.5 text-navy-800" />
                            </span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                    <Reveal delay={4}>
                      <p className="mt-6 inline-flex rounded-full bg-navy-50 px-4 py-2 text-sm font-medium text-navy-700">
                        {m.benefit}
                      </p>
                    </Reveal>
                  </div>
                  <Reveal delay={2} className={m.num === '01' ? 'lg:order-2' : m.num === '02' || m.num === '04' || m.num === '06' ? 'lg:order-1' : 'lg:order-2'}>
                    <div className="relative">
                      {m.isHero ? (
                        <DashboardHero />
                      ) : (
                        <Scene />
                      )}
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>

          <Reveal>
            <p className="mt-14 text-center text-xs text-navy-300">
              Product interfaces shown are illustrative mockups with sample data — not real customer information.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Mobile & Tablet ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-yellow opacity-[0.06] blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi Business on the go</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Your business, in your pocket.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Check balances, review transactions, confirm matches and ask Minchi AI — from your phone or tablet, wherever your day takes you.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative flex items-end justify-center gap-0 sm:gap-6">
                <PhoneDashboard />
                <PhoneMatch />
                <PhoneChat />
              </div>
              <p className="mt-6 text-center text-xs text-navy-300">Mobile screens shown are illustrative concepts with sample data.</p>
            </Reveal>
            <div>
              <Reveal>
                <TabletWorkspace />
              </Reveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {["Check your position between tasks", "Review and confirm matches anywhere", "Ask Minchi AI on the move", "Everything syncs with your workspace"].map((t, i) => (
                  <Reveal key={t} delay={((i % 2) + 1) as 1 | 2}>
                    <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      <span className="text-sm text-navy-700">{t}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Minchi AI ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full opacity-10 blur-3xl gradient-brand" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                <Sparkles className="h-3.5 w-3.5 text-brand-yellow" />
                Minchi AI
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-6 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                Meet your intelligent business assistant.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-200 leading-relaxed">
                Minchi AI helps you work with your information, understand important details and reduce repetitive tasks — an intelligence layer across Minchi Business.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* A. AI Agent */}
            <Reveal>
              <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">Minchi AI Agent</span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">Working alongside your dashboard.</h3>
                <p className="mt-4 text-sm leading-relaxed text-navy-200">
                  The agent helps you review business information, summarize transactions, explain reports, identify unmatched transactions, highlight missing information and find the records and documents you need.
                </p>
                <div className="mt-6 rounded-xl bg-navy-900/60 p-4">
                  <p className="ml-auto w-fit rounded-2xl rounded-br-md bg-white px-3.5 py-2 text-[11px] font-medium text-navy-800">
                    What needs my attention?
                  </p>
                  <div className="mt-3">
                    <AgentAttentionPanel />
                  </div>
                </div>
                <p className="mt-5 text-[11px] leading-relaxed text-navy-300">
                  Conceptual illustration. The agent supports you with information — you stay in control of every decision.
                </p>
              </div>
            </Reveal>

            {/* B. AI Chatbot */}
            <Reveal delay={2}>
              <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">Minchi AI Chatbot</span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">Ask your business questions, naturally.</h3>
                <div className="mt-6">
                  <ChatbotScene />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {chatSuggestions.map((s) => (
                    <span key={s} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-navy-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Minchi Adapts to You ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi adapts to you</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Your business. <span className="gradient-brand-text">Your way.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Every business works differently. You don't need to change everything to use Minchi.
              </p>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {adaptMessages.map((a, i) => (
              <Reveal key={a.title} delay={((i % 3) + 1) as 1 | 2 | 3} className={i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl gradient-brand">
                    <a.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-800">{a.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-500">{a.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={3}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-navy-800 p-8">
                <Building2 className="h-6 w-6 text-brand-yellow" />
                <div className="mt-8">
                  <p className="font-display text-xl font-bold leading-snug text-white">
                    Minchi adapts to you. <span className="gradient-brand-text">Your systems. Your professionals. Your pace.</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== How It Works ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How it works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                A simpler way to manage your information.
              </h2>
            </Reveal>
          </div>
          <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute top-14 left-0 hidden h-px w-full lg:block" aria-hidden>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-navy-200 to-transparent" />
            </div>
            {steps.map((s, i) => (
              <Reveal key={s.num} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group relative h-full rounded-3xl bg-white border border-navy-100 p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl gradient-brand font-display text-lg font-bold text-white">
                    {s.num}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-500">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SolutionCrossLinks />

      {/* ===== Final CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Ready to manage your information <span className="gradient-brand-text">your way?</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Bring your information together, understand it better and get more value from what you already have.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-10">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Get Started with Minchi
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">
              Minchi HQ — Business. Refreshed.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
