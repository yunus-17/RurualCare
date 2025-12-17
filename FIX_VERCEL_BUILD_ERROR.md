# 🔧 Fix Vercel Build Error - package.json Not Found

## ❌ Error You're Seeing

```
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory
```

**Problem**: Vercel can't find your `package.json` file.

---

## ✅ Solution: Fix Root Directory

### Step 1: Check Your Repository Structure

Your repository should have `package.json` in the root. 

**Expected structure:**
```
your-repo/
├── package.json          ← Should be here
├── vite.config.ts
├── src/
├── public/
└── ...
```

**If your structure is:**
```
your-repo/
└── HCS/
    └── project/
        ├── package.json  ← package.json is here (wrong!)
        └── ...
```

**Then you need to fix the Root Directory!**

---

### Step 2: Fix Root Directory in Vercel

1. **Go to Vercel Dashboard**
2. **Select your project**
3. **Go to Settings** (top menu)
4. **Click "General"** (left sidebar)
5. **Scroll down** to "Root Directory"
6. **Click "Edit"**

**If your package.json is in a subfolder:**

**Option A**: If your repo structure is:
```
github.com/yunus-17/RuralCare/
└── HCS/
    └── project/
        ├── package.json
        └── ...
```

**Set Root Directory to:**
```
HCS/project
```

**Option B**: If your repo structure is:
```
github.com/yunus-17/RuralCare/
├── package.json
└── ...
```

**Set Root Directory to:**
```
./
```
(or leave it empty)

---

### Step 3: Save and Redeploy

1. **Click "Save"**
2. **Go to Deployments tab**
3. **Click "..."** (three dots) on latest deployment
4. **Click "Redeploy"**

**✅ Should work now!**

---

## 🔍 How to Check Your Repository Structure

### On GitHub:
1. Go to: `https://github.com/yunus-17/RuralCare`
2. **Look at the file structure**
3. **Find where `package.json` is located**

### If package.json is in root:
- Root Directory should be: `./` or empty

### If package.json is in `HCS/project/`:
- Root Directory should be: `HCS/project`

---

## 🎯 Most Likely Solution

Based on your project path `D:\HC\HCS\project`, if you pushed the entire `HCS` folder to GitHub, then:

**Set Root Directory to:**
```
HCS/project
```

---

## 📝 Step-by-Step Fix

1. **Vercel Dashboard** → Your Project
2. **Settings** → **General**
3. **Root Directory** → **Edit**
4. **Enter**: `HCS/project` (or whatever folder contains package.json)
5. **Save**
6. **Deployments** → **Redeploy**

---

## ✅ After Fix

You should see:
- ✅ Build starts successfully
- ✅ `npm install` runs
- ✅ `npm run build` completes
- ✅ Deployment succeeds

---

## 🆘 Still Not Working?

### Check 1: Verify package.json exists
- Go to GitHub repository
- Make sure `package.json` is there
- Check the exact path

### Check 2: Verify Root Directory path
- The path is **relative to repository root**
- Use forward slashes `/` not backslashes `\`
- No leading slash (use `HCS/project` not `/HCS/project`)

### Check 3: Check build logs
- Look for where it's trying to find package.json
- The path will show in the error

---

## 💡 Quick Fix Command

If you want to fix the repository structure instead:

**Option**: Push only the `project` folder contents to GitHub root

```bash
cd "D:\HC\HCS\project"
# Make sure you're in the project folder
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/yunus-17/RuralCare.git
git push -u origin main --force
```

**Then in Vercel:**
- Set Root Directory to: `./` (or leave empty)

---

**Try the Root Directory fix first - that's usually the issue!** 🚀

