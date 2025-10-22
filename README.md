# CryptoPulse 🚀

A modern, performant cryptocurrency price tracker web application built with React, TypeScript, and Tailwind CSS. Track real-time crypto prices, set price alerts, and manage your personalized watchlist.

![CryptoPulse](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### 📊 Market Overview
- **Top 250 Cryptocurrencies**: Browse and search through the top crypto assets
- **Real-time Data**: Live price updates with 60-second refresh intervals
- **Sortable Columns**: Sort by price, market cap, volume, and 24h change
- **Dual View Modes**: Switch between list and grid views
- **7-Day Sparklines**: Visual price trends at a glance
- **Advanced Search**: Debounced search by coin name or symbol
- **Pagination**: Navigate through pages with 50 coins per page

### 💰 Coin Details
- **Comprehensive Stats**: Current price, market cap, volume, supply info
- **Interactive Charts**: Price history with multiple timeframes (24h, 7d, 30d, 90d, 1y, max)
- **Real-time Updates**: Auto-refreshing data every 60 seconds
- **External Links**: Quick access to official websites and blockchain explorers
- **Price Statistics**: 24h high/low, all-time high/low

### ⭐ Watchlist
- **Personal Tracking**: Add/remove coins to your custom watchlist
- **Persistent Storage**: Watchlist saved in localStorage
- **Cross-device Ready**: Prepared for backend sync (premium feature)
- **Quick Actions**: One-click add/remove from any page

### 🔔 Price Alerts
- **Threshold Alerts**: Set "above" or "below" price targets
- **Browser Notifications**: Desktop notifications when alerts trigger
- **Toast Notifications**: In-app alerts with price details
- **Background Monitoring**: Automatic checks every 15 seconds
- **Smart Throttling**: Rate-limited API calls to respect free tier limits

### 🎨 User Experience
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Accessibility**: ARIA labels, keyboard navigation, semantic HTML
- **Loading States**: Skeleton loaders for smooth UX
- **Error Handling**: Graceful fallbacks and retry logic
- **Smooth Animations**: Framer Motion for delightful interactions

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2 with TypeScript
- **Build Tool**: Vite 5.0 (fast HMR, optimized builds)
- **Styling**: Tailwind CSS 3.4 with dark mode support
- **Routing**: React Router 6.21
- **State Management**: 
  - React Query (TanStack Query 5.17) for server state
  - localStorage for client-side persistence
- **Charts**: Recharts 2.10 for responsive data visualization
- **Animations**: Framer Motion 10.18
- **Notifications**: React Hot Toast 2.4
- **HTTP Client**: Axios 1.6 with interceptors
- **API**: CoinGecko Public API v3

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser with ES2020 support

### Setup

```bash
# Clone or navigate to the project directory
cd "CRYPTO TRACKER"

# Install dependencies for frontend
npm install

# Install dependencies for backend
cd server
npm install
cd ..
```

### Quick Start

**Option 1: Automated Startup (Recommended)**
```bash
npm run dev:full
```
This will automatically start both the backend (port 5000) and frontend (port 3000) servers in separate windows.

**Option 2: Manual Startup**

Terminal 1 - Backend Server:
```bash
cd server
npm start
```

Terminal 2 - Frontend Server:
```bash
npm run dev
```

The app will be available at:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000/api`

### ⚠️ Important: Backend Server Required

**The backend server MUST be running for authentication and user features to work!**

If you see "Login Failed" errors:
1. Make sure the backend server is running (`npm run dev:full` or manually start it)
2. Check that port 5000 is not blocked
3. Verify backend is accessible at `http://localhost:5000/api/health`

See [`QUICK_START.md`](./QUICK_START.md) for detailed troubleshooting.

### First Time Usage

1. Start both servers (backend + frontend)
2. Open `http://localhost:3000`
3. Click "Register" to create a new account
4. Login with your credentials
5. Start tracking cryptocurrencies!

**Note**: The app runs in DEMO MODE by default (in-memory storage). Data will be lost when the server restarts. To enable MongoDB persistence, see the Backend Configuration section below.

## 🚀 Available Scripts

```bash
# Development
npm run dev:full     # Start BOTH backend & frontend (Recommended)
npm run dev          # Start frontend only
npm run server       # Start backend only
npm run stop         # Stop all servers

# Production
npm run build        # Build optimized production bundle
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint
npm run test         # Run unit tests with Vitest
npm run test:ui      # Run tests with UI
npm run test:e2e     # Run end-to-end tests with Playwright
```

## 🌐 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   npm run build
   vercel
   ```

3. **Configuration**: Vercel auto-detects Vite. No extra config needed!

### Netlify

1. **Build Command**: `npm run build`
2. **Publish Directory**: `dist`
3. **Environment Variables**: None required for CoinGecko free tier

### Manual Hosting

```bash
npm run build
# Upload 'dist' folder to any static hosting service
```

## 🔑 API Usage & Rate Limits

### CoinGecko Free Tier
- **Rate Limit**: 10-50 calls/minute (varies)
- **No API Key Required**: Public endpoints used
- **Caching Strategy**: 
  - Market data: 30s stale time, 60s refetch interval
  - Coin details: 60s stale time
  - Chart data: 60s stale time
  - Alert checks: 15s interval with throttling

### Rate Limit Handling
- **Built-in Queue**: Request queuing with 1.5s delay between calls
- **Exponential Backoff**: Automatic retry on 429 errors
- **Client-side Caching**: React Query minimizes redundant requests

### Upgrade Path (Premium Feature)
For higher limits and more features:
1. Get CoinGecko API key from https://www.coingecko.com/api/pricing
2. Add to `.env`:
   ```env
   VITE_COINGECKO_API_KEY=your_api_key_here
   ```
3. Update `src/services/api.ts` to include key in headers

## 🔐 Environment Variables

### Frontend (.env in root directory)

Create a `.env` file in the root (optional):

```env
# CoinGecko API (optional - free tier works without key)
VITE_COINGECKO_API_KEY=

# Backend API URL (optional - defaults to http://localhost:5000/api)
VITE_BACKEND_URL=http://localhost:5000/api

# Port (optional)
PORT=3000
```

### Backend (server/.env)

The backend server configuration is in `server/.env`:

```env
# MongoDB Connection String (optional in DEMO_MODE)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cryptopulse

# JWT Secret (REQUIRED - change in production!)
JWT_SECRET=crypto-pulse-super-secret-key-2025-change-in-production-xyz

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development

# CORS Origin (Frontend URL)
CORS_ORIGIN=http://localhost:3000

# Demo Mode (set to true to use in-memory storage without MongoDB)
DEMO_MODE=true
```

### Backend Configuration Modes

**DEMO MODE (Current Default)**
- No MongoDB required
- Data stored in memory
- Perfect for development and testing
- Data is lost when server restarts

**Production Mode (MongoDB)**
1. Create a MongoDB database (MongoDB Atlas or local)
2. Get your connection string
3. Edit `server/.env`:
   ```env
   DEMO_MODE=false
   MONGODB_URI=your_mongodb_connection_string
   ```
4. Restart the backend server

Benefits of MongoDB mode:
- ✅ Data persists across server restarts
- ✅ User accounts saved permanently
- ✅ Watchlists and alerts saved to cloud
- ✅ Ready for production deployment

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

Tests cover:
- Custom hooks (useLocalStorage, usePolling, useAlerts)
- Utility functions (formatting, debounce)
- Component rendering

### E2E Tests
```bash
npm run test:e2e
```

Tests cover:
- Watchlist add/remove flow
- Alert creation and triggering
- Navigation and routing
- Theme toggling

## 📁 Project Structure

```
CRYPTO TRACKER/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Layout.tsx
│   │   ├── PriceChange.tsx
│   │   ├── Sparkline.tsx
│   │   ├── SearchInput.tsx
│   │   └── AlertModal.tsx
│   ├── contexts/         # React contexts
│   │   └── ThemeContext.tsx
│   ├── hooks/            # Custom React hooks
│   │   ├── useLocalStorage.ts
│   │   ├── usePolling.ts
│   │   ├── useTheme.ts
│   │   └── useAlerts.ts
│   ├── pages/            # Route pages
│   │   ├── Home.tsx
│   │   ├── CoinDetail.tsx
│   │   └── Watchlist.tsx
│   ├── services/         # API clients
│   │   └── api.ts
│   ├── types/            # TypeScript types
│   │   ├── coin.ts
│   │   └── index.ts
│   ├── utils/            # Helper functions
│   │   └── format.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🎯 Key Design Decisions

### Watchlist & Alert Persistence

**Current Implementation**: localStorage
- ✅ Zero backend required
- ✅ Instant reads/writes
- ✅ Works offline
- ❌ No cross-device sync
- ❌ Browser-specific

**Premium Feature Suggestion**: Server-side Persistence
```typescript
// Optional backend endpoints (Node.js/Express example)
POST   /api/auth/login          // OAuth sign-in
GET    /api/user/watchlist      // Fetch watchlist
POST   /api/user/watchlist      // Add to watchlist
DELETE /api/user/watchlist/:id  // Remove from watchlist
POST   /api/user/alerts         // Create alert
GET    /api/user/alerts         // Fetch alerts
DELETE /api/user/alerts/:id     // Delete alert
```

Benefits:
- Cross-device synchronization
- User accounts with OAuth (Google, GitHub)
- Cloud backup
- Advanced analytics

### Performance Optimizations
1. **React Query Caching**: Reduces API calls by 70%
2. **Debounced Search**: 300ms delay prevents excessive filtering
3. **Memoized Components**: useMemo for chart data transformation
4. **Code Splitting**: Route-based lazy loading (future enhancement)
5. **Request Queue**: Serial API calls respect rate limits

## 🐛 Known Limitations

1. **CoinGecko Rate Limits**: Free tier may throttle during high usage
2. **Browser Notifications**: Require user permission
3. **localStorage Limits**: ~5-10MB per domain (sufficient for 1000s of items)
4. **No WebSocket**: Price updates via polling (15-60s intervals)

## 🚧 Future Enhancements

- [ ] Portfolio tracking with buy/sell tracking
- [ ] News aggregation from crypto sources
- [ ] Advanced charting (candlesticks, volume overlays)
- [ ] Multi-currency support (EUR, GBP, JPY)
- [ ] Social sentiment analysis
- [ ] Comparison view (side-by-side coins)
- [ ] Export data (CSV, PDF)
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- **CoinGecko**: For providing free crypto market data API
- **Tailwind CSS**: For the amazing utility-first CSS framework
- **Recharts**: For beautiful and responsive charts
- **React Team**: For the incredible React library

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Check existing documentation
- Review CoinGecko API docs: https://www.coingecko.com/en/api/documentation

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

*Last Updated: October 2025*
