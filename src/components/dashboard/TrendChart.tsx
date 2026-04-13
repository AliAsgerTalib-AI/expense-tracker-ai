'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { DailyTrend } from '@/types'
import { formatCurrency } from '@/lib/formatters'

interface TrendChartProps {
  data: DailyTrend[]
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length || payload[0].value === 0) return null
  return (
    <div className="rounded-xl border border-slate-600 bg-slate-800 p-3 shadow-xl">
      <p className="mb-1 text-xs text-slate-400">{label}</p>
      <p className="text-sm font-bold text-slate-100">{formatCurrency(payload[0].value)}</p>
    </div>
  )
}

export function TrendChart({ data }: TrendChartProps) {
  const hasData = data.some((d) => d.amount > 0)

  if (!hasData) {
    return (
      <div className="flex h-[260px] items-center justify-center text-sm text-slate-500">
        No spending data in the last 30 days
      </div>
    )
  }

  // Show every ~5th label to avoid crowding
  const tickIndices = new Set(
    data
      .map((_, i) => i)
      .filter((i) => i === 0 || i === data.length - 1 || i % 5 === 0)
  )

  return (
    <div className="h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 4 }}>
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
            tickFormatter={(val, i) => (tickIndices.has(i) ? val : '')}
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#7c3aed', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <Area
            type="monotone"
            dataKey="amount"
            stroke="#7c3aed"
            strokeWidth={2}
            fill="url(#trendGradient)"
            dot={false}
            activeDot={{ r: 4, fill: '#7c3aed', stroke: '#c4b5fd', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
