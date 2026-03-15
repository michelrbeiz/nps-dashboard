# Deployment Guide for NPS Dashboard

## Quick Deploy to Vercel

Since Node.js/npm is not installed on your local system, here are the recommended deployment options:

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push to GitHub**:
   ```bash
   cd /Users/michel.rbeiz/Claude/nps-dashboard
   git init
   git add .
   git commit -m "Initial commit: NPS Dashboard"
   git branch -M main
   # Create a new repository on GitHub, then:
   git remote add origin https://github.com/YOUR_USERNAME/nps-dashboard.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Select your `nps-dashboard` repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Your dashboard will be live at `https://nps-dashboard-xxxxx.vercel.app`

### Option 2: Deploy with Vercel CLI (If you have Node.js elsewhere)

On a machine with Node.js installed:

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Navigate to project
cd /path/to/nps-dashboard

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Option 3: Deploy from Local Machine After Installing Node.js

1. **Install Node.js**:
   - Download from [nodejs.org](https://nodejs.org/)
   - Or use Homebrew: `brew install node`

2. **Install Dependencies**:
   ```bash
   cd /Users/michel.rbeiz/Claude/nps-dashboard
   npm install
   ```

3. **Test Locally**:
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```

4. **Deploy**:
   ```bash
   npm install -g vercel
   vercel login
   vercel --prod
   ```

## Integrating Real NPS Data

The dashboard currently uses sample data. To integrate your actual NPS data:

### Method 1: Replace Sample Data in page.tsx

Edit `app/page.tsx` and replace the `sampleData` array with data loaded from `/tmp/nps_full_dataset.json` (once the agent completes):

```typescript
import npsData from '@/data/nps_full_dataset.json'

export default function DashboardPage() {
  // Use npsData instead of sampleData
  const data = npsData
  // ... rest of component
}
```

### Method 2: Create an API Endpoint

1. Create `app/api/nps-data/route.ts`:
```typescript
import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  const dataPath = path.join(process.cwd(), 'data', 'nps_full_dataset.json')
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
  return NextResponse.json(data)
}
```

2. Update `app/page.tsx` to fetch from API:
```typescript
const [data, setData] = useState<NPSData[]>([])

useEffect(() => {
  fetch('/api/nps-data')
    .then(res => res.json())
    .then(setData)
}, [])
```

### Method 3: Connect to Slack API Directly

For real-time data, create an API route that fetches from Slack:

```typescript
// app/api/nps-data/route.ts
export async function GET() {
  // Use Slack API to fetch NPS feed data
  const response = await fetch('https://slack.com/api/conversations.history', {
    headers: {
      'Authorization': `Bearer ${process.env.SLACK_TOKEN}`
    }
  })
  // Process and return data
}
```

## Environment Variables

If using Slack API, add to Vercel:

1. Go to Project Settings > Environment Variables
2. Add:
   - `SLACK_TOKEN`: Your Slack bot token
   - `SLACK_CHANNEL_ID`: C04RV2CC8E7 (nps-feed channel)

## Monitoring Deployment

Once deployed to Vercel, you'll get:
- **Production URL**: `https://nps-dashboard-xxxxx.vercel.app`
- **Analytics**: Automatic in Vercel dashboard
- **Automatic HTTPS**: SSL certificates included
- **CI/CD**: Auto-deploys on git push
- **Preview Deployments**: Every branch gets a preview URL

## Troubleshooting

**Build Fails**: Check Vercel build logs for errors
**Data Not Showing**: Verify data file exists and is properly formatted
**Dark Mode Issues**: Check browser console for errors

## Next Steps

1. Wait for the background agent to complete NPS data extraction
2. Copy `/tmp/nps_full_dataset.json` to `data/nps_full_dataset.json` in the project
3. Update `app/page.tsx` to use real data
4. Deploy to Vercel
5. Share the URL with your team!
