import { Expense, FilterState } from '@/types'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { Badge } from '@/components/ui/Badge'

interface ExpenseTableProps {
  expenses: Expense[]
  sortBy: FilterState['sortBy']
  sortDir: FilterState['sortDir']
  onSort: (col: FilterState['sortBy']) => void
  onEdit: (expense: Expense) => void
  onDelete: (expense: Expense) => void
}

function SortIcon({ active, dir }: { active: boolean; dir: 'asc' | 'desc' }) {
  if (!active) {
    return (
      <svg className="h-3.5 w-3.5 text-slate-600" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 3L5 7h6L8 3zm0 10l3-4H5l3 4z" />
      </svg>
    )
  }
  return dir === 'asc' ? (
    <svg className="h-3.5 w-3.5 text-violet-400" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 3l-4 6h8L8 3z" />
    </svg>
  ) : (
    <svg className="h-3.5 w-3.5 text-violet-400" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 13l4-6H4l4 6z" />
    </svg>
  )
}

export function ExpenseTable({
  expenses,
  sortBy,
  sortDir,
  onSort,
  onEdit,
  onDelete,
}: ExpenseTableProps) {
  const cols: { key: FilterState['sortBy']; label: string }[] = [
    { key: 'date', label: 'Date' },
    { key: 'category', label: 'Category' },
    { key: 'amount', label: 'Amount' },
  ]

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700/60">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700/60 bg-slate-800/80">
            {cols.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-left font-medium text-slate-400 ${
                  col.key === 'amount' ? 'text-right' : ''
                }`}
              >
                <button
                  onClick={() => onSort(col.key)}
                  className="inline-flex items-center gap-1.5 hover:text-slate-200 transition-colors"
                >
                  {col.label}
                  <SortIcon active={sortBy === col.key} dir={sortDir} />
                </button>
              </th>
            ))}
            <th className="px-4 py-3 text-left font-medium text-slate-400">
              Description
            </th>
            <th className="px-4 py-3 text-right font-medium text-slate-400">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense, i) => (
            <tr
              key={expense.id}
              className={`border-b border-slate-700/40 transition-colors hover:bg-slate-700/30 ${
                i === expenses.length - 1 ? 'border-b-0' : ''
              }`}
            >
              <td className="whitespace-nowrap px-4 py-3.5 text-slate-400">
                {formatDate(expense.date)}
              </td>
              <td className="px-4 py-3.5">
                <Badge category={expense.category} />
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold text-slate-100">
                {formatCurrency(expense.amount)}
              </td>
              <td className="max-w-xs px-4 py-3.5 text-slate-300">
                <span className="block truncate">{expense.description}</span>
              </td>
              <td className="px-4 py-3.5">
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => onEdit(expense)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-600 hover:text-violet-400 transition-colors"
                    aria-label="Edit"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => onDelete(expense)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-600/20 hover:text-rose-400 transition-colors"
                    aria-label="Delete"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
