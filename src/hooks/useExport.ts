'use client'

import { useCallback } from 'react'
import { format } from 'date-fns'
import { Expense } from '@/types'

function escapeCsvField(value: string): string {
  const escaped = value.replace(/"/g, '""')
  return `"${escaped}"`
}

export function useExport(expenses: Expense[]) {
  const exportToCSV = useCallback(() => {
    const headers = ['Date', 'Description', 'Category', 'Amount']
    const rows = expenses.map((e) => [
      escapeCsvField(e.date),
      escapeCsvField(e.description),
      escapeCsvField(e.category),
      e.amount.toFixed(2),
    ])

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `expenses-${format(new Date(), 'yyyy-MM-dd')}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }, [expenses])

  return { exportToCSV }
}
