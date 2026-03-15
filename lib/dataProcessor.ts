import { NPSData, CategoryData, ScoreData, ThemeData, Filters } from './types'

export function processNPSData(data: NPSData[], filters: Filters) {
  // Apply filters
  let filteredData = data

  if (filters.category) {
    filteredData = filteredData.filter(d => d.category === filters.category)
  }

  if (filters.score !== null) {
    filteredData = filteredData.filter(d => d.score === filters.score)
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filteredData = filteredData.filter(d =>
      d.comment.toLowerCase().includes(searchLower) ||
      d.accountName.toLowerCase().includes(searchLower) ||
      d.scoreReason.toLowerCase().includes(searchLower)
    )
  }

  if (filters.theme) {
    filteredData = filteredData.filter(d => d.themes.includes(filters.theme!))
  }

  // Calculate category data
  const categoryMap = new Map<string, CategoryData>()
  data.forEach(item => {
    if (!categoryMap.has(item.category)) {
      categoryMap.set(item.category, {
        category: item.category,
        count: 0,
        percentage: 0,
        scoreDistribution: {}
      })
    }
    const catData = categoryMap.get(item.category)!
    catData.count++
    catData.scoreDistribution[item.score] = (catData.scoreDistribution[item.score] || 0) + 1
  })

  const categoryData = Array.from(categoryMap.values()).map(cat => ({
    ...cat,
    percentage: (cat.count / data.length) * 100
  }))

  // Calculate score data
  const scoreMap = new Map<number, number>()
  data.forEach(item => {
    scoreMap.set(item.score, (scoreMap.get(item.score) || 0) + 1)
  })

  const scoreData: ScoreData[] = Array.from(scoreMap.entries())
    .map(([score, count]) => ({
      score,
      count,
      percentage: (count / data.length) * 100
    }))
    .sort((a, b) => a.score - b.score)

  // Calculate theme data
  const themeMap = new Map<string, number>()
  data.forEach(item => {
    item.themes.forEach(theme => {
      themeMap.set(theme, (themeMap.get(theme) || 0) + 1)
    })
  })

  const themeData: ThemeData[] = Array.from(themeMap.entries())
    .map(([theme, count]) => ({
      theme,
      count,
      percentage: (count / data.length) * 100
    }))
    .sort((a, b) => b.count - a.count)

  return {
    categoryData,
    scoreData,
    themeData,
    filteredComments: filteredData
  }
}

export function calculateNPS(data: NPSData[]): number {
  const promoters = data.filter(d => d.score >= 9).length
  const detractors = data.filter(d => d.score <= 6).length
  return ((promoters - detractors) / data.length) * 100
}

export function getScoreColor(score: number): string {
  if (score >= 9) return '#22c55e' // green
  if (score >= 7) return '#eab308' // yellow
  return '#ef4444' // red
}
