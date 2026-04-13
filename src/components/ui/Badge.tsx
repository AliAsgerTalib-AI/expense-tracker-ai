import { Category, CATEGORY_COLORS, CATEGORY_BG } from '@/types'

interface BadgeProps {
  category: Category
  className?: string
}

export function Badge({ category, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
      style={{
        color: CATEGORY_COLORS[category],
        backgroundColor: CATEGORY_BG[category],
        border: `1px solid ${CATEGORY_COLORS[category]}30`,
      }}
    >
      {category}
    </span>
  )
}
