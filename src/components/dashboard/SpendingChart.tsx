'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { CategoryBreakdown } from '@/types'
import { formatCurrency, formatPercent } from '@/lib/formatters'

interface SpendingChartProps {
  data: CategoryBreakdown[]
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: CategoryBreakdown }> }) {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div className="rounded-xl border border-slate-600 bg-slate-800 p-3 shadow-xl">
      <p className="mb-1 text-xs font-semibold text-slate-300">{item.payload.category}</p>
      <p className="text-sm font-bold text-slate-100">{formatCurrency(item.value)}</p>
      <p className="text-xs text-slate-500">{formatPercent(item.payload.percentage)} of total</p>
      <p className="text-xs text-slate-500">{item.payload.count} transaction{item.payload.count !== 1 ? 's' : ''}</p>
    </div>
  )
}

export function SpendingChart({ data }: SpendingChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[260px] items-center justify-center text-sm text-slate-500">
        No spending data yet
      </div>
    )
  }

  return (
    <div className="h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 4 }}>
          <XAxis
            dataKey="category"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.category}
                fill={`var(--color-cat-${entry.category.toLowerCase()})`}
                className="transition-opacity hover:opacity-80"
                style={{ fill: getComputedFill(entry.category) }}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function getComputedFill(category: string): string {
  const map: Record<string, string> = {
    Food: '#f59e0b',
    Transportation: '#3b82f6',
    Entertainment: '#ec4899',
    Shopping: '#10b981',
    Bills: '#f43f5e',
    Other: '#8b5cf6',
  }
  return map[category] ?? '#8b5cf6'
}
