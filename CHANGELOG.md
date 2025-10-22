# Changelog

All notable changes to CryptoPulse will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-21

### 🎉 Initial Release

#### Added
- **Market List Page**
  - Display top 250 cryptocurrencies with pagination
  - Real-time price updates every 60 seconds
  - Sortable columns (rank, price, change, market cap, volume)
  - Debounced search functionality
  - List and grid view modes
  - 7-day price sparklines

- **Coin Detail Page**
  - Comprehensive coin information and statistics
  - Interactive price charts with 6 time ranges (24h to max)
  - Market data (market cap, volume, supply)
  - Price statistics (24h high/low, ATH/ATL)
  - External links (website, blockchain explorers)
  - About section with coin description

- **Watchlist System**
  - Add/remove coins to personal watchlist
  - localStorage persistence
  - Cross-tab synchronization
  - Real-time updates
  - Empty state with call-to-action

- **Price Alert System**
  - Set price alerts (above/below thresholds)
  - Background monitoring every 15 seconds
  - Browser push notifications
  - In-app toast notifications
  - Auto-disable alerts when triggered
  - localStorage persistence

- **Theme System**
  - Dark and light mode support
  - System preference detection
  - Toggle button in header
  - localStorage persistence
  - Smooth transitions

- **UI/UX Features**
  - Responsive design (mobile-first)
  - Accessible navigation (ARIA labels, keyboard support)
  - Loading states with skeleton loaders
  - Error handling and empty states
  - Smooth animations with Framer Motion
  - Toast notifications

#### Technical
- **Frontend Stack**
  - React 18.2 with TypeScript
  - Vite 5.0 for fast builds
  - Tailwind CSS 3.4 for styling
  - React Router 6.21 for routing
  - TanStack Query 5.17 for state management
  - Recharts 2.10 for charts
  - Axios 1.6 for HTTP requests

- **API Integration**
  - CoinGecko API v3 client
  - Rate limiting queue (1.5s delay between requests)
  - Retry logic with exponential backoff
  - 429 error handling
  - Request cancellation

- **Performance Optimizations**
  - React Query caching (30-60s stale times)
  - Debounced search (300ms)
  - Memoized chart data
  - Background refetch on intervals

- **Testing**
  - Vitest configuration for unit tests
  - Playwright for E2E testing
  - Test coverage for utilities
  - 7 E2E test scenarios
  - GitHub Actions CI/CD pipeline

- **Documentation**
  - Comprehensive README.md
  - FEATURES.md with detailed specifications
  - DEPLOYMENT.md with hosting guides
  - QUICK_REFERENCE.md for developers
  - PROJECT_SUMMARY.md for overview
  - API documentation
  - Component hierarchy

#### Developer Experience
- TypeScript strict mode
- ESLint configuration
- Prettier-ready setup
- Git hooks ready
- Environment variables support
- Hot module replacement (HMR)

---

## [Unreleased]

### Planned Features
- Portfolio tracking (buy/sell tracking)
- News aggregation
- Advanced charting (candlesticks, indicators)
- Multi-currency support (EUR, GBP, JPY)
- Social sentiment analysis
- Comparison view (side-by-side coins)
- Export data (CSV, PDF)
- Mobile app (React Native)

### Premium Features (Proposal)
- OAuth authentication (Google, GitHub)
- Server-side persistence for cross-device sync
- Advanced alert types (% change, market cap milestones)
- Cloud backup and recovery
- Advanced analytics and insights
- Social features (shared watchlists)

---

## Version History

- **1.0.0** (2025-10-21) - Initial release with all core features

---

## Notes

- All API calls use CoinGecko free tier
- Browser notification support requires user permission
- localStorage used for client-side persistence
- Production-ready and deployment-ready

---

**Latest Version**: 1.0.0
**Release Date**: October 21, 2025
**Status**: ✅ Stable
