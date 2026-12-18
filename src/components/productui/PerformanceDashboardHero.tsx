import type { ReactNode } from 'react';
import {
  BarChart3,
  Bell,
  CalendarDays,
  Camera,
  ChevronRight,
  FileText,
  Home,
  Layers3,
  Settings,
  Sparkles,
  UsersRound,
  UtensilsCrossed,
  WalletCards,
  Boxes,
  type LucideIcon,
} from 'lucide-react';

type Metric = {
  label: string;
  value: string;
  detail: string;
  tone: 'orange' | 'blue' | 'green' | 'purple';
  icon: LucideIcon;
  trend: 'up' | 'down';
};

const metrics: Metric[] = [
  { label: 'Foods', value: 'LKR 1,680,000', detail: '+14%', tone: 'orange', icon: UtensilsCrossed, trend: 'up' },
  { label: 'Staff', value: '18 Active', detail: '2 On Leave', tone: 'blue', icon: UsersRound, trend: 'up' },
  { label: 'Stock', value: 'LKR 642,000', detail: '-6%', tone: 'green', icon: Boxes, trend: 'down' },
  { label: 'Expense', value: 'LKR 418,000', detail: '-8%', tone: 'purple', icon: FileText, trend: 'down' },
];

const navItems: Array<{ label: string; icon: LucideIcon }> = [
  { label: 'Home', icon: Home },
  { label: 'Records', icon: Layers3 },
  { label: 'Accounts', icon: WalletCards },
  { label: 'Insights', icon: BarChart3 },
];

