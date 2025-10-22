# Enable MongoDB for Permanent Storage - Step by Step

## The Problem You're Experiencing

1. You register an account ✅
2. Backend server restarts or stops 🔄
3. Your account data is DELETED ❌ (because DEMO_MODE stores in memory)
4. You try to login → "Invalid credentials" or network error ❌

## The Solution: Enable MongoDB

Follow these exact steps:

---

## Step 1: Whitelist Your IP in MongoDB Atlas

### 1.1 Login to MongoDB Atlas
- Go to: https://cloud.mongodb.com/
- Login with your credentials

### 1.2 Navigate to Network Access
- On the left sidebar, click **"Network Access"**
- Click the **"+ ADD IP ADDRESS"** button

### 1.3 Add Your IP Address

**Option A - For Development (Easiest):**
```
1. Click "ALLOW ACCESS FROM ANYWHERE"
2. This will add: 0.0.0.0/0
3. Click "Confirm"
```
⚠️ This allows connections from any IP. Only use for development!

**Option B - More Secure:**
```
1. Click "ADD CURRENT IP ADDRESS"
2. It will auto-detect: YOUR_CURRENT_IP
3. Click "Confirm"
```
✅ This only allows your current IP. More secure but needs updating if your IP changes.

### 1.4 Wait for Activation
- Wait 1-2 minutes for changes to take effect
- You'll see a green checkmark when ready

---

## Step 2: Test MongoDB Connection

Run this command in PowerShell:

```powershell
cd server
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb+srv://saikumar:12345678@cluster0.fy9za1q.mongodb.net/cryptopulse?retryWrites=true&w=majority').then(() => { console.log('✅ MongoDB Connected!'); process.exit(0); }).catch(err => { console.error('❌ Failed:', err.message); process.exit(1); });"
```

**Expected Output:**
```
✅ MongoDB Connected!
```

**If you see an error:**
- Wait another minute and try again
- Make sure you whitelisted your IP correctly
- Check your internet connection

---

## Step 3: I'll Enable MongoDB Mode

Once you confirm MongoDB is connected, I'll update the configuration.

---

## Step 4: Restart Servers

After configuration is updated:

```powershell
npm run dev:full
```

**Expected Output:**
```
✅ MongoDB Connected: cluster0.fy9za1q.mongodb.net
🚀 Server running on http://localhost:5000
```

---

## Step 5: Register Again (One Last Time!)

1. Go to http://localhost:3000
2. Click "Register"
3. Create your account
4. **This time it will be saved permanently!** 🎉

---

## After Setup - You'll Have:

✅ **Permanent Storage** - Data survives server restarts
✅ **No Re-registration** - Login works every time
✅ **Persistent Watchlists** - All your data saved
✅ **Production Ready** - Same setup for deployment

---

## Quick Commands Reference

```powershell
# Check server status
npm run status

# Start all servers
npm run dev:full

# Stop all servers
npm run stop

# Test MongoDB connection
cd server
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb+srv://saikumar:12345678@cluster0.fy9za1q.mongodb.net/cryptopulse?retryWrites=true&w=majority').then(() => console.log('Connected')).catch(err => console.error(err.message));"
```

---

## What to Do Right Now

1. **Go to MongoDB Atlas and whitelist your IP** (Step 1)
2. **Test the connection** (Step 2)
3. **Tell me when it's ready**, and I'll enable MongoDB mode
4. **Restart the servers** (Step 4)
5. **Register your account again** (Step 5)

---

**After this setup, your login will work permanently! No more "invalid credentials" errors.** 🚀
