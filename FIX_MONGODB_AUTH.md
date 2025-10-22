# Fix MongoDB Authentication Error

## Problem
```
❌ Connection Failed: bad auth : authentication failed
```

This means the username/password in your MongoDB connection string is incorrect or the database user doesn't exist.

---

## Solution: Set Up MongoDB Database User

### Step 1: Go to MongoDB Atlas
1. Visit: https://cloud.mongodb.com/
2. Login with your account
3. Select your project

### Step 2: Create/Verify Database User

1. **Click "Database Access"** (left sidebar)
2. **Check if user exists:**
   - Look for user: `saikumar`
   - If exists, verify password

3. **If user doesn't exist or password is wrong:**
   - Click **"+ ADD NEW DATABASE USER"**
   - Fill in:
     ```
     Authentication Method: Password
     Username: saikumar
     Password: 12345678
     ```
   - Database User Privileges: **Built-in Role** → Select **"Read and write to any database"**
   - Click **"Add User"**

### Step 3: Whitelist Your IP (If Not Done)

1. **Click "Network Access"** (left sidebar)
2. **Click "+ ADD IP ADDRESS"**
3. **Click "ALLOW ACCESS FROM ANYWHERE"**
   - This adds: `0.0.0.0/0`
   - Good for development
4. **Click "Confirm"**
5. Wait 1-2 minutes

### Step 4: Update Connection String (If Password Changed)

If you used a different password, update `server/.env`:

```env
MONGODB_URI=mongodb+srv://saikumar:YOUR_NEW_PASSWORD@cluster0.fy9za1q.mongodb.net/cryptopulse?retryWrites=true&w=majority
```

Replace `YOUR_NEW_PASSWORD` with your actual password.

### Step 5: Test Connection

Run in PowerShell:
```powershell
cd "C:\CRYPTO TRACKER\server"
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb+srv://saikumar:12345678@cluster0.fy9za1q.mongodb.net/cryptopulse?retryWrites=true&w=majority').then(() => console.log('✅ SUCCESS!')).catch(err => console.error('❌ FAILED:', err.message));"
```

**Expected Output:**
```
✅ SUCCESS!
```

### Step 6: Enable MongoDB Mode

Once connection works, tell me and I'll:
1. Update `DEMO_MODE=false` in server/.env
2. Restart the backend
3. Enable permanent storage

---

## Alternative: Create a New MongoDB Cluster

If the current cluster has issues, you can create a new one:

1. **MongoDB Atlas** → **Create New Project**
2. **Build a Database** → **Free Tier (M0)**
3. **Create Cluster** → Wait for deployment
4. **Create Database User:**
   - Username: `cryptopulse_user`
   - Password: Create a strong password
5. **Whitelist IP**: Add `0.0.0.0/0`
6. **Get Connection String:**
   - Click "Connect"
   - "Connect your application"
   - Copy the connection string
7. **Update server/.env** with the new connection string

---

## Quick Reference

### Current Connection String:
```
mongodb+srv://saikumar:12345678@cluster0.fy9za1q.mongodb.net/cryptopulse?retryWrites=true&w=majority
```

### Common Errors:

| Error | Solution |
|-------|----------|
| `bad auth: authentication failed` | Wrong username/password - Create database user |
| `Could not connect to any servers` | IP not whitelisted - Add IP to Network Access |
| `Server selection timeout` | Check internet connection or cluster status |

---

**Once you fix the authentication, your data will persist permanently!** 🚀
