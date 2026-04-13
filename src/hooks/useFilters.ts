'use client'

import { useState, useMemo, useCallback } from 'react'
import { parseISO, isWithinInterval, isValid } from 'date-fns'
import { Expense, FilterState, DEFAULT_FILTERS } from '@/types'

export function useFilters(expenses: Expense[]) {
  const [filters, setFiltersState] = useState<FilterState>(DEFAULT_FILTERS)

  const setFilters = useCallback((partial: Partial<FilterState>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }))
  }, [])

  const clearFilters = useCallback(() => {
    setFiltersState(DEFAULT_FILTERS)
  }, [])

  const isFiltered = useMemo(
    () => JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS),
    [filters]
  )

  const filteredExpenses = useMemo(() => {
    let result = [...expenses]

    // Search filter
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (e) =>
          e.description.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
    }

    // Category filter
    if (filters.category !== 'All') {
      result = result.filter((e) => e.category === filters.category)
    }

    // Date range filter
    if (filters.dateFrom || filters.dateTo) {
      const from = filters.dateFrom ? parseISO(filters.dateFrom) : new Date(0)
      const to = filters.dateTo ? parseISO(filters.dateTo) : new Date(8640000000000000)
      if (isValid(from) && isValid(to)) {
        result = result.filter((e) => {
          const d = parseISO(e.date)
          return isWithinInterval(d, { start: from, end: to })
        })
      }
    }

    // Sort
    result.sort((a, b) => {
      let primary = 0
      if (filters.sortBy === 'date') {
        primary = a.date.localeCompare(b.date)
      } else if (filters.sortBy === 'amount') {
        primary = a.amount - b.amount
      } else if (filters.sortBy === 'category') {
        primary = a.category.localeCompare(b.category)
      }
      if (primary !== 0) return filters.sortDir === 'asc' ? primary : -primary
      // Tiebreaker: createdAt descending
      return b.createdAt.localeCompare(a.createdAt)
    })

    return result
  }, [expenses, filters])

  return { filters, setFilters, clearFilters, filteredExpenses, isFiltered }
}
