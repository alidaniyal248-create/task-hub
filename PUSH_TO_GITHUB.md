# 🚀 GitHub Pe Push Karne Ke Commands

## Step 1: GitHub Pe Naya Repository Banayein

1. Browser mein jaayein: https://github.com/new
2. Repository name: `task-hub` (ya koi bhi naam)
3. Description: "Full-stack task management app with React Native mobile app"
4. **Public** ya **Private** select karein
5. **DO NOT** initialize with README (already hai)
6. **Create repository** button click karein

## Step 2: Yeh Commands Copy Karein

GitHub page pe commands dikhenge. Ya neeche wale commands use karein:

### Commands (Apna username replace karein):

```cmd
git remote add origin https://github.com/YOUR_USERNAME/task-hub.git
git branch -M main
git push -u origin main
```

## Step 3: Agar Already Remote Hai

Agar error aaye "remote origin already exists", to pehle remove karein:

```cmd
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/task-hub.git
git push -u origin main
```

## 🔐 Authentication

Agar password maange:

### Option 1: Personal Access Token (Recommended)

1. GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Select scopes: `repo` (full control)
4. Copy token
5. Password ki jagah token paste karein

### Option 2: GitHub CLI

```cmd
# Install GitHub CLI
winget install GitHub.cli

# Login
gh auth login

# Push
git push -u origin main
```

## ✅ Verify

Push hone ke baad:
1. GitHub repository page refresh karein
2. Sab files dikhengi
3. README.md automatically display hoga

## 📁 What Will Be Pushed:

- ✅ Backend API (Express + Node.js)
- ✅ Frontend (HTML/CSS/JS)
- ✅ Mobile App (React Native + Expo)
- ✅ Documentation (README, guides)
- ✅ Configuration files

## 🚫 What Won't Be Pushed (gitignore):

- ❌ node_modules/
- ❌ .expo/
- ❌ .env files
- ❌ logs/

## 💡 Quick Copy-Paste

Replace `YOUR_USERNAME` with your GitHub username:

```cmd
git remote add origin https://github.com/YOUR_USERNAME/task-hub.git
git push -u origin main
```

## 🆘 Common Errors

### Error: "remote origin already exists"
```cmd
git remote remove origin
git remote add origin YOUR_REPO_URL
```

### Error: "failed to push"
```cmd
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Error: "authentication failed"
Use Personal Access Token instead of password

---

**Ready to push!** Just replace YOUR_USERNAME and run the commands! 🎉
