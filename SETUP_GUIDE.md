# 🚀 CryptoPulse Setup Guide

## ✅ Current Status

Your CryptoPulse app is now fully configured and running!

### Backend Server
- ✅ **Running on**: http://localhost:5000
- ✅ **Mode**: DEMO MODE (in-memory storage)
- ✅ **API Endpoints**: http://localhost:5000/api

### Frontend App
- ✅ **URL**: http://localhost:3000
- ✅ **Status**: Connected to backend

---

## 🔐 Authentication Now Works!

You can now:
1. **Register** a new account at `/register`
2. **Login** with your credentials at `/login`
3. **Access protected features** like Watchlist

### Test Registration
1. Go to http://localhost:3000/register
2. Fill in the form:
   - Name: Your Name
   - Email: test@example.com
   - Password: Password123 (min 6 characters)
   - Confirm Password: Password123
   - Check "I agree to the Terms and Conditions"
3. Click "Create account"

### Test Login
1. Go to http://localhost:3000/login
2. Enter your email and password
3. Click "Sign in"

---

## 📝 Important Notes

### Demo Mode (Current Setup)
- ✅ **Works immediately** - no database required
- ✅ **All features functional** - auth, watchlist, alerts
- ⚠️ **Data is NOT persistent** - clears when server restarts
- ⚠️ **In-memory only** - not suitable for production

### To Enable MongoDB (Persistent Storage)

1. **Get your MongoDB password**
   - Go to MongoDB Atlas
   - Click "Database Access" → Select your user
   - Reset/view password

2. **Update `.env` file in `server/` folder**:
   ```env
   # Replace <db_password> with your actual password
   MONGODB_URI=mongodb+srv://saikumar:YOUR_ACTUAL_PASSWORD@cluster0.fy9za1q.mongodb.net/cryptopulse?retryWrites=true&w=majority
   
   # Change this to false to use MongoDB
   DEMO_MODE=false
   ```

3. **Restart the backend server**
   - The server will auto-restart when you save the `.env` file

---

## 🛠️ Running the Application

### Both servers should already be running:

**Backend Server** (Terminal 1):
```bash
cd server
npm run dev
```
Currently running on: http://localhost:5000

**Frontend App** (Terminal 2):
```bash
npm run dev
```
Currently running on: http://localhost:3000

---

## 🧪 Test the API Manually

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

---

## 🎯 What's Working Now

✅ User registration with validation
✅ User login with JWT tokens
✅ Protected routes (Watchlist requires login)
✅ Session persistence (stays logged in)
✅ User profile display
✅ Logout functionality
✅ Backend API with authentication
✅ CORS configured properly
✅ Error handling and validation

---

## 🔧 Troubleshooting

### "Registration failed" Error
- ✅ **FIXED!** Backend is now running in demo mode
- Make sure both servers are running
- Check http://localhost:5000/api/health returns 200 OK

### "Network Error" in Browser
- Verify backend is running: http://localhost:5000/api/health
- Check `.env` file has `VITE_BACKEND_URL=http://localhost:5000/api`
- Restart frontend: `npm run dev`

### Data Disappears After Restart
- This is normal in DEMO_MODE
- Enable MongoDB following instructions above

---

## 📚 Next Steps

1. **Test the app** - Try registering and logging in
2. **Add to watchlist** - Login and add some cryptocurrencies
3. **Set price alerts** - Create alerts for price changes
4. **Configure MongoDB** - For persistent data storage (optional)

---

## 🎉 You're All Set!

Your CryptoPulse app is ready to use! 

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Status**: ✅ Running in Demo Mode

Enjoy tracking your crypto portfolio! 🚀
