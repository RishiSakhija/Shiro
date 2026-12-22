'use client'

import { useState } from 'react'
import { mockCategories } from '@/lib/mock-data'

export function CategoryFilter() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [expanded, setExpanded] = useState(true)

  const toggleCategory = (slug: string) => {
    setSelectedCategories(prev =>
      prev.includes(slug)
        ? prev.filter(s => s !== slug)
        : [...prev, slug]
    )
  }

  const toggleExpand = () => setExpanded(!expanded)

  return (
    <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-4">
      <button
        onClick={toggleExpand}
        className="flex items-center justify-between w-full mb-4 font-display font-semibold text-shiro-offwhite-900"
        aria-expanded={expanded}
      >
        <span>Categories</span>
        <svg className={`w-5 h-5 text-shiro-offwhite-500 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expanded && (
        <div className="space-y-2" role="group" aria-label="Category filters">
          {mockCategories.map(category => (
            <label key={category.id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category.slug)}
                onChange={() => toggleCategory(category.slug)}
                className="w-4 h-4 text-shiro-violet-600 border-shiro-offwhite-300 rounded focus:ring-shiro-violet-500"
              />
              <span className="text-sm text-shiro-offwhite-700">{category.name}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}