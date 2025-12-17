# 📋 Manual Deployment Steps - Complete Guide

Follow these steps **one by one** to deploy your entire application.

---

## 🎯 Overview

You need to deploy **3 separate projects**:
1. **Frontend Project** (HCS/project) → Vercel
2. **Smart Health App** (HCS/smart health application) → Vercel  
3. **Chatbot** (HCS/Arokiaya nanban) → Streamlit Cloud or Render

---

## 📦 STEP 1: Deploy Frontend Project (HCS/project)

### 1.1: Prepare GitHub Repository

**Open PowerShell/Terminal and run:**

```bash
# Navigate to project folder
cd "D:\HC\HCS\project"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Ready for Vercel deployment"

# Create a new repository on GitHub.com first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**✅ Checkpoint**: Your code should now be on GitHub.

---

### 1.2: Deploy on Vercel

1. **Go to**: https://vercel.com
2. **Sign up/Login** (use GitHub account)
3. **Click**: "Add New Project" or "Import Project"
4. **Select**: Your GitHub repository (the one you just pushed)
5. **Vercel will auto-detect** Vite framework
6. **Verify these settings**:
   - Framework Preset: **Vite**
   - Root Directory: `./` (leave default)
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
7. **Click**: "Deploy"

**⏳ Wait**: Build will take 2-3 minutes

**✅ Checkpoint**: You'll get a URL like `https://your-project.vercel.app`

**📝 Write down this URL** - You'll need it later!

---

### 1.3: Add Environment Variable (For Chatbot)

**After deployment completes:**

