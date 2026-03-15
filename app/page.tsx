'use client'

import { useState, useMemo } from 'react'
import { NPSData, CategoryData } from '@/lib/types'
import { MarimekkoChart } from '@/components/MarimekkoChart'
import { CommentsList } from '@/components/CommentsList'
import { FilterPanel } from '@/components/FilterPanel'
import { StatsCards } from '@/components/StatsCards'
import { processNPSData } from '@/lib/dataProcessor'

// Real NPS data from Slack #nps-feed channel
import npsDataImport from '@/data/nps_data.json'
const npsData = npsDataImport as NPSData[]

export default function DashboardPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedScore, setSelectedScore] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null)

  // Process data
  const { categoryData, scoreData, themeData, filteredComments } = useMemo(() => {
    return processNPSData(npsData, {
      category: selectedCategory,
      score: selectedScore,
      search: searchQuery,
      theme: selectedTheme
    })
  }, [selectedCategory, selectedScore, searchQuery, selectedTheme])

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(selectedCategory === category ? null : category)
  }

  const handleScoreClick = (score: number) => {
    setSelectedScore(selectedScore === score ? null : score)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            NPS Customer Feedback Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Interactive analysis of {npsData.length} customer feedback responses (Jan 16 - Mar 15, 2026)
          </p>
        </header>

        <StatsCards data={npsData} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
          <div className="lg:col-span-1">
            <FilterPanel
              themes={themeData}
              selectedTheme={selectedTheme}
              onThemeSelect={setSelectedTheme}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              selectedScore={selectedScore}
              onReset={() => {
                setSelectedCategory(null)
                setSelectedScore(null)
                setSearchQuery('')
                setSelectedTheme(null)
              }}
            />
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                NPS Distribution by Category (Marimekko Chart)
              </h2>
              <MarimekkoChart
                data={categoryData}
                scoreData={scoreData}
                onCategoryClick={handleCategoryClick}
                onScoreClick={handleScoreClick}
                selectedCategory={selectedCategory}
                selectedScore={selectedScore}
              />
            </div>

            <CommentsList
              comments={filteredComments}
              selectedCategory={selectedCategory}
              selectedScore={selectedScore}
              selectedTheme={selectedTheme}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
