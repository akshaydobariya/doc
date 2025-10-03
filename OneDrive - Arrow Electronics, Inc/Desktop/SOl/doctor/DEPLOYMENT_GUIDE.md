# 🚀 Complete Deployment Guide - Doctor Appointment System

## Overview
This guide walks you through deploying your Doctor Appointment System with:
- **Frontend**: React app on Vercel
- **Backend**: Node.js/Express API on Vercel
- **Database**: MongoDB Atlas

---

## 📋 Prerequisites

### 1. Accounts You'll Need
- ✅ [GitHub Account](https://github.com)
- ✅ [Vercel Account](https://vercel.com) (sign up with GitHub)
- ✅ [MongoDB Atlas Account](https://www.mongodb.com/cloud/atlas)
- ✅ [Google Cloud Console](https://console.cloud.google.com)

### 2. Tools Installed
- ✅ Git
- ✅ Node.js (v14 or higher)

---

## 🗄️ STEP 1: Setup MongoDB Atlas

### 1.1 Create Database
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Create a New Cluster"** (Free tier is fine)
3. Choose your cloud provider and region
4. Click **"Create Cluster"** (takes 3-5 minutes)

### 1.2 Create Database User
1. Go to **Database Access** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Username: `doctor_admin` (or your choice)
5. Password: Generate a strong password (save it!)
6. User Privileges: **"Read and write to any database"**
7. Click **"Add User"**

### 1.3 Whitelist IP Addresses
1. Go to **Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for Vercel)
   - This adds `0.0.0.0/0` (safe for this use case)
4. Click **"Confirm"**

### 1.4 Get Connection String
1. Go to **Database** → **Connect**
2. Choose **"Connect your application"**
3. Copy the connection string:
   ```
   mongodb+srv://doctor_admin:<password>@cluster0.xxxxx.mongodb.net/
   ```
4. Replace `<password>` with your actual password
5. Add database name at the end:
   ```
   mongodb+srv://doctor_admin:yourpassword@cluster0.xxxxx.mongodb.net/doctor_appointments
   ```

**Save this connection string!** ✅

---

## 🔐 STEP 2: Setup Google OAuth

### 2.1 Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Click **"Select a Project"** → **"New Project"**
3. Project Name: `Doctor Appointment System`
4. Click **"Create"**

### 2.2 Enable APIs
1. Go to **"APIs & Services"** → **"Library"**
2. Search and enable these APIs:
   - **Google Calendar API**
   - **Google+ API** (for OAuth)

### 2.3 Configure OAuth Consent Screen
1. Go to **"APIs & Services"** → **"OAuth consent screen"**
2. User Type: **"External"**
3. Click **"Create"**
4. Fill in:
   - App name: `Doctor Appointment System`
   - User support email: Your email
   - Developer contact: Your email
5. Click **"Save and Continue"**
6. Scopes: Click **"Add or Remove Scopes"**
   - Add: `userinfo.email`
   - Add: `userinfo.profile`
   - Add: `calendar.events`
   - Add: `calendar`
7. Click **"Save and Continue"**
8. Test users: Add your email
9. Click **"Save and Continue"**

### 2.4 Create OAuth Credentials
1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"Create Credentials"** → **"OAuth 2.0 Client ID"**
3. Application type: **"Web application"**
4. Name: `Doctor Appointment Web Client`
5. **Authorized JavaScript origins**:
   ```
   http://localhost:3000
   https://your-frontend-app.vercel.app (we'll add this later)
   ```
6. **Authorized redirect URIs**:
   ```
   http://localhost:3000/auth/callback
   https://your-frontend-app.vercel.app/auth/callback (we'll add this later)
   ```
7. Click **"Create"**
8. **Copy and save**:
   - Client ID
   - Client Secret

**Save these credentials!** ✅

---

## 📦 STEP 3: Prepare Your Code

### 3.1 Create Git Repository

Open your terminal and navigate to your project:

```bash
cd "c:\Users\158648\OneDrive - Arrow Electronics, Inc\Desktop\SOl\doctor"
```

Initialize Git (if not already):

```bash
git init
```

### 3.2 Create Separate Git Repositories

We'll deploy frontend and backend separately, so we need to create two repositories.

#### Option A: Keep Everything in One Repo (Recommended)
```bash
# In project root
git add .
git commit -m "Initial commit - Doctor Appointment System"
```

Then create a GitHub repository:
1. Go to [GitHub](https://github.com)
2. Click **"New Repository"**
3. Repository name: `doctor-appointment-system`
4. Click **"Create Repository"**

Connect and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/doctor-appointment-system.git
git branch -M main
git push -u origin main
```

#### Option B: Separate Repositories (Alternative)
If you prefer separate repos for frontend and backend, create two repositories and push each folder separately.

---

## 🎨 STEP 4: Deploy Frontend to Vercel

### 4.1 Deploy via Vercel Dashboard

1. **Go to [Vercel Dashboard](https://vercel.com/dashboard)**

2. **Click "Add New Project"**

3. **Import Git Repository**
   - Click **"Import Git Repository"**
   - Select your `doctor-appointment-system` repository
   - Click **"Import"**

4. **Configure Project**
   - **Project Name**: `doctor-appointment-frontend` (or your choice)
   - **Framework Preset**: Vercel should auto-detect "Create React App"
   - **Root Directory**: Click **"Edit"** → Select `frontend` folder
   - **Build Command**: `npm run build` (should be auto-filled)
   - **Output Directory**: `build` (should be auto-filled)
   - **Install Command**: `npm install` (should be auto-filled)

5. **Add Environment Variables**

   Click **"Environment Variables"** and add:

   | Name | Value |
   |------|-------|
   | `REACT_APP_API_URL` | `https://your-backend.vercel.app` (we'll update this after deploying backend) |

   For now, you can use: `http://localhost:5000`

6. **Deploy**
   - Click **"Deploy"**
   - Wait 2-3 minutes for deployment
   - You'll get a URL like: `https://doctor-appointment-frontend.vercel.app`

**Save your frontend URL!** ✅

---

## ⚙️ STEP 5: Deploy Backend to Vercel

### 5.1 Deploy via Vercel Dashboard

1. **Go to [Vercel Dashboard](https://vercel.com/dashboard)**

2. **Click "Add New Project"**

3. **Import Same Git Repository**
   - Select your `doctor-appointment-system` repository again
   - Click **"Import"**

4. **Configure Project**
   - **Project Name**: `doctor-appointment-backend` (or your choice)
   - **Framework Preset**: **"Other"**
   - **Root Directory**: Click **"Edit"** → Select `backend` folder
   - **Build Command**: Leave empty
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`

5. **Add Environment Variables**

   Click **"Environment Variables"** and add all of these:

   | Name | Value | Example |
   |------|-------|---------|
   | `MONGODB_URI` | Your MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/doctor_appointments` |
   | `FRONTEND_URL` | Your frontend Vercel URL | `https://doctor-appointment-frontend.vercel.app` |
   | `BACKEND_URL` | Your backend Vercel URL (we'll update) | `https://doctor-appointment-backend.vercel.app` |
   | `GOOGLE_CLIENT_ID` | From Google Cloud Console | `123456789-abc.apps.googleusercontent.com` |
   | `GOOGLE_CLIENT_SECRET` | From Google Cloud Console | `GOCSPX-abc123` |
   | `SESSION_SECRET` | Random strong string | `super-secret-session-key-12345` |
   | `WEBHOOK_SECRET` | Random strong string | `webhook-secret-key-67890` |
   | `NODE_ENV` | `production` | `production` |
   | `PORT` | `5000` | `5000` |

   **To generate random secrets:**
   ```bash
   # In terminal
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

6. **Deploy**
   - Click **"Deploy"**
   - Wait 2-3 minutes for deployment
   - You'll get a URL like: `https://doctor-appointment-backend.vercel.app`

**Save your backend URL!** ✅

---

## 🔄 STEP 6: Connect Frontend and Backend

### 6.1 Update Frontend Environment Variable

1. Go to **Vercel Dashboard** → Your Frontend Project
2. Go to **Settings** → **Environment Variables**
3. Edit `REACT_APP_API_URL`:
   - New value: `https://doctor-appointment-backend.vercel.app` (your actual backend URL)
4. Click **"Save"**
5. Go to **Deployments** tab
6. Click **"⋯"** (three dots) on the latest deployment
7. Click **"Redeploy"** → **"Redeploy"**

### 6.2 Update Backend Environment Variable

1. Go to **Vercel Dashboard** → Your Backend Project
2. Go to **Settings** → **Environment Variables**
3. Edit `BACKEND_URL`:
   - New value: `https://doctor-appointment-backend.vercel.app` (your actual backend URL)
4. Click **"Save"**
5. Go to **Deployments** tab
6. Click **"⋯"** on the latest deployment
7. Click **"Redeploy"** → **"Redeploy"**

---

## 🔐 STEP 7: Update Google OAuth Settings

### 7.1 Add Production URLs to Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Go to **"APIs & Services"** → **"Credentials"**
3. Click on your **OAuth 2.0 Client ID**
4. **Authorized JavaScript origins** - Add:
   ```
   https://doctor-appointment-frontend.vercel.app
   ```
   (Replace with your actual frontend URL)

5. **Authorized redirect URIs** - Add:
   ```
   https://doctor-appointment-frontend.vercel.app/auth/callback
   ```
   (Replace with your actual frontend URL)

6. Click **"Save"**

---

## ✅ STEP 8: Test Your Deployment

### 8.1 Test Backend

1. Open browser and go to: `https://your-backend.vercel.app`
2. You should see: `{"message": "Dental Appointment Booking API"}`
3. Test endpoint: `https://your-backend.vercel.app/api/auth/google/url?role=doctor`
4. You should get a Google OAuth URL

### 8.2 Test Frontend

1. Open browser and go to: `https://your-frontend.vercel.app`
2. You should see the login page
3. Click **"Login as Doctor"**
4. You should be redirected to Google OAuth
5. After authentication, you should be redirected back to your app

### 8.3 Test Full Flow

1. **Login as Doctor**
   - Go to your frontend URL
   - Click "Login as Doctor"
   - Authorize with Google
   - Should land on Doctor Dashboard

2. **Create Availability Slots**
   - Initialize calendar
   - Create availability slots
   - Check if they appear in calendar

3. **Login as Patient** (in incognito/private window)
   - Click "Login as Patient"
   - Authorize with Google
   - View available doctors
   - Book an appointment

---

## 🐛 Troubleshooting

### Issue 1: "CORS Error"
**Problem**: Frontend can't connect to backend

**Solution**:
1. Check `FRONTEND_URL` in backend environment variables
2. Make sure it matches your actual frontend URL
3. Redeploy backend after changing

### Issue 2: "MongoDB Connection Failed"
**Problem**: Backend can't connect to MongoDB

**Solution**:
1. Check `MONGODB_URI` in backend environment variables
2. Make sure password is correct (no special characters that need encoding)
3. Make sure IP `0.0.0.0/0` is whitelisted in MongoDB Atlas

### Issue 3: "Google OAuth Error"
**Problem**: OAuth redirect fails

**Solution**:
1. Check redirect URIs in Google Cloud Console
2. Make sure they match your frontend URL exactly
3. Include `/auth/callback` at the end

### Issue 4: "Session Not Persisting"
**Problem**: User logged out after refresh

**Solution**:
1. Check `SESSION_SECRET` is set in backend
2. Make sure cookies are enabled in browser
3. Check `cookie.secure` settings in backend (should be `true` in production)

### Issue 5: "Module Not Found" Error
**Problem**: Vercel build fails

**Solution**:
1. Make sure `vercel.json` is in the correct folder
2. Check all dependencies are in `package.json`
3. Make sure `node_modules` is in `.gitignore`

---

## 📊 Monitor Your Deployment

### Vercel Dashboard Features

1. **Deployments**
   - View all deployments
   - See build logs
   - Rollback if needed

2. **Analytics** (if enabled)
   - Page views
   - Performance metrics

3. **Logs**
   - Real-time logs
   - Error tracking
   - Function execution logs

4. **Settings**
   - Environment variables
   - Domains
   - Git integration

---

## 🔒 Security Best Practices

### 1. Environment Variables
- ✅ Never commit `.env` files to Git
- ✅ Use strong random strings for secrets
- ✅ Rotate secrets periodically

### 2. MongoDB Security
- ✅ Use strong passwords
- ✅ Enable IP whitelisting (use `0.0.0.0/0` only if needed)
- ✅ Use MongoDB Atlas security features

### 3. Google OAuth
- ✅ Keep Client Secret secure
- ✅ Only add trusted redirect URIs
- ✅ Monitor OAuth consent screen

### 4. CORS Configuration
- ✅ Only allow your frontend URL
- ✅ Don't use `*` (allow all) in production

---

## 🔄 Updating Your Deployment

### Update Code and Redeploy

```bash
# Make your changes to code
git add .
git commit -m "Your commit message"
git push origin main
```

**Vercel will automatically**:
- Detect the push
- Build and deploy both frontend and backend
- Keep previous versions for rollback

### Manual Redeploy

1. Go to Vercel Dashboard
2. Select your project
3. Go to **Deployments**
4. Click **"⋯"** on any deployment
5. Click **"Redeploy"**

---

## 🎯 Custom Domain (Optional)

### Add Your Own Domain

1. **Buy a domain** (from Namecheap, GoDaddy, etc.)

2. **Add to Vercel**:
   - Go to Project Settings → Domains
   - Click "Add"
   - Enter your domain
   - Follow DNS configuration instructions

3. **Update Google OAuth**:
   - Add new domain to authorized origins
   - Add new callback URL

4. **Update Environment Variables**:
   - Update `FRONTEND_URL` and `BACKEND_URL`
   - Redeploy

---

## 📝 Summary Checklist

Before going live, check:

- ✅ MongoDB Atlas is set up and accessible
- ✅ Google OAuth credentials are configured
- ✅ Frontend deployed to Vercel
- ✅ Backend deployed to Vercel
- ✅ Environment variables are set correctly
- ✅ CORS is configured properly
- ✅ OAuth redirect URIs are updated
- ✅ Test doctor login flow
- ✅ Test patient booking flow
- ✅ Test calendar integration
- ✅ SSL/HTTPS is working (Vercel provides this automatically)

---

## 🆘 Getting Help

### Vercel Support
- Documentation: https://vercel.com/docs
- Community: https://github.com/vercel/vercel/discussions

### MongoDB Atlas Support
- Documentation: https://docs.atlas.mongodb.com/
- Support: https://support.mongodb.com/

### Google Cloud Support
- Documentation: https://cloud.google.com/docs
- Community: https://stackoverflow.com/questions/tagged/google-cloud-platform

---

## 🎉 Congratulations!

Your Doctor Appointment System is now live! 🚀

**Share your app:**
- Frontend: `https://your-frontend.vercel.app`
- Backend API: `https://your-backend.vercel.app`

---

## 📌 Quick Reference

### Your Deployment URLs
```
Frontend: https://doctor-appointment-frontend.vercel.app
Backend:  https://doctor-appointment-backend.vercel.app
```

### Important Files Created
- `frontend/vercel.json` - Frontend deployment config
- `backend/vercel.json` - Backend deployment config
- `frontend/.env.example` - Frontend environment template
- `backend/.env.example` - Backend environment template
- `frontend/.gitignore` - Frontend git ignore
- `backend/.gitignore` - Backend git ignore

### Next Steps
1. Test all features thoroughly
2. Add custom domain (optional)
3. Set up monitoring/analytics
4. Add more features to your app!

---

**Good luck! 🍀**