export default function PerformanceDashboardHero() {
  return (
    <div className="performance-hero relative mx-auto w-full max-w-[680px] pb-3 sm:pb-7">
      <div className="absolute left-1/2 top-1/2 h-[76%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-yellow/15 blur-3xl" aria-hidden />
      <div className="performance-tablet relative z-10 aspect-[1280/922] overflow-hidden rounded-[24px] border-[7px] border-navy-900 bg-white shadow-[0_34px_70px_-28px_rgba(21,22,42,0.5)] sm:rounded-[34px] sm:border-[10px]">
        <div className="performance-tablet-content">
          <div className="flex h-full bg-white">
          <aside className="hidden w-[24%] shrink-0 border-r border-navy-100 bg-[#fbfbfc] px-3 py-6 sm:block sm:px-4 sm:py-8">
            <img src="/Minchi_Logo.png" alt="Minchi" className="mx-auto mb-10 h-7 w-12 object-contain object-left sm:mx-0 sm:mb-12 sm:h-9 sm:w-20" />
            <nav className="space-y-2" aria-label="Dashboard sections">
              {navItems.map(({ label, icon: Icon }, index) => (
                <div key={label} className={`performance-nav-item ${index === 0 ? 'performance-nav-active' : ''}`}>
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={index === 0 ? 2.5 : 1.8} />
                  <span>{label}</span>
                </div>
              ))}
            </nav>
            <div className="mt-10 border-t border-navy-100 pt-10">
              <div className="performance-nav-item">
                <Bell className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                <span>Notifications</span>
                <span className="ml-auto h-2 w-2 rounded-full bg-brand-orange" />
              </div>
              <div className="performance-nav-item mt-2">
                <Settings className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                <span>Settings</span>
              </div>
            </div>
            <div className="mt-10 flex items-center gap-2 border-t border-navy-100 pt-5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-200 text-[10px] font-bold text-white">K</span>
              <span className="text-[11px] font-semibold text-navy-800">Kasun</span>
              <ChevronRight className="ml-auto h-3.5 w-3.5 text-navy-400" />
            </div>
          </aside>

          <main className="min-w-0 flex-1 bg-[#fdfdfd] px-3 py-5 sm:px-5 sm:py-7">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-base font-bold tracking-[-0.04em] text-navy-900 sm:text-[22px]">Good evening, Kasun</p>
                <p className="mt-0.5 text-[10px] text-navy-500 sm:text-xs">Your business performance today</p>
              </div>
              <div className="flex items-center gap-3 text-navy-900 sm:gap-5">
                <span className="relative"><Bell className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} /><span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-brand-orange" /></span>
                <Settings className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 sm:mt-6">
              <div className="flex min-w-0 flex-1 rounded-full border border-navy-100 bg-white p-0.5 shadow-sm">
                {['Today', 'This Week', 'This Month'].map((range, index) => (
                  <span key={range} className={`flex-1 rounded-full px-2 py-1.5 text-center text-[9px] font-medium sm:px-3 sm:py-2 sm:text-[10px] ${index === 0 ? 'bg-navy-900 text-white shadow-sm' : 'text-navy-600'}`}>
                    {range}
                  </span>
                ))}
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-navy-100 bg-white text-navy-800 shadow-sm sm:h-10 sm:w-10"><CalendarDays className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.8} /></span>
            </div>

            <PerformanceCard className="performance-card-in mt-3 p-3 sm:mt-4 sm:p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-navy-900 sm:text-sm">Business Performance</p>
                  <p className="mt-1 text-xl font-bold tracking-[-0.05em] text-navy-900 sm:text-[27px]">LKR 2,480,000</p>
                  <p className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-500 sm:text-xs"><TrendIcon direction="up" /> +12% <span className="font-normal text-navy-500">vs. yesterday</span></p>
                </div>
                <div className="hidden h-20 w-[48%] sm:block"><RevenueChart /></div>
              </div>
              <div className="mt-1 h-14 sm:hidden"><RevenueChart /></div>
            </PerformanceCard>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-4 sm:gap-2.5">
              {metrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
            </div>

            <PerformanceCard className="performance-card-in mt-3 p-3 sm:mt-4 sm:p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold text-navy-900 sm:text-sm">Performance Trend</p>
                <span className="text-[10px] font-medium text-brand-orange sm:text-xs">View Report</span>
              </div>
              <div className="mt-2 h-20 sm:mt-3 sm:h-24"><TrendChart /></div>
              <div className="mt-1 flex justify-between text-[8px] text-navy-500 sm:text-[9px]"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Today</span></div>
              <div className="mt-2 hidden items-center justify-center gap-4 text-[9px] text-navy-700 sm:flex"><LegendDot color="bg-brand-orange" label="Foods" /><LegendDot color="bg-blue-500" label="Staff" /><LegendDot color="bg-emerald-500" label="Stock" /><LegendDot color="bg-purple-500" label="Expense" /></div>
            </PerformanceCard>

            <div className="mt-3 flex items-center justify-between overflow-hidden rounded-2xl bg-navy-900 px-3 py-2.5 text-white sm:mt-4 sm:px-4 sm:py-3">
              <div className="flex items-center gap-2"><Camera className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} /><span className="text-[10px] font-semibold sm:text-xs">Capture a Record</span></div>
              <ChevronRight className="h-5 w-5 text-brand-yellow sm:h-6 sm:w-6" />
            </div>
          </main>
          </div>
        </div>
      </div>

      <div className="performance-phone absolute -bottom-1 right-[1%] z-20 aspect-[768/1536] w-[27%] rotate-[3deg] drop-shadow-[0_24px_24px_rgba(21,22,42,0.32)] sm:-bottom-4 sm:right-[0%] sm:w-[29%]">
        <div className="performance-phone-frame flex h-full flex-col overflow-hidden rounded-[22px] border-[5px] border-navy-900 bg-white sm:rounded-[28px] sm:border-[7px]">
          <div className="min-h-0 flex-1 overflow-hidden bg-white px-2.5 pb-3 pt-4 sm:px-3.5 sm:pb-4 sm:pt-5">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-navy-900 sm:mb-4" />
            <p className="text-[7px] font-bold tracking-[-0.04em] text-navy-900 sm:text-[9px]">Good evening, Kasun</p>
            <p className="mt-0.5 text-[5px] text-navy-500 sm:text-[6px]">Your business performance today</p>
            <div className="mt-2 rounded-full border border-navy-100 p-0.5"><span className="block rounded-full bg-navy-900 py-1 text-center text-[5px] font-semibold text-white sm:text-[6px]">Today</span></div>
            <PerformanceCard className="mt-2 p-2 sm:p-2.5"><p className="text-[6px] font-semibold text-navy-900 sm:text-[7px]">Business Performance</p><p className="mt-1 text-[9px] font-bold tracking-[-0.05em] text-navy-900 sm:text-[11px]">LKR 2,480,000</p><p className="mt-0.5 text-[5px] font-semibold text-emerald-500 sm:text-[6px]">▲ +12% <span className="font-normal text-navy-500">vs. yesterday</span></p><div className="mt-1 h-7 sm:h-9"><RevenueChart /></div></PerformanceCard>
            <div className="mt-2 grid grid-cols-2 gap-1.5">{metrics.map((metric) => <PhoneMetric key={metric.label} metric={metric} />)}</div>
            <PerformanceCard className="mt-2 p-2 sm:p-2.5"><p className="text-[6px] font-semibold text-navy-900 sm:text-[7px]">Performance Trend</p><div className="mt-1.5 h-10 sm:h-12"><TrendChart /></div></PerformanceCard>
            <div className="mt-2 rounded-lg bg-navy-900 px-2 py-2 text-center text-[6px] font-semibold text-white sm:py-2.5 sm:text-[7px]">Capture a Record</div>
          </div>
          <div className="flex justify-around border-t border-navy-100 bg-white px-1 py-2 text-navy-500 sm:py-3">{navItems.map(({ label, icon: Icon }, index) => <span key={label} className={`flex flex-col items-center gap-1 text-[5px] sm:text-[6px] ${index === 0 ? 'font-bold text-navy-900' : ''}`}><Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={index === 0 ? 2.5 : 1.8} />{label}</span>)}</div>
        </div>
      </div>

      <div className="absolute bottom-[2%] left-[4%] z-30 hidden items-center gap-2 rounded-full bg-navy-900 px-3 py-2 text-[9px] font-semibold text-white shadow-[0_16px_30px_-16px_rgba(21,22,42,0.55)] sm:flex animate-float-slow" style={{ animationDelay: '1.5s' }}>
        <Sparkles className="h-3.5 w-3.5 text-brand-yellow" /> MinchiHQ
      </div>
    </div>
  );
}

function PerformanceCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-navy-100 bg-white shadow-[0_4px_14px_-10px_rgba(21,22,42,0.35)] ${className}`}>{children}</div>;
}

function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.icon;
  const toneClasses = {
    orange: 'bg-orange-50 text-brand-orange',
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    purple: 'bg-purple-50 text-purple-600',
  };
  return <PerformanceCard className="performance-card-in flex min-w-0 items-center gap-2 p-2 sm:gap-2.5 sm:p-2.5"><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9 ${toneClasses[metric.tone]}`}><Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.8} /></span><div className="min-w-0"><p className="truncate text-[8px] font-semibold text-navy-900 sm:text-[10px]">{metric.label}</p><p className="truncate text-[8px] font-bold text-navy-900 sm:text-[10px]">{metric.value}</p><p className={`text-[8px] font-semibold ${metric.trend === 'up' ? 'text-emerald-500' : metric.label === 'Stock' ? 'text-red-500' : 'text-emerald-500'}`}>{metric.trend === 'up' ? '▲' : '▼'} {metric.detail}</p></div><ChevronRight className="ml-auto hidden h-3.5 w-3.5 shrink-0 text-navy-800 sm:block" /></PerformanceCard>;
}

function PhoneMetric({ metric }: { metric: Metric }) {
  return <div className="rounded-lg border border-navy-100 bg-white p-1.5 shadow-sm"><p className="truncate text-[5px] font-semibold text-navy-900 sm:text-[6px]">{metric.label}</p><p className="mt-0.5 truncate text-[6px] font-bold text-navy-900 sm:text-[7px]">{metric.value}</p><p className={`mt-0.5 text-[5px] font-semibold ${metric.label === 'Stock' ? 'text-red-500' : 'text-emerald-500'}`}>{metric.trend === 'up' ? '▲' : '▼'} {metric.detail}</p></div>;
}

function TrendIcon({ direction }: { direction: 'up' | 'down' }) {
  return <span aria-hidden>{direction === 'up' ? '▲' : '▼'}</span>;
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return <span className="flex items-center gap-1"><span className={`h-2 w-2 rounded-full ${color}`} />{label}</span>;
}

function RevenueChart() {
  return <svg viewBox="0 0 220 70" className="h-full w-full" preserveAspectRatio="none" aria-hidden><defs><linearGradient id="hero-revenue-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFCB01" stopOpacity="0.32" /><stop offset="100%" stopColor="#FFCB01" stopOpacity="0" /></linearGradient></defs><path d="M0 58 C22 56 28 38 48 39 C69 39 73 51 94 46 C117 40 125 25 145 29 C164 33 170 38 187 28 C201 20 205 10 220 10 L220 70 L0 70Z" fill="url(#hero-revenue-fill)" /><path className="hero-chart-line" d="M0 58 C22 56 28 38 48 39 C69 39 73 51 94 46 C117 40 125 25 145 29 C164 33 170 38 187 28 C201 20 205 10 220 10" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" /><circle cx="220" cy="10" r="3.2" fill="#F59E0B" /></svg>;
}

function TrendChart() {
  return <svg viewBox="0 0 260 80" className="h-full w-full" preserveAspectRatio="none" aria-hidden><path d="M0 53 C22 44 34 49 50 42 S79 33 97 38 S124 28 143 31 S171 37 190 31 S218 25 260 20" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" /><path d="M0 65 C24 57 33 62 51 54 S83 48 102 54 S129 48 148 46 S178 53 195 47 S225 42 260 42" fill="none" stroke="#2176E8" strokeWidth="2" strokeLinecap="round" /><path d="M0 72 C23 66 39 70 57 64 S84 64 103 67 S126 61 151 63 S182 64 198 58 S230 59 260 54" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" /><path d="M0 77 C25 73 40 76 59 71 S90 74 110 72 S138 70 159 73 S188 74 205 67 S235 70 260 64" fill="none" stroke="#8B3FD8" strokeWidth="2" strokeLinecap="round" /><circle cx="260" cy="20" r="3" fill="#F97316" /><circle cx="260" cy="42" r="3" fill="#2176E8" /><circle cx="260" cy="54" r="3" fill="#16A34A" /><circle cx="260" cy="64" r="3" fill="#8B3FD8" /></svg>;
}
