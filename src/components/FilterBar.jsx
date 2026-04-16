/**
 * @fileoverview FilterBar bileşeni
 * Durum filtresi, kategori filtresi ve sıralama seçeneklerini sunar
 */

import { FILTER_OPTIONS, SORT_OPTIONS, CATEGORIES } from '../interfaces/Task'

/**
 * @param {{
 *   filter: string, onFilterChange: Function,
 *   sort: string, onSortChange: Function,
 *   categoryFilter: string, onCategoryFilterChange: Function,
 * }} props
 */
export default function FilterBar({ filter, onFilterChange, sort, onSortChange, categoryFilter, onCategoryFilterChange }) {
  return (
    <div className="space-y-3">
      {/* Durum filtreleri */}
      <div className="flex gap-1 p-1 bg-surface rounded-lg border border-border">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onFilterChange(opt.value)}
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
              filter === opt.value
                ? 'bg-card text-zinc-100 shadow-sm border border-border'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Kategori & Sıralama */}
      <div className="flex gap-2">
        {/* Kategori seçici */}
        <div className="relative flex-1">
          <select
            value={categoryFilter}
            onChange={(e) => onCategoryFilterChange(e.target.value)}
            className="input-field text-sm pr-8 appearance-none cursor-pointer"
            style={{ colorScheme: 'dark' }}
          >
            <option value="all">Tüm Kategoriler</option>
            {Object.entries(CATEGORIES).map(([key, val]) => (
              <option key={key} value={key}>
                {val.emoji} {val.label}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Sıralama seçici */}
        <div className="relative flex-1">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="input-field text-sm pr-8 appearance-none cursor-pointer"
            style={{ colorScheme: 'dark' }}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
