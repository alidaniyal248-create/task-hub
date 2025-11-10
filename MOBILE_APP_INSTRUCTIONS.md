# 📱 Mobile App Setup - Step by Step

## ⚠️ Important: Path Issue Fix

Aapke system pe path bahut lamba hai, isliye Expo error de raha hai. 

## 🔧 Solution: Project Ko Short Path Mein Move Karein

### Option 1: Recommended (Quick Fix)

1. **Project ko C drive root mein copy karein:**
```cmd
xcopy /E /I "C:\Users\PMYLS\OneDrive\Desktop\stitch_login_onboarding_screen" "C:\task-hub"
```

2. **Naye location pe jaayein:**
```cmd
cd C:\task-hub
```

3. **Backend start karein:**
```cmd
cd backend
npm start
```

4. **Naye terminal mein mobile app start karein:**
```cmd
cd C:\task-hub\mobile-app
npx expo start
```

### Option 2: Desktop Pe Rename Karein

1. Folder ko rename karein: `stitch_login_onboarding_screen` → `task-hub`
2. Phir commands run karein:

```cmd
cd C:\Users\PMYLS\OneDrive\Desktop\task-hub\mobile-app
npx expo start
```

## 📱 Expo App Mein Test Karne Ka Tarika

### Step 1: Backend Running Hai?
```cmd
cd backend
npm start
```

Output mein dikhega:
```
Server running on http://localhost:3000
Network: http://172.17.224.1:3000
```

### Step 2: Expo Start Karein
```cmd
cd mobile-app
npx expo start
```

### Step 3: QR Code Scan Karein

Terminal mein QR code dikhega:

**Android Phone:**
1. Play Store se "Expo Go" app install karein
2. Expo Go app open karein
3. "Scan QR Code" button tap karein
4. Terminal ka QR code scan karein

**iPhone:**
1. App Store se "Expo Go" app install karein
2. Camera app open karein
3. QR code pe point karein
4. Notification tap karein

### Step 4: Login Karein

App open hone ke baad:
- **Email:** employee@example.com
- **Password:** emp123
- **Role:** Employee

## 🎯 Features Test Karein

1. **Check-in Button** tap karein
2. **Tasks** ko complete mark karein (checkbox tap karein)
3. **Pull down** to refresh data
4. **Logout** button se logout karein

## 🔍 Troubleshooting

### Problem: "Network request failed"

**Check karein:**
1. Backend running hai? (`npm start` backend folder mein)
2. Phone aur computer same WiFi pe hain?
3. Windows Firewall port 3000 allow kar raha hai?

**Firewall Fix:**
```cmd
netsh advfirewall firewall add rule name="Node Server" dir=in action=allow protocol=TCP localport=3000
```

### Problem: QR Code scan nahi ho raha

**Solution:**
```cmd
npx expo start --tunnel
```

Tunnel mode slow hai but har network pe kaam karta hai.

### Problem: "Unable to resolve module"

**Solution:**
```cmd
cd mobile-app
rm -rf node_modules
npm install
npx expo start --clear
```

## 📝 Current Configuration

**Backend IP:** `http://172.17.224.1:3000`
**API Endpoint:** `http://172.17.224.1:3000/api`

Agar WiFi change ho to mobile app files mein IP update karna padega:
- `mobile-app/screens/LoginScreen.js`
- `mobile-app/screens/EmployeeDashboard.js`
- `mobile-app/screens/AdminDashboard.js`

## 🎨 App Features

### Employee Dashboard:
- ✅ Check-in/Check-out
- ✅ View assigned tasks
- ✅ Mark tasks complete
- ✅ Progress tracking
- ✅ AI productivity tips
- ✅ Pull to refresh

### Admin Dashboard:
- ✅ Total employees count
- ✅ Active tasks count
- ✅ Attendance percentage
- ✅ Real-time stats

### Lead Dashboard:
- ✅ Team overview
- ✅ Task management

## 🔐 All Test Credentials

| Role     | Email                  | Password |
|----------|------------------------|----------|
| Admin    | admin@example.com      | admin123 |
| Lead     | lead@example.com       | lead123  |
| Employee | employee@example.com   | emp123   |

## 💡 Pro Tips

1. **Development:** Expo Go app use karein (fast testing)
2. **Production:** APK build karein (`eas build`)
3. **Debugging:** Shake phone for dev menu
4. **Reload:** Press 'r' in terminal
5. **Clear cache:** `npx expo start -c`

## 🚀 Next Steps

1. Path short karein (C:\task-hub)
2. Backend start karein
3. Expo start karein
4. QR code scan karein
5. App test karein!

Koi problem ho to mujhe batayein! 🎉
