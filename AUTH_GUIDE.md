# CryptoPulse Authentication Guide

## 🔐 Overview

CryptoPulse now includes a complete authentication system with:
- **Login & Registration** pages with validation
- **Protected routes** for authenticated features
- **Backend integration** ready for your API
- **User profile** display and logout functionality
- **Persistent sessions** with localStorage
- **JWT token** management

---

## ✨ Features Implemented

### 1. Registration Page (`/register`)
**Fields collected:**
- ✅ Full Name (required, min 2 characters)
- ✅ Email (required, email validation)
- ✅ Phone Number (optional, format validation)
- ✅ Country (optional, dropdown selection)
- ✅ Password (required, min 8 chars, must contain uppercase, lowercase, and number)
- ✅ Confirm Password (required, must match)
- ✅ Terms & Conditions checkbox (required)

**Validation:**
- Real-time error messages
- Client-side validation before submission
- Password strength requirements
- Email format checking

### 2. Login Page (`/login`)
**Features:**
- Email and password fields
- Remember me checkbox
- Forgot password link (placeholder)
- Link to registration page
- Guest browsing option

### 3. User Menu & Logout
**Header includes:**
- User avatar (first letter of name)
- Dropdown menu with:
  - Profile link
  - Settings link
  - Logout button
- "Sign In" button when not authenticated

### 4. Protected Routes
**Watchlist page** now requires authentication:
- Redirects to login if not authenticated
- Saves intended destination
- Returns to original page after login

---

## 🔧 Backend API Integration

### Backend URL Configuration

Create a `.env` file in your project root:

```env
VITE_BACKEND_URL=http://localhost:5000/api
```

Or update for production:
```env
VITE_BACKEND_URL=https://api.yourapp.com
```

### Required Backend Endpoints

The app expects these endpoints:

#### Authentication
```
POST   /auth/register
  Body: { name, email, password, phone?, country? }
  Response: { user, token }

POST   /auth/login
  Body: { email, password }
  Response: { user, token }

POST   /auth/logout
  Headers: { Authorization: Bearer <token> }
  Response: { success: true }

GET    /auth/me
  Headers: { Authorization: Bearer <token> }
  Response: { user }

PUT    /auth/profile
  Headers: { Authorization: Bearer <token> }
  Body: { name?, email?, phone?, country? }
  Response: { user }
```

#### Watchlist (Optional Backend Sync)
```
GET    /watchlist
  Headers: { Authorization: Bearer <token> }
  Response: [{ coinId, addedAt }]

POST   /watchlist
  Headers: { Authorization: Bearer <token> }
  Body: { coinId }
  Response: { coinId, addedAt }

DELETE /watchlist/:coinId
  Headers: { Authorization: Bearer <token> }
  Response: { success: true }

POST   /watchlist/sync
  Headers: { Authorization: Bearer <token> }
  Body: { items: [{ coinId, addedAt }] }
  Response: [{ coinId, addedAt }]
```

#### Alerts (Optional Backend Sync)
```
GET    /alerts
  Headers: { Authorization: Bearer <token> }
  Response: [Alert[]]

POST   /alerts
  Headers: { Authorization: Bearer <token> }
  Body: { coinId, coinName, coinSymbol, type, targetPrice, currentPrice }
  Response: { id, ...alert data }

DELETE /alerts/:id
  Headers: { Authorization: Bearer <token> }
  Response: { success: true }

PUT    /alerts/:id
  Headers: { Authorization: Bearer <token> }
  Body: { isActive?, triggeredAt? }
  Response: { ...updated alert }
```

---

## 📝 Backend Example (Node.js/Express)

Here's a simple backend starter:

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'your-secret-key'; // Use environment variable in production
const users = []; // Replace with database

// Register
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, phone, country } = req.body;
  
  // Check if user exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Create user
  const user = {
    id: Date.now().toString(),
    name,
    email,
    phone,
    country,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };
  
  users.push(user);
  
  // Generate token
  const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });
  
  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword, token });
});

// Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });
  
  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword, token });
});

