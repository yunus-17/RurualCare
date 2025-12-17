# 📘 STEP 1: Deploy Frontend Project - Complete Detailed Guide

This guide will walk you through deploying `HCS/project` to Vercel with every single detail.

---

## 🎯 What You're Deploying

**Project**: `HCS/project` (Vite React TypeScript App)
**Platform**: Vercel
**Time**: ~15-20 minutes

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- [ ] GitHub account (sign up at https://github.com if needed)
- [ ] Vercel account (we'll create during deployment)
- [ ] Git installed on your computer
- [ ] Your project code ready in `D:\HC\HCS\project`

---

## 🔧 PART A: Prepare Your Code for GitHub

### A.1: Open Terminal/PowerShell

**On Windows:**
1. Press `Windows Key + X`
2. Select "Windows PowerShell" or "Terminal"
3. Or search "PowerShell" in Start menu

**You should see a command prompt like:**
```
PS C:\Users\YourName>
```

---

### A.2: Navigate to Your Project Folder

**Type this command (exactly as shown):**

```powershell
cd "D:\HC\HCS\project"
```

**Press Enter**

**Expected Result:**
```
PS D:\HC\HCS\project>
```

**✅ If you see this, you're in the right place!**

**❌ If you get an error:**
- Check the folder path is correct
- Make sure the folder exists
- Try: `cd D:\HC\HCS\project` (without quotes)

---

### A.3: Check if Git is Installed

**Type:**
```powershell
git --version
```

**Press Enter**

**Expected Result:**
```
git version 2.xx.x
```

**✅ If you see a version number, Git is installed!**

**❌ If you get an error:**
- Install Git from: https://git-scm.com/download/win
- Restart PowerShell after installation
- Run `git --version` again

---

### A.4: Initialize Git Repository

**Type:**
```powershell
git init
```

**Press Enter**

**Expected Result:**
```
Initialized empty Git repository in D:/HC/HCS/project/.git/
```

**✅ Repository initialized!**

**Note**: If you see "Reinitialized existing Git repository", that's OK too!

---

### A.5: Check What Files Will Be Added

**Type:**
```powershell
git status
```

**Press Enter**

**Expected Result:**
You'll see a list of files that are "untracked" (not yet added to git)

**Example:**
```
On branch main

No commits yet

Untracked files:
  (use "git add ." to add...)
        src/
        package.json
        vite.config.ts
        ... (many files)
```

**✅ This shows your files are ready to be added!**

---

### A.6: Add All Files to Git

**Type:**
```powershell
git add .
```

**Press Enter**

**Expected Result:**
- No error message
- Prompt returns (no output is normal)

**✅ Files are now staged!**

**Verify:**
```powershell
git status
```

**Should show:**
```
Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   src/App.tsx
        new file:   package.json
        ... (all your files)
```

---

### A.7: Create Your First Commit

**Type:**
```powershell
git commit -m "Ready for Vercel deployment"
```

**Press Enter**

**Expected Result:**
```
[main (root-commit) abc1234] Ready for Vercel deployment
 X files changed, Y insertions(+)
```

**✅ Files are committed!**

**Note**: If you see a message about configuring user name/email, do this first:
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```
Then run the commit command again.

---

## 🌐 PART B: Create GitHub Repository

### B.1: Go to GitHub

1. **Open your browser**
2. **Go to**: https://github.com
3. **Sign in** (or create account if needed)

---

### B.2: Create New Repository

1. **Click** the **"+"** icon (top right)
2. **Select**: "New repository"

**OR**

1. **Go to**: https://github.com/new

---

### B.3: Fill Repository Details

**Repository name**: 
- Enter: `healthcare-frontend` (or any name you like)
- Keep it simple, no spaces

**Description** (optional):
- Enter: "Tamil Healthcare Frontend Application"

**Visibility**:
- Choose: **Public** (free) or **Private** (if you have GitHub Pro)

**DO NOT CHECK**:
- ❌ "Add a README file"
- ❌ "Add .gitignore"
- ❌ "Choose a license"

**Leave all checkboxes UNCHECKED!**

---

### B.4: Create Repository

1. **Scroll down**
2. **Click**: "Create repository" (green button)

**Expected Result:**
- You'll see a page with setup instructions
- **DON'T follow those instructions yet!**
- **Copy the repository URL** - it looks like:
  ```
  https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
  ```

**📝 Write down this URL - you'll need it!**

---

## 🔗 PART C: Connect Local Code to GitHub

### C.1: Go Back to PowerShell

**Make sure you're still in:**
```
PS D:\HC\HCS\project>
```

**If not, type:**
```powershell
cd "D:\HC\HCS\project"
```

---

### C.2: Add Remote Repository

**Type this command, but REPLACE the URL with YOUR repository URL:**

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

**Example** (if your username is "john" and repo is "healthcare-frontend"):
```powershell
git remote add origin https://github.com/john/healthcare-frontend.git
```

**Press Enter**

**Expected Result:**
- No error message
- Prompt returns

**✅ Remote added!**

**❌ If you get "remote origin already exists" error:**
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

---

### C.3: Rename Branch to Main

**Type:**
```powershell
git branch -M main
```

**Press Enter**

**Expected Result:**
- No error message

**✅ Branch renamed!**

---

### C.4: Push Code to GitHub

**Type:**
```powershell
git push -u origin main
```

**Press Enter**

**Expected Result:**
- You may be asked to authenticate
- If prompted, sign in with GitHub credentials
- You'll see upload progress:

```
Enumerating objects: 150, done.
Counting objects: 100% (150/150), done.
Delta compression using up to 8 threads
Compressing objects: 100% (120/120), done.
Writing objects: 100% (150/150), 2.5 MiB | 5.00 MiB/s, done.
Total 150 (delta 30), reused 0 (delta 0), pack-reused 0
To https://github.com/YOUR_USERNAME/YOUR_REPO.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

**✅ Code is now on GitHub!**

**❌ If you get authentication error:**
- Use GitHub Personal Access Token instead of password
- Generate token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token
- Use token as password when prompted

---

### C.5: Verify on GitHub

1. **Go back to your browser**
2. **Refresh** your GitHub repository page
3. **You should see** all your files!

**✅ Files are on GitHub!**

---

## 🚀 PART D: Deploy on Vercel

### D.1: Go to Vercel

1. **Open new tab** in browser
2. **Go to**: https://vercel.com
3. **Click**: "Sign Up" (top right)

---

### D.2: Sign Up with GitHub

1. **Click**: "Continue with GitHub"
2. **Authorize** Vercel to access your GitHub
3. **Complete** sign-up process

**✅ You're now logged into Vercel!**

---

### D.3: Import Your Project

1. **Click**: "Add New..." button (top right)
2. **Select**: "Project"

**OR**

1. **Go to**: https://vercel.com/new

---

### D.4: Select Your Repository

1. **You'll see** a list of your GitHub repositories
2. **Find** your repository (the one you just pushed)
3. **Click**: "Import" button next to it

**✅ Repository selected!**

**❌ If you don't see your repository:**
- Click "Adjust GitHub App Permissions"
- Make sure all repositories are accessible
- Refresh the page

---

### D.5: Configure Project Settings

**Vercel will auto-detect Vite, but verify these settings:**

**Framework Preset**: 
- Should show: **Vite**
- If not, select "Vite" from dropdown

**Root Directory**: 
- Leave as: `./` (default)

**Build Command**: 
- Should show: `npm run build`
- If not, type: `npm run build`

**Output Directory**: 
- Should show: `dist`
- If not, type: `dist`

**Install Command**: 
- Should show: `npm install`
- If not, type: `npm install`

**✅ All settings look good!**

---

### D.6: Add Environment Variable (For Later)

**Before clicking Deploy:**

1. **Scroll down** to "Environment Variables" section
2. **Click**: "Add" or "+" button
3. **Enter**:
   - **Key**: `VITE_CHATBOT_URL`
   - **Value**: `http://localhost:8501` (we'll update this later)
4. **Select**: All environments (Production, Preview, Development)
5. **Click**: "Add" or "Save"

**✅ Environment variable added!**

**Note**: This is temporary. We'll update it after deploying the chatbot.

---

### D.7: Deploy!

1. **Scroll to bottom**
2. **Click**: "Deploy" button (big blue button)

**✅ Deployment started!**

---

### D.8: Wait for Build

**You'll see:**
- Build progress
- Installing dependencies...
- Building application...
- Deploying...

**⏳ This takes 2-5 minutes**

**You can watch the build logs in real-time!**

---

### D.9: Deployment Complete!

**When finished, you'll see:**

```
✅ Deployment Ready
Your project is live!
```

**You'll get a URL like:**
```
https://your-project-abc123.vercel.app
```

**📝 COPY THIS URL - You'll need it!**

**✅ Your frontend is now live!**

---

## 🧪 PART E: Test Your Deployment

### E.1: Open Your Live Site

1. **Click** the URL or copy it
2. **Open** in a new browser tab

**Expected Result:**
- Your application loads
- You see the Tamil Healthcare interface
- All pages work

**✅ Site is working!**

---

### E.2: Test Features

**Check these:**
- [ ] Home page loads
- [ ] Disease search works
- [ ] Quiz page works
- [ ] Navigation works
- [ ] Chatbot button appears (won't work yet - that's OK!)

**✅ All frontend features work!**

**Note**: Chatbot button won't work yet because we haven't deployed the chatbot. That's normal!

---

## 📝 PART F: Save Important Information

**Write down these details:**

1. **GitHub Repository URL**: 
   ```
   https://github.com/YOUR_USERNAME/YOUR_REPO
   ```

2. **Vercel Project URL**: 
   ```
   https://your-project-abc123.vercel.app
   ```

3. **Vercel Dashboard URL**: 
   ```
   https://vercel.com/YOUR_USERNAME/YOUR_PROJECT
   ```

**✅ Information saved!**

---

## 🎉 STEP 1 Complete!

**What you've accomplished:**
- ✅ Code is on GitHub
- ✅ Project is deployed on Vercel
- ✅ Site is live and accessible
- ✅ Environment variable is set (temporary)

**Next Steps:**
- Move to **STEP 2**: Deploy Smart Health Application
- Or **STEP 3**: Deploy Chatbot

---

## 🐛 Troubleshooting

### Problem: Git push fails with authentication error

**Solution:**
1. Generate GitHub Personal Access Token:
   - GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Generate new token (classic)
   - Select scopes: `repo` (full control)
   - Copy the token
2. When pushing, use token as password (not your GitHub password)

---

### Problem: Vercel build fails

**Solution:**
1. Check build logs in Vercel dashboard
2. Common issues:
   - Missing dependencies → Check `package.json`
   - TypeScript errors → Fix errors in code
   - Build command wrong → Verify it's `npm run build`

---

### Problem: Site loads but shows blank page

**Solution:**
1. Check browser console (F12) for errors
2. Verify `vercel.json` exists with correct rewrites
3. Check if `dist` folder is being created during build

---

### Problem: Environment variable not working

**Solution:**
1. Make sure variable name starts with `VITE_`
2. Redeploy after adding variable
3. Check variable is set for correct environment (Production/Preview/Development)

---

## ✅ Checklist for Step 1

Use this to track your progress:

- [ ] Opened PowerShell/Terminal
- [ ] Navigated to project folder
- [ ] Initialized git repository
- [ ] Added all files to git
- [ ] Created first commit
- [ ] Created GitHub repository
- [ ] Connected local code to GitHub
- [ ] Pushed code to GitHub
- [ ] Verified files on GitHub
- [ ] Signed up for Vercel
- [ ] Imported project to Vercel
- [ ] Configured project settings
- [ ] Added environment variable
- [ ] Deployed project
- [ ] Got deployment URL
- [ ] Tested live site
- [ ] Saved important URLs

**If all checked, Step 1 is complete! 🎉**

---

## 📞 Need Help?

If you get stuck at any step:
1. Check the error message carefully
2. Read the troubleshooting section above
3. Check Vercel build logs for specific errors
4. Make sure you followed each step exactly

**You've got this! 🚀**

