'use client'

import { useState } from 'react'
import { Expense } from '@/types'
import { useExpenses } from '@/hooks/useExpenses'
import { useFilters } from '@/hooks/useFilters'
import { useExport } from '@/hooks/useExport'
import { computeSummary, computeCategoryBreakdown, computeDailyTrend } from '@/lib/analytics'
import { Header } from '@/components/layout/Header'
import { SummaryCards } from './SummaryCards'
import { SpendingChart } from './SpendingChart'
import { TrendChart } from './TrendChart'
import { ExpenseList } from '@/components/expenses/ExpenseList'
import { ExpenseForm } from '@/components/expenses/ExpenseForm'

export function Dashboard() {
  const { expenses, isLoaded, addExpense, editExpense, deleteExpense } = useExpenses()
  const { filters, setFilters, clearFilters, filteredExpenses, isFiltered } = useFilters(expenses)
  const { exportToCSV } = useExport(expenses)

  const [showForm, setShowForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)

  const summary = computeSummary(expenses)
  const categoryBreakdown = computeCategoryBreakdown(expenses)
  const dailyTrend = computeDailyTrend(expenses)

  function handleAdd() {
    setEditingExpense(null)
    setShowForm(true)
  }

  function handleEdit(expense: Expense) {
    setEditingExpense(expense)
    setShowForm(true)
  }

  function handleFormSave(data: Parameters<typeof addExpense>[0]) {
    if (editingExpense) {
      editExpense(editingExpense.id, data)
    } else {
      addExpense(data)
    }
  }

  function handleFormClose() {
    setShowForm(false)
    setEditingExpense(null)
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="mb-6 h-8 w-32 animate-pulse rounded-lg bg-slate-800" />
          <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-800" />
            ))}
          </div>
          <div className="h-64 animate-pulse rounded-2xl bg-slate-800" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Header onExport={exportToCSV} onAdd={handleAdd} expenseCount={expenses.length} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        {/* Summary cards */}
        <div className="mb-6">
          <SummaryCards summary={summary} />
        </div>

        {/* Charts */}
        {expenses.length > 0 && (
          <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-700/60 bg-slate-800/40 p-5">
              <h3 className="mb-4 text-sm font-semibold text-slate-300">
                Spending by Category
              </h3>
              <SpendingChart data={categoryBreakdown} />
            </div>
            <div className="rounded-2xl border border-slate-700/60 bg-slate-800/40 p-5">
              <h3 className="mb-4 text-sm font-semibold text-slate-300">
                30-Day Trend
              </h3>
              <TrendChart data={dailyTrend} />
            </div>
          </div>
        )}

        {/* Expense list */}
        <ExpenseList
          expenses={filteredExpenses}
          filters={filters}
          isFiltered={isFiltered}
          onFilterChange={setFilters}
          onFilterClear={clearFilters}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={deleteExpense}
        />
      </main>

      {/* Mobile FAB */}
      <button
        onClick={handleAdd}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-900/40 hover:bg-violet-500 transition-all sm:hidden"
        aria-label="Add expense"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>

      {/* Expense form modal */}
      {showForm && (
        <ExpenseForm
          expense={editingExpense ?? undefined}
          onSave={handleFormSave}
          onClose={handleFormClose}
        />
      )}
    </div>
  )
}
