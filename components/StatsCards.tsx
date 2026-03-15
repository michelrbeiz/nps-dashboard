'use client'

import { NPSData } from '@/lib/types'
import { calculateNPS } from '@/lib/dataProcessor'
import { TrendingUp, MessageSquare, ThumbsUp, ThumbsDown } from 'lucide-react'

interface StatsCardsProps {
  data: NPSData[]
}

export function StatsCards({ data }: StatsCardsProps) {
  const npsScore = calculateNPS(data)
  const promoters = data.filter(d => d.score >= 9).length
  const passives = data.filter(d => d.score >= 7 && d.score <= 8).length
  const detractors = data.filter(d => d.score <= 6).length

  const promoterPercentage = (promoters / data.length) * 100
  const detractorPercentage = (detractors / data.length) * 100

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* NPS Score */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">NPS Score</h3>
          <TrendingUp className="w-5 h-5 text-blue-500" />
        </div>
        <div className="text-3xl font-bold text-gray-900 dark:text-white">
          {npsScore.toFixed(1)}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {npsScore >= 50 ? 'Excellent' : npsScore >= 0 ? 'Good' : 'Needs Improvement'}
        </p>
      </div>

      {/* Total Responses */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Responses</h3>
          <MessageSquare className="w-5 h-5 text-purple-500" />
        </div>
        <div className="text-3xl font-bold text-gray-900 dark:text-white">{data.length}</div>
        <p className="text-xs text-gray-500 mt-1">Customer feedback entries</p>
      </div>

      {/* Promoters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Promoters</h3>
          <ThumbsUp className="w-5 h-5 text-green-500" />
        </div>
        <div className="text-3xl font-bold text-green-600">{promoters}</div>
        <p className="text-xs text-gray-500 mt-1">
          {promoterPercentage.toFixed(1)}% (Score 9-10)
        </p>
      </div>

      {/* Detractors */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Detractors</h3>
          <ThumbsDown className="w-5 h-5 text-red-500" />
        </div>
        <div className="text-3xl font-bold text-red-600">{detractors}</div>
        <p className="text-xs text-gray-500 mt-1">
          {detractorPercentage.toFixed(1)}% (Score 0-6)
        </p>
      </div>
    </div>
  )
}
