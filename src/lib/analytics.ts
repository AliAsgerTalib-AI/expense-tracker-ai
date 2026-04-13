import {
  parseISO,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  subDays,
  format,
  eachDayOfInterval,
} from 'date-fns'
import {
  Expense,
  Category,
  CATEGORIES,
  ExpenseSummary,
  CategoryBreakdown,
  DailyTrend,
} from '@/types'
import { formatShortDate } from './formatters'

export function computeSummary(expenses: Expense[]): ExpenseSummary {
  const now = new Date()
  const monthStart = startOfMonth(now)
  const monthEnd = endOfMonth(now)

  let totalAllTime = 0
  let totalThisMonth = 0
  const categoryTotals: Record<string, number> = {}

  for (const e of expenses) {
    totalAllTime += e.amount
    const expDate = parseISO(e.date)
    if (isWithinInterval(expDate, { start: monthStart, end: monthEnd })) {
      totalThisMonth += e.amount
    }
    categoryTotals[e.category] = (categoryTotals[e.category] ?? 0) + e.amount
  }

  // Average per day in current month (days elapsed so far, min 1)
  const daysElapsed = Math.max(now.getDate(), 1)
  const avgPerDay = totalThisMonth / daysElapsed

  // Top category
  let topCategory: Category | null = null
  let topCategoryAmount = 0
  for (const [cat, amt] of Object.entries(categoryTotals)) {
    if (amt > topCategoryAmount) {
      topCategoryAmount = amt
      topCategory = cat as Category
    }
  }

  return {
    totalAllTime,
    totalThisMonth,
    avgPerDay,
    topCategory,
    topCategoryAmount,
    expenseCount: expenses.length,
  }
}

export function computeCategoryBreakdown(expenses: Expense[]): CategoryBreakdown[] {
  const totals: Record<string, { amount: number; count: number }> = {}

  for (const e of expenses) {
    if (!totals[e.category]) totals[e.category] = { amount: 0, count: 0 }
    totals[e.category].amount += e.amount
    totals[e.category].count += 1
  }

  const grandTotal = expenses.reduce((s, e) => s + e.amount, 0)

  return CATEGORIES.filter((cat) => totals[cat])
    .map((cat) => ({
      category: cat,
      amount: totals[cat].amount,
      percentage: grandTotal > 0 ? totals[cat].amount / grandTotal : 0,
      count: totals[cat].count,
    }))
    .sort((a, b) => b.amount - a.amount)
}

export function computeDailyTrend(expenses: Expense[], days = 30): DailyTrend[] {
  const now = new Date()
  const start = subDays(now, days - 1)

  // Build lookup: "yyyy-MM-dd" → amount
  const byDate: Record<string, number> = {}
  for (const e of expenses) {
    if (!byDate[e.date]) byDate[e.date] = 0
    byDate[e.date] += e.amount
  }

  return eachDayOfInterval({ start, end: now }).map((day) => {
    const key = format(day, 'yyyy-MM-dd')
    return {
      date: formatShortDate(key),
      amount: byDate[key] ?? 0,
    }
  })
}
