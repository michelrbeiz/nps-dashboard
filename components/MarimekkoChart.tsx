'use client'

import { CategoryData, ScoreData } from '@/lib/types'
import { getScoreColor } from '@/lib/dataProcessor'

interface MarimekkoChartProps {
  data: CategoryData[]
  scoreData: ScoreData[]
  onCategoryClick: (category: string) => void
  onScoreClick: (score: number) => void
  selectedCategory: string | null
  selectedScore: number | null
}

export function MarimekkoChart({
  data,
  scoreData,
  onCategoryClick,
  onScoreClick,
  selectedCategory,
  selectedScore
}: MarimekkoChartProps) {
  const chartHeight = 400
  const chartWidth = '100%'

  // Calculate cumulative widths for categories
  let cumulativeWidth = 0
  const categoriesWithPosition = data.map(cat => {
    const startX = cumulativeWidth
    const width = cat.percentage
    cumulativeWidth += width
    return { ...cat, startX, width }
  })

  return (
    <div className="space-y-6">
      {/* Main Marimekko Chart */}
      <div className="relative" style={{ height: chartHeight }}>
        <svg width="100%" height={chartHeight} className="border border-gray-200 dark:border-gray-700 rounded-lg">
          {categoriesWithPosition.map((cat) => {
            const totalCategoryScores = Object.values(cat.scoreDistribution).reduce((a, b) => a + b, 0)
            let cumulativeHeight = 0

            return (
              <g key={cat.category}>
                {/* Draw score segments for each category */}
                {Object.entries(cat.scoreDistribution)
                  .sort(([a], [b]) => Number(b) - Number(a)) // Sort by score descending
                  .map(([scoreStr, count]) => {
                    const score = Number(scoreStr)
                    const heightPercentage = (count / totalCategoryScores) * 100
                    const y = (cumulativeHeight / 100) * chartHeight
                    const height = (heightPercentage / 100) * chartHeight
                    cumulativeHeight += heightPercentage

                    const isSelected =
                      (selectedCategory === cat.category || !selectedCategory) &&
                      (selectedScore === score || selectedScore === null)

                    return (
                      <rect
                        key={`${cat.category}-${score}`}
                        x={`${cat.startX}%`}
                        y={y}
                        width={`${cat.width}%`}
                        height={height}
                        fill={getScoreColor(score)}
                        opacity={isSelected ? 0.9 : 0.3}
                        stroke="#fff"
                        strokeWidth={1}
                        className="cursor-pointer hover:opacity-100 transition-opacity"
                        onClick={() => {
                          onCategoryClick(cat.category)
                          onScoreClick(score)
                        }}
                      >
                        <title>{`${cat.category} - Score ${score}: ${count} responses (${((count / cat.count) * 100).toFixed(1)}%)`}</title>
                      </rect>
                    )
                  })}

                {/* Category label */}
                <text
                  x={`${cat.startX + cat.width / 2}%`}
                  y={chartHeight - 10}
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-xs font-semibold cursor-pointer"
                  onClick={() => onCategoryClick(cat.category)}
                >
                  {cat.category}
                </text>
                <text
                  x={`${cat.startX + cat.width / 2}%`}
                  y={chartHeight - 25}
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-xs cursor-pointer"
                  onClick={() => onCategoryClick(cat.category)}
                >
                  {cat.count} ({cat.percentage.toFixed(1)}%)
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: getScoreColor(10) }}></div>
          <span className="text-sm">Promoters (9-10)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: getScoreColor(7) }}></div>
          <span className="text-sm">Passives (7-8)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: getScoreColor(0) }}></div>
          <span className="text-sm">Detractors (0-6)</span>
        </div>
      </div>

      {/* Score Distribution Bar */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold mb-2">Overall Score Distribution</h3>
        <div className="flex gap-1 h-12">
          {scoreData.map(({ score, count, percentage }) => (
            <div
              key={score}
              className="flex-1 cursor-pointer hover:opacity-80 transition-opacity relative group"
              style={{
                backgroundColor: getScoreColor(score),
                opacity: selectedScore === score || selectedScore === null ? 1 : 0.3
              }}
              onClick={() => onScoreClick(score)}
            >
              <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
                {score}
              </div>
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                {count}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
