# CryptoPulse Backend

Backend API for CryptoPulse cryptocurrency tracker application.

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update `MONGODB_URI` with your actual database password
   - Change `JWT_SECRET` to a secure random string

3. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens (change in production!)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `CORS_ORIGIN` - Allowed CORS origin (frontend URL)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)
- `PUT /api/auth/profile` - Update user profile (requires auth)
- `POST /api/auth/logout` - Logout user (requires auth)

### Watchlist
- `GET /api/watchlist` - Get user's watchlist (requires auth)
- `POST /api/watchlist` - Add coin to watchlist (requires auth)
- `DELETE /api/watchlist/:coinId` - Remove from watchlist (requires auth)
- `POST /api/watchlist/sync` - Sync watchlist (requires auth)

### Alerts
- `GET /api/alerts` - Get user's alerts (requires auth)
- `POST /api/alerts` - Create alert (requires auth)
- `PUT /api/alerts/:id` - Update alert (requires auth)
- `DELETE /api/alerts/:id` - Delete alert (requires auth)

## Security

- Passwords are hashed using bcrypt
- JWT tokens expire after 7 days
- Protected routes require valid JWT token
- CORS configured for frontend origin
