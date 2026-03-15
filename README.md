# NPS Dashboard - Toast Customer Feedback Analysis

Interactive visualization dashboard for analyzing Toast NPS customer feedback data with Marimekko charts and deep-dive capabilities.

## Features

- **Marimekko Chart**: Visual representation of NPS scores across restaurant categories
- **Interactive Filtering**: Filter by category, score, theme, or search text
- **Deep Dive Analysis**: Click on any segment to explore specific customer comments
- **Real-time Statistics**: NPS score calculation, promoter/detractor breakdown
- **Theme Classification**: Automatic categorization of feedback by themes
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Mode Support**: Toggle between light and dark themes

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun package manager

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
# or
bun install
```

### Development

```bash
# Run development server
npm run dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Build the application
npm run build
# or
yarn build
# or
bun run build

# Start production server
npm start
# or
yarn start
# or
bun start
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

## Data Integration

To integrate real NPS data, replace the sample data in `app/page.tsx` with your actual data source:

```typescript
// Option 1: Load from API
const [data, setData] = useState<NPSData[]>([])

useEffect(() => {
  fetch('/api/nps-data')
    .then(res => res.json())
    .then(setData)
}, [])

// Option 2: Import from JSON file
import npsData from '@/data/nps-data.json'
```

## Project Structure

```
nps-dashboard/
├── app/
│   ├── page.tsx          # Main dashboard page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── MarimekkoChart.tsx    # Marimekko visualization
│   ├── CommentsList.tsx      # Comments display
│   ├── FilterPanel.tsx       # Filtering controls
│   └── StatsCards.tsx        # Statistics cards
├── lib/
│   ├── types.ts          # TypeScript types
│   └── dataProcessor.ts  # Data processing utilities
└── public/               # Static assets
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Icon library
- **Recharts**: (Optional) For additional charts

## License

MIT

## Support

For issues or questions, please contact the development team.
