import {
  ArrowDownLeft,
  ArrowUpRight,
  CircleDollarSign,
  Landmark,
  MoreHorizontal,
  WalletCards,
} from "lucide-react";

const metrics = [
  { label: "Total balance", value: "$284,920.40", change: "+8.2%", detail: "vs. last month", icon: WalletCards, tone: "bg-blue-50 text-blue-600" },
  { label: "Available", value: "$219,440.12", change: "+5.4%", detail: "77% of balance", icon: CircleDollarSign, tone: "bg-emerald-50 text-emerald-600" },
  { label: "On hold", value: "$65,480.28", change: "7 accounts", detail: "requires review", icon: Landmark, tone: "bg-amber-50 text-amber-600" },
];

const transactions = [
  { name: "Stripe payout", meta: "Settlement · Jan 02", amount: "+$24,860.00", type: "credit" },
  { name: "AWS Cloud", meta: "Operating expense · Jan 02", amount: "-$3,420.18", type: "debit" },
  { name: "Mercury transfer", meta: "Inter-account · Jan 01", amount: "-$12,000.00", type: "debit" },
  { name: "Customer payment", meta: "Invoice #LF-1048 · Dec 31", amount: "+$8,240.50", type: "credit" },
];

const bars = [36, 48, 42, 58, 52, 68, 61, 74, 66, 82, 76, 92];

const DashboardPage = () => (
  <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">Accounts overview</p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">Good morning, Mukesh</h1>
        <p className="mt-1 text-sm text-slate-500">Here is what is happening across your ledger today.</p>
      </div>
      <button type="button" className="h-10 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
        Create account
      </button>
    </div>

    <section className="grid gap-4 md:grid-cols-3">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <article key={metric.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div className={`rounded-lg p-2.5 ${metric.tone}`}><Icon size={19} /></div>
              <button type="button" aria-label={`More options for ${metric.label}`} className="text-slate-400 hover:text-slate-700">
                <MoreHorizontal size={18} />
              </button>
            </div>
            <p className="mt-5 text-sm font-medium text-slate-500">{metric.label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-slate-950">{metric.value}</p>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="font-semibold text-emerald-600">{metric.change}</span>
              <span className="text-slate-400">{metric.detail}</span>
            </div>
          </article>
        );
      })}
    </section>

    <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,.75fr)]">
      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-950">Balance activity</h2>
            <p className="mt-1 text-xs text-slate-500">Total ledger balance · last 12 months</p>
          </div>
          <select aria-label="Balance chart period" className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 outline-none" defaultValue="12">
            <option value="12">Last 12 months</option>
            <option value="6">Last 6 months</option>
          </select>
        </div>
        <div className="mt-7 flex h-64 items-end gap-2 border-b border-slate-100 pb-1 sm:gap-3">
          {bars.map((height, index) => (
            <div key={index} className="group flex h-full flex-1 items-end" title={`${height}%`}>
              <div className="w-full rounded-t-sm bg-blue-500/80 transition-colors group-hover:bg-blue-600" style={{ height: `${height}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] font-medium uppercase text-slate-400">
          <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
        </div>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-950">Recent activity</h2>
            <p className="mt-1 text-xs text-slate-500">Latest postings</p>
          </div>
          <button type="button" className="text-xs font-semibold text-blue-600 hover:text-blue-700">View all</button>
        </div>
        <div className="mt-5 divide-y divide-slate-100">
          {transactions.map((transaction) => (
            <div key={transaction.name} className="flex items-center gap-3 py-3.5 first:pt-0">
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${transaction.type === "credit" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"}`}>
                {transaction.type === "credit" ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">{transaction.name}</p>
                <p className="truncate text-xs text-slate-400">{transaction.meta}</p>
              </div>
              <p className={`text-sm font-semibold ${transaction.type === "credit" ? "text-emerald-600" : "text-slate-800"}`}>{transaction.amount}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  </div>
);

export default DashboardPage;
