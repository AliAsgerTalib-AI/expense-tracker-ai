import { parseISO, isValid, isAfter, addDays } from 'date-fns'
import { ExpenseFormData, FormErrors, CATEGORIES } from '@/types'

export function validateExpenseForm(data: ExpenseFormData): FormErrors {
  const errors: FormErrors = {}

  // Date validation
  if (!data.date) {
    errors.date = 'Date is required'
  } else {
    const parsed = parseISO(data.date)
    if (!isValid(parsed)) {
      errors.date = 'Invalid date'
    } else if (isAfter(parsed, addDays(new Date(), 1))) {
      errors.date = 'Date cannot be more than 1 day in the future'
    }
  }

  // Amount validation
  if (!data.amount) {
    errors.amount = 'Amount is required'
  } else {
    const num = parseFloat(data.amount)
    if (isNaN(num) || num <= 0) {
      errors.amount = 'Amount must be a positive number'
    } else if (num > 1_000_000) {
      errors.amount = 'Amount cannot exceed $1,000,000'
    }
  }

  // Category validation
  if (!data.category || !CATEGORIES.includes(data.category)) {
    errors.category = 'Please select a valid category'
  }

  // Description validation
  if (!data.description || data.description.trim().length < 2) {
    errors.description = 'Description must be at least 2 characters'
  } else if (data.description.length > 100) {
    errors.description = 'Description cannot exceed 100 characters'
  }

  return errors
}
