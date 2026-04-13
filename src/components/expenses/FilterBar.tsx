'use client'

import { FilterState, CATEGORIES, Category } from '@/types'

interface FilterBarProps {
  filters: FilterState
  onChange: (partial: Partial<FilterState>) => void
  onClear: () => void
  isFiltered: boolean
  resultCount: number
}

export function FilterBar({
  filters,
  onChange,
  onClear,
  isFiltered,
  resultCount,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
      {/* Search */}
      <div className="relative flex-1 min-w-[180px]">
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search expenses..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          className="w-full rounded-xl border border-slate-700 bg-slate-800/60 py-2 pl-9 pr-3 text-sm text-slate-200 placeholder-slate-500 transition-colors focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
        />
      </div>

      {/* Category */}
      <select
        value={filters.category}
        onChange={(e) => onChange({ category: e.target.value as Category | 'All' })}
        className="rounded-xl border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-200 transition-colors focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
      >
        <option value="All">All Categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Date from */}
      <input
        type="date"
        value={filters.dateFrom}
        onChange={(e) => onChange({ dateFrom: e.target.value })}
        className="rounded-xl border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-200 transition-colors focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
        aria-label="From date"
        title="From date"
      />

      {/* Date to */}
      <input
        type="date"
        value={filters.dateTo}
        onChange={(e) => onChange({ dateTo: e.target.value })}
        className="rounded-xl border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-200 transition-colors focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
        aria-label="To date"
        title="To date"
      />

      {/* Result count + clear */}
      <div className="flex items-center gap-3 ml-auto">
        <span className="text-xs text-slate-500 whitespace-nowrap">
          {resultCount} {resultCount === 1 ? 'expense' : 'expenses'}
        </span>
        {isFiltered && (
          <button
            onClick={onClear}
            className="text-xs text-violet-400 hover:text-violet-300 transition-colors whitespace-nowrap"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
