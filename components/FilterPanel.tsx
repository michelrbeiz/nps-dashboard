'use client'

import { ThemeData } from '@/lib/types'
import { Search, X } from 'lucide-react'

interface FilterPanelProps {
  themes: ThemeData[]
  selectedTheme: string | null
  onThemeSelect: (theme: string | null) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCategory: string | null
  selectedScore: number | null
  onReset: () => void
}

export function FilterPanel({
  themes,
  selectedTheme,
  onThemeSelect,
  searchQuery,
  onSearchChange,
  selectedCategory,
  selectedScore,
  onReset
}: FilterPanelProps) {
  const hasFilters = selectedTheme || searchQuery || selectedCategory || selectedScore !== null

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Filters</h2>
        {hasFilters && (
          <button
            onClick={onReset}
            className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Reset
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Search Comments
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Active Filters */}
      {hasFilters && (
        <div className="mb-6 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Active Filters:
          </div>
          <div className="space-y-1 text-sm">
            {selectedCategory && (
              <div className="text-gray-600 dark:text-gray-400">
                • Category: <span className="font-semibold">{selectedCategory}</span>
              </div>
            )}
            {selectedScore !== null && (
              <div className="text-gray-600 dark:text-gray-400">
                • Score: <span className="font-semibold">{selectedScore}</span>
              </div>
            )}
            {selectedTheme && (
              <div className="text-gray-600 dark:text-gray-400">
                • Theme: <span className="font-semibold">{selectedTheme}</span>
              </div>
            )}
            {searchQuery && (
              <div className="text-gray-600 dark:text-gray-400">
                • Search: <span className="font-semibold">"{searchQuery}"</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Themes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Filter by Theme
        </label>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {themes.map(({ theme, count, percentage }) => (
            <button
              key={theme}
              onClick={() => onThemeSelect(selectedTheme === theme ? null : theme)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                selectedTheme === theme
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                  : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">{theme}</span>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {count} ({percentage.toFixed(1)}%)
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
