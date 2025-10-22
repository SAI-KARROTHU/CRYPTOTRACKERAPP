# 🚀 CryptoPulse Quick Start Guide

## Problem: Login Failed?

If you're experiencing login failures, it's likely because the **backend server is not running**. CryptoPulse requires both a frontend and backend server to work properly.

---

## ✅ Easy Solution: One Command Startup

### Option 1: Use the Automated Script (Recommended)

Run this single command to start both servers:

```powershell
npm run dev:full
```

This will:
- ✅ Automatically clean up any stuck processes
- ✅ Start the backend server on port 5000
- ✅ Start the frontend server on port 3000
- ✅ Open both in separate terminal windows

**To stop all servers:**
```powershell
npm run stop
```

---

### Option 2: Manual Startup (Two Terminals)

If you prefer manual control:

**Terminal 1 - Backend Server:**
```powershell
cd server
npm start
```

**Terminal 2 - Frontend Server:**
```powershell
npm run dev
```

---

## 🔧 Common Issues & Solutions

### Issue 1: "EADDRINUSE: address already in use"

**Problem:** Port 5000 or 3000 is already being used.

**Solution:**
```powershell
npm run stop
```
Then start again with `npm run dev:full`

### Issue 2: "Login Failed" even with correct credentials

**Problem:** Backend server is not running.

**Solution:** 
1. Check if backend is running: Open `http://localhost:5000/api/health` in browser
2. If it doesn't load, start the backend:
   ```powershell
   cd server
   npm start
   ```

### Issue 3: Can't connect to backend

**Problem:** Backend URL is incorrect.

**Solution:** Backend should be running on `http://localhost:5000`
- Check `server\.env` file
- Verify PORT is set to 5000

---

## 📝 First Time Setup

1. **Install Dependencies (if not done already):**
   ```powershell
   # Install frontend dependencies
   npm install

   # Install backend dependencies
   cd server
   npm install
   cd ..
   ```

2. **Start Development Environment:**
   ```powershell
   npm run dev:full
   ```

3. **Access the Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

4. **Create an Account:**
   - Go to Register page
   - Create a new account
   - Login with your credentials

---

## 🎯 Current Configuration

- **Mode:** DEMO MODE (in-memory storage)
- **Backend Port:** 5000
- **Frontend Port:** 3000
- **Data Persistence:** ❌ (data lost on server restart)

**To enable MongoDB:**
1. Edit `server\.env`
2. Set `DEMO_MODE=false`
3. Configure `MONGODB_URI` with your MongoDB connection string

---

## 📱 Usage Flow

1. Start both servers (frontend + backend)
2. Open http://localhost:3000
3. Register a new account
4. Login with your credentials
5. Start tracking cryptocurrencies!

**Note:** In DEMO MODE, all data is stored in memory and will be lost when the server restarts. Make sure to re-register after server restarts.

---

## 🆘 Still Having Issues?

1. **Check if both servers are running:**
   ```powershell
   # Check backend
   curl http://localhost:5000/api/health
   
   # Check frontend
   curl http://localhost:3000
   ```

2. **View server logs:**
   - Look at the terminal windows for error messages
   - Backend terminal shows API requests
   - Frontend terminal shows build/compilation errors

3. **Restart everything:**
   ```powershell
   npm run stop
   npm run dev:full
   ```

---

## 💡 Tips

- Keep both terminal windows open while developing
- Backend server needs to start BEFORE you try to login
- Register a new account each time you restart in DEMO MODE
- Use the automated scripts to avoid port conflicts

---

**Happy Tracking! 📈**