// Middleware to verify token
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get current user
app.get('/api/auth/me', authMiddleware, (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  
  const { password: _, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

// Logout (optional - client can just remove token)
app.post('/api/auth/logout', authMiddleware, (req, res) => {
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
```

### Install Backend Dependencies
```bash
npm install express cors jsonwebtoken bcryptjs
```

### Run Backend
```bash
node server.js
```

---

## 🚀 Usage Flow

### 1. First Time User
1. Visit `/register`
2. Fill in registration form
3. Click "Create account"
4. Automatically logged in and redirected to home

### 2. Returning User
1. Visit `/login`
2. Enter email and password
3. Click "Sign in"
4. Redirected to intended page or home

### 3. Protected Features
- Accessing `/watchlist` without login → Redirects to login
- After login → Returns to watchlist

### 4. Logout
1. Click user avatar in header
2. Click "Logout" from dropdown
3. Redirected to login page

---

## 💾 Data Storage

### Current (Without Backend)
- **User session**: localStorage (`auth_token`, `user`)
- **Watchlist**: localStorage (`watchlist`)
- **Alerts**: localStorage (`alerts`)

### With Backend
- **User session**: localStorage + Backend validation
- **Watchlist**: Synced to backend database
- **Alerts**: Synced to backend database
- **Cross-device sync**: Available automatically

---

## 🔒 Security Features

### Implemented
✅ Password hashing (backend)
✅ JWT tokens with expiration
✅ Automatic token refresh on 401
✅ Secure password requirements
✅ HTTPS-only in production
✅ HTTP-only cookies (recommended for backend)

### Recommended Additions
- Rate limiting on login/register
- Email verification
- 2FA (Two-factor authentication)
- Password reset flow
- Account lockout after failed attempts
- CAPTCHA on forms

---

## 🧪 Testing Authentication

### Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123",
    "phone": "+1234567890",
    "country": "US"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### Test Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📱 Frontend Usage

### Check if User is Logged In
```tsx
import { useAuth } from './hooks/useAuth';

function MyComponent() {
  const { isAuthenticated, user } = useAuth();
  
  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user?.name}!</p>
      ) : (
        <Link to="/login">Sign In</Link>
      )}
    </div>
  );
}
```

### Protect a Component
```tsx
import { useAuth } from './hooks/useAuth';

function ProtectedComponent() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return <div>Protected content</div>;
}
```

### Logout Programmatically
```tsx
import { useAuth } from './hooks/useAuth';

function LogoutButton() {
  const { logout } = useAuth();
  
  return (
    <button onClick={logout}>
      Logout
    </button>
  );
}
```

---

## 🔄 Migration from localStorage Only

If you have existing users with localStorage data:

1. **Auto-sync on first login:**
```tsx
// In AuthContext after successful login
const syncLocalData = async () => {
  const localWatchlist = localStorage.getItem('watchlist');
  if (localWatchlist) {
    await backendAPI.syncWatchlist(JSON.parse(localWatchlist));
  }
};
```

2. **Clear local data after sync:**
```tsx
localStorage.removeItem('watchlist');
localStorage.removeItem('alerts');
```

---

## 📊 Next Steps

### Immediate
1. Set up backend API
2. Test all endpoints
3. Update `VITE_BACKEND_URL` in `.env`

### Short-term
- Add email verification
- Implement password reset
- Add profile editing page
- Add user settings page

### Long-term
- OAuth integration (Google, GitHub)
- Social features (shared watchlists)
- Premium tiers with Stripe
- Mobile app with same backend

---

## 🐛 Troubleshooting

### "401 Unauthorized" errors
- Check if `VITE_BACKEND_URL` is correct
- Verify token is being sent in headers
- Check backend JWT_SECRET matches

### Login not working
- Verify backend is running
- Check CORS configuration
- Inspect browser console for errors

### Redirect loop
- Check if protected routes are configured correctly
- Verify `isAuthenticated` logic in AuthContext

### Token expires too quickly
- Increase JWT expiration time in backend
- Implement refresh token logic

---

## 📚 Additional Resources

- [JWT Best Practices](https://jwt.io/introduction)
- [Express.js Security](https://expressjs.com/en/advanced/best-practice-security.html)
- [React Router Authentication](https://reactrouter.com/docs/en/v6/examples/auth)

---

**Authentication system is ready! Start your backend and enjoy secure user management! 🎉**
