'use client'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { Expense, ExpenseFormData, FormErrors, CATEGORIES, Category } from '@/types'
import { validateExpenseForm } from '@/lib/validators'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'

interface ExpenseFormProps {
  expense?: Expense
  onSave: (data: ExpenseFormData) => void
  onClose: () => void
}

const defaultForm = (): ExpenseFormData => ({
  date: format(new Date(), 'yyyy-MM-dd'),
  amount: '',
  category: 'Food' as Category,
  description: '',
})

export function ExpenseForm({ expense, onSave, onClose }: ExpenseFormProps) {
  const [form, setForm] = useState<ExpenseFormData>(
    expense
      ? {
          date: expense.date,
          amount: expense.amount.toString(),
          category: expense.category,
          description: expense.description,
        }
      : defaultForm()
  )
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  // Re-validate on change after first submit attempt
  useEffect(() => {
    if (submitted) {
      setErrors(validateExpenseForm(form))
    }
  }, [form, submitted])

  function handleChange(field: keyof ExpenseFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    const errs = validateExpenseForm(form)
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      onSave(form)
      onClose()
    }
  }

  const isEditing = !!expense
  const hasErrors = Object.keys(errors).length > 0

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={isEditing ? 'Edit Expense' : 'Add Expense'}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {/* Date + Amount row */}
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={(e) => handleChange('date', e.target.value)}
            error={errors.date}
          />
          <Input
            label="Amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => handleChange('amount', e.target.value)}
            error={errors.amount}
          />
        </div>

        {/* Category */}
        <Select
          label="Category"
          value={form.category}
          onChange={(e) => handleChange('category', e.target.value)}
          error={errors.category}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>

        {/* Description */}
        <Input
          label="Description"
          type="text"
          placeholder="What did you spend on?"
          maxLength={100}
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          error={errors.description}
          hint={`${form.description.length}/100`}
        />

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-1">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitted && hasErrors}>
            {isEditing ? 'Save Changes' : 'Add Expense'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