1. Go to your project on Vercel dashboard
2. Click **Settings** (top menu)
3. Click **Environment Variables** (left sidebar)
4. Click **Add New**
5. Enter:
   - **Name**: `VITE_CHATBOT_URL`
   - **Value**: `http://localhost:8501` (temporary, we'll update later)
   - **Environment**: Select all (Production, Preview, Development)
6. Click **Save**
7. **Redeploy** (click Deployments → ... → Redeploy)

**✅ Checkpoint**: Frontend is deployed! (Chatbot won't work yet, but that's OK)

---

## 📦 STEP 2: Deploy Smart Health Application

### 2.1: Prepare GitHub Repository

```bash
# Navigate to smart health app folder
cd "D:\HC\HCS\smart health application (2)\smart health application"

# Initialize git
git init

# Add all files
git add .

# Commit files
git commit -m "Ready for Vercel deployment"

# Create a NEW repository on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_SMART_HEALTH_REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**✅ Checkpoint**: Smart Health App code is on GitHub.

---

### 2.2: Deploy on Vercel

1. **Go to**: https://vercel.com/new
2. **Import** your Smart Health App repository
3. **Vercel will auto-detect** Create React App
4. **Verify settings**:
   - Framework: **Create React App**
   - Build Command: `npm run build`
   - Output Directory: `build`
5. **Click**: "Deploy"

**⏳ Wait**: Build will take 3-5 minutes

**✅ Checkpoint**: You'll get a URL like `https://your-smart-health-app.vercel.app`

---

### 2.3: Add Environment Variable

1. Go to **Settings** → **Environment Variables**
2. Click **Add New**
3. Enter:
   - **Name**: `REACT_APP_PROJECT_URL`
   - **Value**: `https://your-project.vercel.app` (URL from Step 1.2)
   - **Environment**: Select all
4. Click **Save**
5. **Redeploy**

**✅ Checkpoint**: Smart Health App is deployed and connected!

---

## 📦 STEP 3: Deploy Streamlit Chatbot

### Option A: Streamlit Cloud (Recommended - Free & Easy)

#### 3.1: Prepare GitHub Repository

```bash
# Navigate to chatbot folder
cd "D:\HC\HCS\Arokiaya nanban\Arokiaya nanban"

# Initialize git
git init

# Add all files
git add .

# Commit files
git commit -m "Ready for Streamlit Cloud deployment"

# Create a NEW repository on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_CHATBOT_REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**✅ Checkpoint**: Chatbot code is on GitHub.

---

#### 3.2: Deploy on Streamlit Cloud

1. **Go to**: https://share.streamlit.io
2. **Sign in** with GitHub account
3. **Click**: "New app"
4. **Fill in**:
   - **Repository**: Select your chatbot repository
   - **Branch**: `main`
   - **Main file path**: `chatbot.py`
5. **Click**: "Deploy"

**⏳ Wait**: Deployment takes 2-3 minutes

**✅ Checkpoint**: You'll get a URL like `https://your-chatbot.streamlit.app`

**📝 Write down this URL** - You need it next!

---

#### 3.3: Add Environment Variable (Gemini API Key)

1. In Streamlit Cloud, go to your app
2. Click **Settings** (⚙️ icon)
3. Click **Secrets**
4. Add:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```
5. Click **Save**

**Note**: If you don't have a Gemini API key, the app will still work with local fallback.

**✅ Checkpoint**: Chatbot is deployed!

---

### Option B: Render (Alternative)

1. **Go to**: https://render.com
2. **Sign up/Login**
3. **Click**: "New +" → "Web Service"
4. **Connect** your GitHub repository
5. **Configure**:
   - **Name**: `your-chatbot`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `streamlit run chatbot.py --server.port=$PORT --server.address=0.0.0.0`
6. **Add Environment Variable**:
   - Key: `GEMINI_API_KEY`
   - Value: Your API key
7. **Click**: "Create Web Service"

**✅ Checkpoint**: Chatbot is deployed on Render!

---

## 🔗 STEP 4: Connect Everything Together

### 4.1: Update Frontend Project with Chatbot URL

1. **Go to**: https://vercel.com
2. **Select**: Your frontend project (from Step 1)
3. **Go to**: Settings → Environment Variables
4. **Find**: `VITE_CHATBOT_URL`
5. **Click**: Edit (pencil icon)
6. **Update Value** to your chatbot URL:
   - Streamlit Cloud: `https://your-chatbot.streamlit.app`
   - Render: `https://your-chatbot.onrender.com`
7. **Click**: Save
8. **Redeploy**: Go to Deployments → Click "..." → Redeploy

**✅ Checkpoint**: Frontend now connects to chatbot!

---

## ✅ STEP 5: Test Everything

### 5.1: Test Frontend Project

1. Open: `https://your-project.vercel.app`
2. **Check**:
   - ✅ Page loads
   - ✅ Disease search works
   - ✅ Quiz works
   - ✅ Chatbot button appears

### 5.2: Test Smart Health App

1. Open: `https://your-smart-health-app.vercel.app`
2. **Navigate to**: Wellness page
3. **Click**: The attractive button
4. **Check**: Should redirect to frontend project

### 5.3: Test Chatbot Integration

1. On frontend project, **click**: Chatbot button
2. **Check**: 
   - ✅ Chatbot opens in new tab
   - ✅ Chatbot loads
   - ✅ You can type and get responses

**✅ Checkpoint**: Everything works! 🎉

---

## 📝 Quick Reference - All Your URLs

After deployment, you should have:

1. **Frontend Project**: `https://your-project.vercel.app`
2. **Smart Health App**: `https://your-smart-health-app.vercel.app`
3. **Chatbot**: `https://your-chatbot.streamlit.app`

**Save these URLs somewhere safe!**

---

## 🐛 Troubleshooting

### Build Fails on Vercel
- Check Node.js version (should be 18+)
- Check build logs in Vercel dashboard
- Make sure all dependencies are in package.json

### Environment Variables Not Working
- **Vite**: Variables must start with `VITE_`
- **React CRA**: Variables must start with `REACT_APP_`
- Redeploy after adding variables

### Chatbot Button Doesn't Work
- Verify `VITE_CHATBOT_URL` is set correctly
- Check chatbot URL is accessible
- Open browser console (F12) to see errors

### Data Not Loading
- Should work automatically (we fixed this!)
- Check browser console for errors

---

## ✅ Deployment Checklist

Use this checklist as you go:

### Frontend Project
- [ ] Code pushed to GitHub
- [ ] Deployed on Vercel
- [ ] Got deployment URL
- [ ] Added `VITE_CHATBOT_URL` environment variable
- [ ] Tested - page loads correctly

### Smart Health App
- [ ] Code pushed to GitHub
- [ ] Deployed on Vercel
- [ ] Got deployment URL
- [ ] Added `REACT_APP_PROJECT_URL` environment variable
- [ ] Tested - redirects to frontend

### Chatbot
- [ ] Code pushed to GitHub
- [ ] Deployed on Streamlit Cloud/Render
- [ ] Got deployment URL
- [ ] Added `GEMINI_API_KEY` (optional)
- [ ] Tested - chatbot works

### Final Connection
- [ ] Updated `VITE_CHATBOT_URL` with chatbot URL
- [ ] Redeployed frontend
- [ ] Tested - chatbot button works
- [ ] Tested - full flow works end-to-end

---

## 🎉 You're Done!

Once all checkboxes are checked, your entire application is live and working!

**Total Time**: ~30-45 minutes for complete setup

---

## 📞 Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Streamlit Cloud**: https://docs.streamlit.io/streamlit-community-cloud
- **Render Docs**: https://render.com/docs

Good luck! 🚀

