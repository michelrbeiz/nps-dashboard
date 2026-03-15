'use client'

import { NPSData } from '@/lib/types'
import { getScoreColor } from '@/lib/dataProcessor'
import { Calendar, Building2, Globe, Tag } from 'lucide-react'

interface CommentsListProps {
  comments: NPSData[]
  selectedCategory: string | null
  selectedScore: number | null
  selectedTheme: string | null
}

export function CommentsList({
  comments,
  selectedCategory,
  selectedScore,
  selectedTheme
}: CommentsListProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Customer Comments ({comments.length})
        </h2>
        {(selectedCategory || selectedScore !== null || selectedTheme) && (
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Filtered:{' '}
            {selectedCategory && <span className="font-semibold">{selectedCategory}</span>}
            {selectedScore !== null && <span className="font-semibold ml-2">Score: {selectedScore}</span>}
            {selectedTheme && <span className="font-semibold ml-2">{selectedTheme}</span>}
          </div>
        )}
      </div>

      <div className="space-y-4 max-h-[800px] overflow-y-auto">
        {comments.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No comments match your current filters
          </div>
        ) : (
          comments.map((comment, idx) => (
            <div
              key={`${comment.guid}-${idx}`}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white font-bold text-lg"
                    style={{ backgroundColor: getScoreColor(comment.score) }}
                  >
                    {comment.score}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {comment.accountName}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {comment.scoreReason}
                    </p>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  {new Date(comment.timestamp).toLocaleDateString()}
                </div>
              </div>

              <p className="text-gray-800 dark:text-gray-200 mb-3 italic">
                "{comment.comment}"
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  <span>{comment.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <span>{comment.country}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Go-Live: {comment.goLiveDate}</span>
                </div>
              </div>

              {comment.themes.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {comment.themes.map(theme => (
                    <span
                      key={theme}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs"
                    >
                      <Tag className="w-3 h-3" />
                      {theme}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
