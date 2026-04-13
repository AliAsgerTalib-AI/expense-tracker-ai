import { ExpenseSummary } from '@/types'
import { formatCurrency } from '@/lib/formatters'

interface SummaryCardsProps {
  summary: ExpenseSummary
}

interface CardProps {
  label: string
  value: string
  sub?: string
  icon: React.ReactNode
  accent?: boolean
}

function Card({ label, value, sub, icon, accent }: CardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        accent
          ? 'border-violet-500/30 bg-violet-600/10'
          : 'border-slate-700/60 bg-slate-800/60'
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {label}
        </span>
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
            accent ? 'bg-violet-600/20 text-violet-400' : 'bg-slate-700/60 text-slate-400'
          }`}
        >
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold tracking-tight text-slate-100">{value}</div>
      {sub && <div className="mt-1 text-xs text-slate-500">{sub}</div>}
    </div>
  )
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <Card
        label="Total Spent"
        value={formatCurrency(summary.totalAllTime)}
        sub={`${summary.expenseCount} expense${summary.expenseCount !== 1 ? 's' : ''}`}
        icon={
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />
      <Card
        label="This Month"
        value={formatCurrency(summary.totalThisMonth)}
        sub="Current month"
        accent
        icon={
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        }
      />
      <Card
        label="Daily Average"
        value={formatCurrency(summary.avgPerDay)}
        sub="This month so far"
        icon={
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        }
      />
      <Card
        label="Top Category"
        value={summary.topCategory ?? '—'}
        sub={summary.topCategory ? formatCurrency(summary.topCategoryAmount) : 'No data'}
        icon={
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        }
      />
    </div>
  )
}
