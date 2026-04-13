'use client'

import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { format } from 'date-fns'
import { Expense, ExpenseFormData } from '@/types'
import { loadExpenses, saveExpenses } from '@/lib/storage'

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setExpenses(loadExpenses())
    setIsLoaded(true)
  }, [])

  const persist = useCallback((next: Expense[]) => {
    setExpenses(next)
    saveExpenses(next)
  }, [])

  const addExpense = useCallback(
    (data: ExpenseFormData) => {
      const expense: Expense = {
        id: uuidv4(),
        date: data.date,
        amount: parseFloat(data.amount),
        category: data.category,
        description: data.description.trim(),
        createdAt: new Date().toISOString(),
      }
      persist([expense, ...expenses])
    },
    [expenses, persist]
  )

  const editExpense = useCallback(
    (id: string, data: ExpenseFormData) => {
      persist(
        expenses.map((e) =>
          e.id === id
            ? {
                ...e,
                date: data.date,
                amount: parseFloat(data.amount),
                category: data.category,
                description: data.description.trim(),
              }
            : e
        )
      )
    },
    [expenses, persist]
  )

  const deleteExpense = useCallback(
    (id: string) => {
      persist(expenses.filter((e) => e.id !== id))
    },
    [expenses, persist]
  )

  const today = format(new Date(), 'yyyy-MM-dd')

  return { expenses, isLoaded, addExpense, editExpense, deleteExpense, today }
}
