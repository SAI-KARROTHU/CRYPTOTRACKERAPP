# Contributing to CryptoPulse

Thank you for your interest in contributing to CryptoPulse! This document provides guidelines and instructions for contributing.

## 🌟 How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the behavior
- **Expected vs actual behavior**
- **Screenshots** if applicable
- **Environment details** (OS, browser, Node version)

**Example:**
```markdown
**Bug**: Sparkline chart not displaying on mobile

**Steps to Reproduce:**
1. Open app on mobile device
2. Navigate to home page
3. Observe sparkline column

**Expected:** Chart visible
**Actual:** Empty space

**Environment:** iOS 16, Safari
```

### Suggesting Features

Feature suggestions are welcome! Please provide:

- **Use case**: Why is this feature needed?
- **Proposed solution**: How should it work?
- **Alternatives considered**: Other approaches
- **Additional context**: Screenshots, mockups

### Pull Requests

1. **Fork** the repository
2. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Commit** with clear messages:
   ```bash
   git commit -m "feat: add amazing feature"
   ```
6. **Push** to your fork:
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

---

## 📋 Development Guidelines

### Code Style

- **TypeScript**: Strict mode enabled
- **Formatting**: Consistent indentation (2 spaces)
- **Naming**: 
  - Components: PascalCase (`CoinDetail`)
  - Functions/variables: camelCase (`formatPrice`)
  - Constants: UPPER_SNAKE_CASE (`RATE_LIMIT_DELAY`)
  - Files: Match component name or descriptive

### Component Structure

```tsx
import { useState } from 'react';
import type { ComponentProps } from '../types';

interface Props {
  // Props definition
}

export default function Component({ prop }: Props) {
  // 1. Hooks
  const [state, setState] = useState();
  
  // 2. Event handlers
  const handleClick = () => {};
  
  // 3. Effects
  useEffect(() => {}, []);
  
  // 4. Render
  return <div>...</div>;
}
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Test additions/changes
- `chore:` Build process or auxiliary tool changes

**Examples:**
```bash
feat: add multi-currency support
fix: resolve sparkline rendering issue on mobile
docs: update API documentation
refactor: extract chart logic to custom hook
test: add unit tests for format utilities
```

---

## 🧪 Testing Requirements

### Before Submitting PR

- [ ] All existing tests pass: `npm run test`
- [ ] E2E tests pass: `npm run test:e2e`
- [ ] No ESLint errors: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] Changes tested manually in browser
- [ ] Responsive design verified (mobile, tablet, desktop)
- [ ] Dark mode tested
- [ ] Accessibility checked (keyboard navigation)

### Writing Tests

**Unit Tests** (Vitest):
```typescript
import { describe, it, expect } from 'vitest';
import { formatPrice } from '../utils/format';

describe('formatPrice', () => {
  it('should format large prices correctly', () => {
    expect(formatPrice(1234.56)).toBe('$1,234.56');
  });
});
```

**E2E Tests** (Playwright):
```typescript
import { test, expect } from '@playwright/test';

test('should display coin details', async ({ page }) => {
  await page.goto('/coin/bitcoin');
  await expect(page.getByText('Bitcoin')).toBeVisible();
});
```

---

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/       # React contexts (theme, etc.)
├── hooks/          # Custom React hooks
├── pages/          # Route components
├── services/       # API clients and external services
├── tests/          # Test files
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

### Adding New Components

1. Create file in `src/components/ComponentName.tsx`
2. Define TypeScript props interface
3. Export as default
4. Add to parent component

### Adding New Pages

1. Create file in `src/pages/PageName.tsx`
2. Add route in `src/App.tsx`:
   ```tsx
   <Route path="/new-page" element={<PageName />} />
   ```
3. Add navigation link in `src/components/Layout.tsx`

### Adding New Hooks

1. Create file in `src/hooks/useHookName.ts`
2. Follow naming convention: `use` prefix
3. Include TypeScript types
4. Add tests

---

## 🎨 Design Guidelines

### Tailwind CSS

Use utility classes consistently:

```tsx
// ✅ Good
<div className="flex items-center space-x-4 bg-white dark:bg-gray-800 rounded-lg p-4">

// ❌ Avoid inline styles
<div style={{ display: 'flex', gap: '1rem' }}>
```

### Responsive Design

Mobile-first approach:

```tsx
// ✅ Good
<div className="text-sm md:text-base lg:text-lg">

// ❌ Desktop-first
<div className="text-lg md:text-sm">
```

### Dark Mode

Always include dark mode variants:

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
```

---

## 🔧 Common Tasks

### Adding a New API Endpoint

1. Update `src/services/api.ts`:
```typescript
async getNewData(params: Params): Promise<Data> {
  return this.rateLimitedRequest(async () => {
    const response = await this.client.get<Data>('/endpoint', { params });
    return response.data;
  });
}
```

2. Add TypeScript types in `src/types/`

3. Use with React Query:
```typescript
const { data } = useQuery({
  queryKey: ['new-data', params],
  queryFn: () => coinGeckoAPI.getNewData(params),
});
```

### Adding a New Theme Color

1. Edit `tailwind.config.js`:
```javascript
colors: {
  accent: {
    500: '#ff6b6b',
    600: '#ee5a52',
  }
}
```

2. Use in components:
```tsx
<button className="bg-accent-500 hover:bg-accent-600">
```

---

## 🚀 Deployment

### Before Merging to Main

- [ ] All tests passing
- [ ] No console errors or warnings
- [ ] Performance verified (Lighthouse score)
- [ ] Documentation updated
- [ ] CHANGELOG.md updated

### Version Bumping

Follow [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0 → 2.0.0): Breaking changes
- **MINOR** (1.0.0 → 1.1.0): New features (backwards compatible)
- **PATCH** (1.0.0 → 1.0.1): Bug fixes

Update version in:
1. `package.json`
2. `CHANGELOG.md`
3. `README.md` badges

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Query Guide](https://tanstack.com/query/latest/docs/react/overview)
- [CoinGecko API](https://www.coingecko.com/en/api/documentation)

---

## 💬 Questions?

- **General questions**: Open a GitHub Discussion
- **Bug reports**: Create an Issue
- **Feature requests**: Create an Issue with "enhancement" label

---

## 🎯 Areas Needing Contribution

### High Priority
- [ ] Unit test coverage (target: 80%)
- [ ] Accessibility improvements
- [ ] Performance optimizations
- [ ] Mobile UX enhancements

### Medium Priority
- [ ] Multi-language support (i18n)
- [ ] Portfolio tracking feature
- [ ] News integration
- [ ] Advanced charts

### Nice to Have
- [ ] Keyboard shortcuts
- [ ] Customizable dashboard
- [ ] Export functionality
- [ ] Social sharing

---

## ⚖️ Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Accept constructive criticism
- Focus on what's best for the community

---

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to CryptoPulse! 🚀**

Every contribution, no matter how small, makes a difference.
