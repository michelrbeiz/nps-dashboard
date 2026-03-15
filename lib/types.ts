export interface NPSData {
  score: number
  scoreReason: string
  comment: string
  email: string
  guid: string
  accountName: string
  goLiveDate: string
  category: string
  country: string
  timestamp: string
  themes: string[]
}

export interface CategoryData {
  category: string
  count: number
  percentage: number
  scoreDistribution: { [key: number]: number }
}

export interface ScoreData {
  score: number
  count: number
  percentage: number
}

export interface ThemeData {
  theme: string
  count: number
  percentage: number
}

export interface Filters {
  category: string | null
  score: number | null
  search: string
  theme: string | null
}
