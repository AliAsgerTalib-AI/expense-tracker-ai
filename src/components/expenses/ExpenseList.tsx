'use client'

import { useState } from 'react'
import { Expense, FilterState } from '@/types'
import { FilterBar } from './FilterBar'
import { ExpenseTable } from './ExpenseTable'
import { ExpenseCard } from './ExpenseCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { Button } from '@/components/ui/Button'

interface ExpenseListProps {
  expenses: Expense[]
  filters: FilterState
  isFiltered: boolean
  onFilterChange: (partial: Partial<FilterState>) => void
  onFilterClear: () => void
  onAdd: () => void
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => void
}

export function ExpenseList({
  expenses,
  filters,
  isFiltered,
  onFilterChange,
  onFilterClear,
  onAdd,
  onEdit,
  onDelete,
}: ExpenseListProps) {
  const [confirmDelete, setConfirmDelete] = useState<Expense | null>(null)

  function handleSort(col: FilterState['sortBy']) {
    if (filters.sortBy === col) {
      onFilterChange({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' })
    } else {
      onFilterChange({ sortBy: col, sortDir: 'desc' })
    }
  }

  function handleDeleteRequest(expense: Expense) {
    setConfirmDelete(expense)
  }

  function handleDeleteConfirm() {
    if (confirmDelete) {
      onDelete(confirmDelete.id)
      setConfirmDelete(null)
    }
  }

  return (
    <section>
      {/* Section header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-200">All Expenses</h2>
        <Button size="sm" onClick={onAdd} className="sm:hidden">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add
        </Button>
      </div>

      {/* Filter bar */}
      <div className="mb-4">
        <FilterBar
          filters={filters}
          onChange={onFilterChange}
          onClear={onFilterClear}
          isFiltered={isFiltered}
          resultCount={expenses.length}
        />
      </div>

      {/* Content */}
      {expenses.length === 0 ? (
        <EmptyState
          title={isFiltered ? 'No matching expenses' : 'No expenses yet'}
          description={
            isFiltered
              ? 'Try adjusting your filters to find what you\'re looking for.'
              : 'Add your first expense to start tracking your spending.'
          }
          actionLabel={isFiltered ? 'Clear filters' : 'Add Expense'}
          onAction={isFiltered ? onFilterClear : onAdd}
          filtered={isFiltered}
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block">
            <ExpenseTable
              expenses={expenses}
              sortBy={filters.sortBy}
              sortDir={filters.sortDir}
              onSort={handleSort}
              onEdit={onEdit}
              onDelete={handleDeleteRequest}
            />
          </div>

          {/* Mobile cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {expenses.map((e) => (
              <ExpenseCard
                key={e.id}
                expense={e}
                onEdit={onEdit}
                onDelete={handleDeleteRequest}
              />
            ))}
          </div>
        </>
      )}

      {/* Confirm delete dialog */}
      <ConfirmDialog
        isOpen={!!confirmDelete}
        title="Delete Expense"
        message={
          confirmDelete
            ? `Are you sure you want to delete "${confirmDelete.description}"? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmDelete(null)}
      />
    </section>
  )
}
