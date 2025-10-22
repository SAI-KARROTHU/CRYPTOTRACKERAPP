# CryptoPulse Deployment Guide

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Deploy to Vercel (Recommended)

### Option 1: Vercel CLI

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

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite settings
6. Click "Deploy"

**Build Settings** (auto-detected):
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

---

## Deploy to Netlify

### Option 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Option 2: Netlify UI

1. Push code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

### Netlify Configuration File

Create `netlify.toml` in root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Deploy to GitHub Pages

### Setup

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

### Update `vite.config.ts`

```typescript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Replace with your repo name
  server: {
    port: 3000,
  },
})
```

### Deploy

```bash
npm run deploy
```

### Enable GitHub Pages

1. Go to repository settings
2. Navigate to "Pages"
3. Select source: "gh-pages" branch
4. Click "Save"

---

## Deploy to Static Hosting (Manual)

### Build

```bash
npm run build
```

This creates a `dist/` folder with:
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── vite.svg
└── vite.svg
```

### Upload to Host

Upload the entire `dist/` folder contents to:
- **AWS S3 + CloudFront**
- **Google Cloud Storage**
- **Azure Static Web Apps**
- **DigitalOcean App Platform**
- **Cloudflare Pages**
- **Firebase Hosting**

---

## Environment Variables

### Development (.env)

```env
# Optional: CoinGecko API Key (for higher rate limits)
VITE_COINGECKO_API_KEY=your_api_key_here

# Optional: Custom port
PORT=3000
```

### Production (Vercel/Netlify)

Add environment variables in your hosting dashboard:
- `VITE_COINGECKO_API_KEY` (optional)

**Important**: Vite only exposes variables prefixed with `VITE_`

---

## Custom Domain

### Vercel
1. Go to project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Netlify
1. Go to site settings
2. Navigate to "Domain management"
3. Click "Add custom domain"
4. Follow DNS configuration steps

---

## Performance Optimization

### Before Deploy Checklist

- [ ] Run `npm run build` successfully
- [ ] Test with `npm run preview`
- [ ] Check for console errors
- [ ] Verify responsive design
- [ ] Test dark/light mode
- [ ] Confirm API rate limits
- [ ] Enable HTTPS
- [ ] Set up CDN caching

### Recommended Headers

```
# In netlify.toml or vercel.json
Cache-Control: public, max-age=31536000, immutable (for /assets/*)
Cache-Control: no-cache (for index.html)
```

### Vercel Configuration (vercel.json)

```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## Monitoring & Analytics

### Recommended Tools

1. **Vercel Analytics** (built-in)
2. **Google Analytics**
3. **Sentry** (error tracking)
4. **LogRocket** (session replay)

### Add Google Analytics

```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Routing Issues (404 on refresh)

Add redirect rules to handle SPA routing:

**Netlify** (`_redirects` in `public/`):
```
/*    /index.html   200
```

**Vercel** (auto-handled, or add to `vercel.json`):
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

### API Rate Limiting

If you hit CoinGecko rate limits:
1. Get API key from CoinGecko
2. Add to environment variables
3. Update `src/services/api.ts` to include key in headers

```typescript
headers: {
  'Accept': 'application/json',
  'x-cg-demo-api-key': import.meta.env.VITE_COINGECKO_API_KEY || '',
}
```

---

## SSL/HTTPS

- **Vercel**: Automatic HTTPS
- **Netlify**: Automatic HTTPS
- **Custom hosting**: Use Let's Encrypt or Cloudflare

---

## Continuous Deployment

### Automatic Deploys on Git Push

**Vercel/Netlify**: Automatically deploy on push to main branch

**GitHub Actions** (already configured):
- Runs tests on PR
- Deploys on merge to main

---

## Scaling Considerations

### For High Traffic

1. **CDN**: Use Cloudflare or similar
2. **API Caching**: Implement Redis for API responses
3. **Backend**: Add Node.js/Express for server-side caching
4. **Database**: PostgreSQL for user data (premium feature)
5. **Load Balancer**: For multiple instances

### Cost Estimates

- **Vercel Free Tier**: 100GB bandwidth/month
- **Netlify Free Tier**: 100GB bandwidth/month
- **CoinGecko Free**: 10-50 calls/minute
- **CoinGecko Pro**: $129/month for higher limits

---

## Post-Deployment Checklist

- [ ] Custom domain configured
- [ ] HTTPS enabled
- [ ] DNS records updated
- [ ] Environment variables set
- [ ] Error tracking setup
- [ ] Analytics configured
- [ ] Social media cards (og:image)
- [ ] Robots.txt configured
- [ ] Sitemap generated
- [ ] Performance tested (Lighthouse)

---

## Support

For deployment issues:
- Vercel: [vercel.com/docs](https://vercel.com/docs)
- Netlify: [docs.netlify.com](https://docs.netlify.com)
- Vite: [vitejs.dev](https://vitejs.dev)

---

**Happy Deploying! 🚀**
