# CryptoPulse - Quick Reference

## 🚀 Essential Commands

```bash
# Development
npm run dev              # Start dev server at localhost:3000

# Production
npm run build            # Create production build in dist/
npm run preview          # Preview production build

# Testing
npm run test             # Run unit tests
npm run test:ui          # Run tests with UI
npm run test:e2e         # Run E2E tests with Playwright

# Code Quality
npm run lint             # Run ESLint
```

---

## 📂 Key Files to Know

```
src/
├── services/api.ts          # CoinGecko API client
├── hooks/useAlerts.ts       # Alert system logic
├── hooks/useLocalStorage.ts # Persistent storage hook
├── pages/Home.tsx           # Market list page
├── pages/CoinDetail.tsx     # Coin detail page
├── pages/Watchlist.tsx      # Watchlist page
└── types/                   # TypeScript definitions
```

---

## 🔧 Common Customizations

### Change API Rate Limits
Edit `src/services/api.ts`:
```typescript
private readonly RATE_LIMIT_DELAY = 1500; // milliseconds
```

### Adjust Refresh Intervals
Edit component `useQuery` calls:
```typescript
refetchInterval: 60000, // milliseconds
staleTime: 30000,
```

### Modify Alert Check Frequency
Edit `src/hooks/useAlerts.ts`:
```typescript
interval: 15000, // milliseconds
```

### Change Coins Per Page
Edit `src/pages/Home.tsx`:
```typescript
const [perPage] = useState(50); // coins per page
```

### Update Theme Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: { /* your colors */ }
}
```

---

## 🌐 API Endpoints Reference

### Market Data
```
GET /coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true
```

### Coin Details
```
GET /coins/{id}?localization=false&tickers=false&market_data=true
```

### Price Chart
```
GET /coins/{id}/market_chart?vs_currency=usd&days=7&interval=daily
```

---

## 💾 localStorage Keys

```javascript
'watchlist'  // Array of { coinId, addedAt }
'alerts'     // Array of Alert objects
'theme'      // 'light' | 'dark'
```

---

## 🎨 Custom CSS Classes

```css
.card           /* Card container */
.btn            /* Base button */
.btn-primary    /* Primary button */
.btn-secondary  /* Secondary button */
.input          /* Input field */
.price-up       /* Green price text */
.price-down     /* Red price text */
.skeleton       /* Loading placeholder */
```

---

## 🔍 Component Props Quick Reference

### PriceChange
```tsx
<PriceChange 
  change={5.25}         // number
  className=""          // optional
/>
```

### Sparkline
```tsx
<Sparkline 
  data={[1,2,3]}       // number[]
  change={2.5}         // number
  className=""         // optional
/>
```

### SearchInput
```tsx
<SearchInput 
  onSearch={(q) => {}} // (query: string) => void
  placeholder=""       // optional
  className=""         // optional
/>
```

### AlertModal
```tsx
<AlertModal 
  isOpen={true}                      // boolean
  onClose={() => {}}                 // () => void
  onSubmit={(type, price) => {}}     // (type, price) => void
  coinName="Bitcoin"                 // string
  currentPrice={50000}               // number
/>
```

---

## 🐛 Quick Troubleshooting

### Issue: API Rate Limit Errors
**Solution**: Increase `RATE_LIMIT_DELAY` in `api.ts`

### Issue: Charts Not Showing
**Solution**: Check Recharts import and data format

### Issue: Theme Not Persisting
**Solution**: Check localStorage permissions in browser

### Issue: Notifications Not Working
**Solution**: Request permission with `Notification.requestPermission()`

### Issue: Build Fails
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Desktops */
xl: 1280px  /* Large screens */
```

---

## 🎯 Performance Tips

1. **Reduce API Calls**: Increase cache times
2. **Optimize Images**: Use WebP format for icons
3. **Code Split**: Lazy load routes with `React.lazy()`
4. **Debounce More**: Increase search debounce time
5. **Memoize**: Use `useMemo` for expensive calculations

---

## 🔒 Security Considerations

- ✅ No sensitive data in localStorage
- ✅ HTTPS-only in production
- ✅ Input sanitization with DOMPurify (for descriptions)
- ✅ Rate limiting to prevent abuse
- ⚠️ Don't commit `.env` files

---

## 📊 Useful Utilities

### Format Price
```typescript
import { formatPrice } from './utils/format';
formatPrice(1234.56) // "$1,234.56"
```

### Format Market Cap
```typescript
import { formatMarketCap } from './utils/format';
formatMarketCap(1000000000) // "$1.00B"
```

### Debounce Function
```typescript
import { debounce } from './utils/format';
const debouncedFn = debounce(() => {...}, 300);
```

---

## 🎨 Theme CSS Variables

```css
/* Light mode */
--toast-bg: #ffffff
--toast-color: #000000

/* Dark mode */
--toast-bg: #1f2937
--toast-color: #ffffff
```

---

## 📖 Learning Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Query](https://tanstack.com/query/latest)
- [Recharts](https://recharts.org/en-US)
- [CoinGecko API](https://www.coingecko.com/en/api/documentation)

---

**Quick Start**: `npm install && npm run dev`

**Deploy**: `vercel` or `netlify deploy`

**Help**: Check README.md or FEATURES.md
