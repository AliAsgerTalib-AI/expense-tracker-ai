export type Category =
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other'

export const CATEGORIES: Category[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
]

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: '#f59e0b',
  Transportation: '#3b82f6',
  Entertainment: '#ec4899',
  Shopping: '#10b981',
  Bills: '#f43f5e',
  Other: '#8b5cf6',
}

export const CATEGORY_BG: Record<Category, string> = {
  Food: 'rgba(245,158,11,0.15)',
  Transportation: 'rgba(59,130,246,0.15)',
  Entertainment: 'rgba(236,72,153,0.15)',
  Shopping: 'rgba(16,185,129,0.15)',
  Bills: 'rgba(244,63,94,0.15)',
  Other: 'rgba(139,92,246,0.15)',
}

export interface Expense {
  id: string
  date: string        // "yyyy-MM-dd"
  amount: number
  category: Category
  description: string
  createdAt: string   // ISO timestamp
}

export interface ExpenseFormData {
  date: string
  amount: string
  category: Category
  description: string
}

export type FormErrors = Partial<Record<keyof ExpenseFormData, string>>

export interface FilterState {
  search: string
  category: Category | 'All'
  dateFrom: string
  dateTo: string
  sortBy: 'date' | 'amount' | 'category'
  sortDir: 'asc' | 'desc'
}

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: 'All',
  dateFrom: '',
  dateTo: '',
  sortBy: 'date',
  sortDir: 'desc',
}

export interface ExpenseSummary {
  totalAllTime: number
  totalThisMonth: number
  avgPerDay: number
  topCategory: Category | null
  topCategoryAmount: number
  expenseCount: number
}

export interface CategoryBreakdown {
  category: Category
  amount: number
  percentage: number
  count: number
}

export interface DailyTrend {
  date: string
  amount: number
}
