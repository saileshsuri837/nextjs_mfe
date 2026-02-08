# 🏏 CricMesh - Next.js Micro-Frontend Monorepo

A cutting-edge micro-frontend architecture for a cricket application using Next.js 14, Module Federation, and Tailwind CSS.

## 📋 Architecture Overview

```
CricMesh (Root Monorepo)
├── shell (Host) - Port 3000
│   └── Consumes federated components from scorecard & commentary
├── scorecard (Remote) - Port 3001
│   └── Exposes <LiveScoreCard /> component
└── commentary (Remote) - Port 3002
    └── Exposes <AICommentary /> component + Gemini API integration
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

1. **Install dependencies for all apps:**
   ```bash
   npm install
   cd shell && npm install
   cd ../scorecard && npm install
   cd ../commentary && npm install
   cd ..
   ```

2. **Configure Gemini API (Optional):**
   - Get your free API key from [Google AI Studio](https://aistudio.google.com/)
   - Add it to `commentary/.env.local`:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

3. **Run all three apps simultaneously:**
   ```bash
   npm run dev
   ```

   This will start:
   - **Shell Host** on http://localhost:3000
   - **Scorecard Remote** on http://localhost:3001
   - **Commentary Remote** on http://localhost:3002

## 🏗️ Project Structure

### `shell/` - Main Host Application
- **Purpose:** Container application that orchestrates all remote components
- **Responsibilities:**
  - Main layout with sidebar navigation
  - Global authentication stub
  - Event bus for inter-component communication
  - "Switch Match" button to dispatch `CRIC_MATCH_CHANGE` events

### `scorecard/` - Live Scorecard Remote
- **Purpose:** Federated component displaying live cricket scores
- **Exposes:** `./LiveScoreCard` component
- **Features:**
  - Mock cricket data from `public/cricket-data.json`
  - Listens to `CRIC_MATCH_CHANGE` event
  - Displays batting/bowling stats, current batsman/bowler
  - Shows recent overs with ball-by-ball breakdown

### `commentary/` - AI Commentary Remote
- **Purpose:** Live commentary with AI-powered sarcastic summaries
- **Exposes:** `./AICommentary` component
- **Features:**
  - Live cricket commentary display
  - Gemini API integration at `/api/summarize`
  - Sarcastic summary generation (when API key is configured)
  - Match insights and entertainment metrics
  - Event listener for match changes

## 🔧 Module Federation Configuration

### Key Files
- `shell/next.config.js` - Host configuration with remote URLs
- `scorecard/next.config.js` - Exposes LiveScoreCard component
- `commentary/next.config.js` - Exposes AICommentary component

### Communication Bus
The shell app uses **Custom Events** for inter-component communication:
```typescript
// Dispatching from Shell
const event = new CustomEvent('CRIC_MATCH_CHANGE', {
  detail: { matchId: 'match_2' },
});
window.dispatchEvent(event);

// Listening in Remote Apps
window.addEventListener('CRIC_MATCH_CHANGE', (event) => {
  // Update component state
});
```

## 📊 Mock Cricket Data

The application includes static mock data in `public/cricket-data.json`:
- **match_1:** India vs Australia (ODI)
- **match_2:** Pakistan vs England (T20I)

Each match includes:
- Teams and scores
- Current batsman stats
- Current bowler stats
- Recent overs breakdown

## 🤖 Gemini API Integration

### Setup
1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Create a free API key
3. Add to `commentary/.env.local`

### Features
- POST `/api/summarize` - Generates sarcastic cricket commentary summaries
- Falls back to demo mode if API key is not configured
- Uses `@google/generative-ai` SDK

### Example Request
```bash
curl -X POST http://localhost:3002/api/summarize \
  -H "Content-Type: application/json" \
  -d '{"text": "Kohli hits a six!"}'
```

## 🎨 Styling

- **Tailwind CSS** for all components
- **Responsive Design** - Mobile, tablet, and desktop support
- **Color Scheme:**
  - Blue/Purple: Header and primary sections
  - Green: Batting team stats
  - Red: Bowling team stats
  - Amber: Batsman card
  - Indigo: Bowler card
  - Yellow: AI summary section

## 📦 Dependencies

### Root
- `@module-federation/nextjs-mf` - Module Federation plugin
- `webpack` - Build tool
- `concurrently` - Run multiple npm scripts

### Each App
- `next` ^14.0.0
- `react` ^19.0.0
- `react-dom` ^19.0.0
- `typescript` ^5
- `tailwindcss` ^3.3.0
- `autoprefixer` ^10
- Commentary only: `@google/generative-ai` ^0.3.0

## 🔄 Component Communication Flow

```
User Click "Switch Match" (Shell)
    ↓
Dispatch CRIC_MATCH_CHANGE event
    ↓
LiveScoreCard listens & updates ← Scorecard App
AICommentary listens & updates ← Commentary App
    ↓
Both components re-render with new match data
```

## 🚀 Build & Deployment

### Build All Apps
```bash
npm run build
```

### Development Tips
- Each app hot-reloads independently
- Browser DevTools can inspect module federation graph
- Check network tab for `remoteEntry.js` files
- Use `__webpack_modules__` to debug module federation

## 📝 Available Scripts

```bash
# Root level
npm run dev          # Start all 3 apps concurrently
npm run build        # Build all 3 apps

# Per app (e.g., shell)
cd shell
npm run dev          # Dev server
npm run build        # Production build
npm run start        # Start production build
npm run lint         # Run ESLint
```

## 🐛 Troubleshooting

### Remote components not loading
1. Ensure all 3 apps are running on correct ports (3000, 3001, 3002)
2. Check browser console for CORS or network errors
3. Verify `remoteEntry.js` is accessible at expected URLs
4. Clear browser cache and rebuild

### Gemini API errors
1. Verify API key is set in `.env.local`
2. Check API key quota at Google AI Studio
3. Review API rate limits
4. Falls back to demo mode automatically if key is missing

### Port conflicts
- Shell: Change `next dev` to `next dev -p 3000` (default is 3000)
- Scorecard: Already runs on `-p 3001`
- Commentary: Already runs on `-p 3002`

## 🎯 Next Steps

1. ✅ Deploy shell to main platform (Vercel, Netlify, etc.)
2. ✅ Deploy scorecard and commentary remotes separately
3. ✅ Update remote URLs in `shell/next.config.js` for production
4. ✅ Add authentication middleware
5. ✅ Implement real cricket API data source
6. ✅ Add WebSocket for live updates
7. ✅ Implement error boundaries and fallbacks

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Module Federation NextJS](https://nextjs.org/docs/app/building-your-application/deploying/remote-patterns)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Google Generative AI](https://ai.google.dev/docs)

## 📄 License

ISC

---

**Built with ❤️ by the CricMesh Team | February 2026**
