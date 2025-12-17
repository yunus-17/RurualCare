# ⚡ Quick Steps - Copy & Paste Commands

## 🎯 Step-by-Step Commands

### STEP 1: Frontend Project (HCS/project)

```bash
# 1. Navigate to project
cd "D:\HC\HCS\project"

# 2. Initialize git
git init
git add .
git commit -m "Ready for deployment"

# 3. Create repo on GitHub.com first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

**Then**: Go to https://vercel.com → Import repo → Deploy

**Add env var**: `VITE_CHATBOT_URL` = `http://localhost:8501` (update later)

---

### STEP 2: Smart Health App

```bash
# 1. Navigate to app
cd "D:\HC\HCS\smart health application (2)\smart health application"

# 2. Initialize git
git init
git add .
git commit -m "Ready for deployment"

# 3. Create repo on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_2.git
git branch -M main
git push -u origin main
```

**Then**: Go to https://vercel.com → Import repo → Deploy

**Add env var**: `REACT_APP_PROJECT_URL` = `https://your-project.vercel.app`

---

### STEP 3: Chatbot

```bash
# 1. Navigate to chatbot
cd "D:\HC\HCS\Arokiaya nanban\Arokiaya nanban"

# 2. Initialize git
git init
git add .
git commit -m "Ready for deployment"

# 3. Create repo on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_CHATBOT_REPO.git
git branch -M main
git push -u origin main
```

**Then**: Go to https://share.streamlit.io → New app → Deploy

**Add secret**: `GEMINI_API_KEY` = `your_key` (optional)

---

### STEP 4: Connect Chatbot

1. Get chatbot URL from Streamlit Cloud
2. Go to Vercel → Frontend project → Settings → Environment Variables
3. Update `VITE_CHATBOT_URL` = `https://your-chatbot.streamlit.app`
4. Redeploy

---

## ✅ Done!

Test all three URLs to make sure everything works!

