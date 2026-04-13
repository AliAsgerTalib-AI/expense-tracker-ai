import { Expense, CATEGORY_COLORS } from '@/types'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { Badge } from '@/components/ui/Badge'

interface ExpenseCardProps {
  expense: Expense
  onEdit: (expense: Expense) => void
  onDelete: (expense: Expense) => void
}

export function ExpenseCard({ expense, onEdit, onDelete }: ExpenseCardProps) {
  return (
    <div
      className="rounded-xl border border-slate-700 bg-slate-800/60 p-4 transition-colors hover:bg-slate-800"
      style={{ borderLeftColor: CATEGORY_COLORS[expense.category], borderLeftWidth: 3 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center gap-2 flex-wrap">
            <Badge category={expense.category} />
            <span className="text-xs text-slate-500">{formatDate(expense.date)}</span>
          </div>
          <p className="truncate text-sm font-medium text-slate-200">{expense.description}</p>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="text-base font-bold text-slate-100">
            {formatCurrency(expense.amount)}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(expense)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-700 hover:text-violet-400 transition-colors"
              aria-label="Edit expense"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(expense)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-600/20 hover:text-rose-400 transition-colors"
              aria-label="Delete expense"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
