# Complete Vercel Deployment Guide

## ✅ What's Been Prepared

Your project is now ready for Vercel deployment! Here's what has been configured:

### 1. **Environment Variables Setup**
   - ✅ `ChatBotButton.tsx` - Uses `VITE_CHATBOT_URL` environment variable
   - ✅ `HealthRemediesPage.tsx` - Uses environment variable for chatbot URL
   - ✅ `Wellness.js` - Uses `REACT_APP_PROJECT_URL` environment variable

### 2. **Vercel Configuration**
   - ✅ `vercel.json` - Configured for Vite SPA routing
   - ✅ TypeScript definitions for environment variables

### 3. **Documentation**
   - ✅ `DEPLOYMENT.md` - Detailed deployment guide
   - ✅ `QUICK_DEPLOY.md` - Quick reference guide

---

## 🚀 Deployment Steps

### **Project 1: HCS/project (Vite React App)**

#### Step 1: Push to GitHub
```bash
cd "HCS\project"
git init
git add .
git commit -m "Ready for Vercel deployment"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

#### Step 2: Deploy on Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Vercel will auto-detect Vite
4. **Add Environment Variable**:
   - Name: `VITE_CHATBOT_URL`
   - Value: Your Streamlit chatbot URL (e.g., `https://your-chatbot.onrender.com`)
   - Select: Production, Preview, Development
5. Click **Deploy**

#### Step 3: Get Your Deployment URL
After deployment, you'll get: `https://your-project.vercel.app`

---

### **Project 2: Smart Health Application (React CRA)**

#### Step 1: Push to GitHub
```bash
cd "HCS\smart health application (2)\smart health application"
git init
git add .
git commit -m "Ready for Vercel deployment"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO-2.git
git push -u origin main
```

#### Step 2: Deploy on Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. **Configure**:
   - Framework: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`
4. **Add Environment Variable**:
   - Name: `REACT_APP_PROJECT_URL`
   - Value: Your Project 1 URL (e.g., `https://your-project.vercel.app`)
5. Click **Deploy**

---

### **Project 3: Streamlit Chatbot**

Deploy on one of these platforms:

#### Option A: Streamlit Cloud (Recommended - Free)
1. Go to https://share.streamlit.io
2. Sign in with GitHub
3. Click "New app"
4. Select your repository and `chatbot.py` file
5. Add environment variable: `GEMINI_API_KEY` (if needed)
6. Click "Deploy"

#### Option B: Render
1. Go to https://render.com
2. Create new Web Service
3. Connect GitHub repository
4. Configure:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `streamlit run chatbot.py`
5. Add environment variable: `GEMINI_API_KEY`
6. Deploy

---

## 🔗 Connecting Everything

### After All Deployments:

1. **Update Project 1 (Vite App)**:
   - Go to Vercel → Your Project → Settings → Environment Variables
   - Update `VITE_CHATBOT_URL` to your Streamlit chatbot URL
   - Redeploy if needed

2. **Update Project 2 (Smart Health App)**:
   - Go to Vercel → Your Project → Settings → Environment Variables
   - Update `REACT_APP_PROJECT_URL` to your Project 1 URL
   - Redeploy if needed

---

## 📋 Environment Variables Summary

### Project 1 (HCS/project):
```
VITE_CHATBOT_URL=https://your-streamlit-chatbot-url.com
```

### Project 2 (Smart Health Application):
```
REACT_APP_PROJECT_URL=https://your-project-1.vercel.app
```

### Project 3 (Streamlit Chatbot):
```
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## 🧪 Testing After Deployment

1. Visit your Smart Health App URL
2. Navigate to Wellness page
3. Click the attractive button
4. Should redirect to Project 1
5. Chatbot should auto-open in new tab

---

## 🐛 Troubleshooting

### Build Fails
- Check Node.js version (18+)
- Ensure all dependencies are in package.json
- Check Vercel build logs

### Environment Variables Not Working
- **Vite**: Variables must start with `VITE_`
- **React CRA**: Variables must start with `REACT_APP_`
- Redeploy after adding variables

### Routing Issues
- `vercel.json` includes SPA rewrites
- All routes redirect to `index.html`

### Chatbot Not Opening
- Check `VITE_CHATBOT_URL` is set correctly
- Ensure Streamlit app is accessible
- Check browser console for errors

---

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Vite Deployment: https://vitejs.dev/guide/static-deploy.html
- Streamlit Cloud: https://docs.streamlit.io/streamlit-community-cloud

---

## ✨ Next Steps

1. ✅ Deploy all three projects
2. ✅ Set environment variables
3. ✅ Test the integration
4. ✅ Share your deployed URLs!

Good luck with your deployment! 🚀

