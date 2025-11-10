# 📱 Expo Mobile App Setup Guide

## ⚡ Quick Start (Step-by-Step)

### Step 1: Backend Ko Network Pe Accessible Banayein

Backend ko apne computer ke IP address pe run karna hoga (localhost nahi).

#### 1.1 Apna IP Address Find Karein

**Windows:**
```cmd
ipconfig
```
`IPv4 Address` ko note karein (e.g., `192.168.1.100`)

**Mac/Linux:**
```bash
ifconfig | grep "inet "
```

#### 1.2 Backend Server Ko Update Karein

`backend/server.js` mein yeh change karein:

```javascript
// Change this line:
app.listen(PORT, () => {

// To this:
app.listen(PORT, '0.0.0.0', () => {
```

Backend restart karein:
```cmd
cd backend
npm start
```

### Step 2: Mobile App Mein IP Address Update Karein

**IMPORTANT:** Har file mein `192.168.1.100` ko apne actual IP se replace karein:

Files to update:
- `mobile-app/screens/LoginScreen.js`
- `mobile-app/screens/EmployeeDashboard.js`
- `mobile-app/screens/AdminDashboard.js`

```javascript
// Replace this:
const API_URL = 'http://192.168.1.100:3000/api';

// With your IP:
const API_URL = 'http://YOUR_IP_HERE:3000/api';
```

### Step 3: Expo App Install Karein

**Phone pe Expo Go app install karein:**
- Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

### Step 4: Mobile App Setup

```cmd
cd mobile-app
npm install
```

### Step 5: Expo Start Karein

```cmd
npx expo start
```

Ya agar globally install hai:
```cmd
expo start
```

### Step 6: QR Code Scan Karein

Terminal mein QR code dikhega:

**Android:**
- Expo Go app open karein
- "Scan QR Code" tap karein
- Terminal ka QR code scan karein

**iOS:**
- Camera app open karein
- QR code pe point karein
- Notification tap karein

## 🔧 Troubleshooting

### Problem: "Network response timed out"

**Solution:**
1. Phone aur computer same WiFi pe hain?
2. Firewall backend port 3000 ko block to nahi kar raha?
3. IP address sahi hai?

**Windows Firewall Allow Karein:**
```cmd
netsh advfirewall firewall add rule name="Node.js Server" dir=in action=allow protocol=TCP localport=3000
```

### Problem: "Unable to resolve host"

**Solution:**
- Mobile app files mein IP address check karein
- Backend running hai? Check: `http://YOUR_IP:3000/api/login`

### Problem: QR Code scan nahi ho raha

**Solution:**
- Tunnel mode use karein: `npx expo start --tunnel`
- Ya manually URL enter karein Expo Go app mein

## 📱 Test Karne Ka Tarika

1. **Backend Check:**
   - Browser mein: `http://YOUR_IP:3000`
   - Working hai to "Cannot GET /" dikhega (yeh normal hai)

2. **Login Test:**
   - Email: `employee@example.com`
   - Password: `emp123`
   - Role: Employee

3. **Features Test:**
   - Check-in/Check-out
   - Tasks complete karein
   - Pull to refresh

## 🚀 Production Build (Optional)

### Android APK:
```cmd
eas build --platform android
```

### iOS IPA:
```cmd
eas build --platform ios
```

## 📝 Important Notes

1. **Same Network:** Phone aur computer same WiFi network pe hone chahiye
2. **IP Address:** Har baar WiFi change hone pe IP update karna padega
3. **Backend Running:** Mobile app use karte waqt backend running hona chahiye
4. **Firewall:** Windows Firewall port 3000 allow kare

## 🎯 Quick Commands Reference

```cmd
# Backend start
cd backend
npm start

# Mobile app start
cd mobile-app
npx expo start

# Tunnel mode (if network issues)
npx expo start --tunnel

# Clear cache
npx expo start -c
```

## 🔐 Test Credentials

| Role     | Email                  | Password |
|----------|------------------------|----------|
| Admin    | admin@example.com      | admin123 |
| Lead     | lead@example.com       | lead123  |
| Employee | employee@example.com   | emp123   |

## 💡 Tips

- Development mein `--tunnel` mode slow ho sakta hai
- Production ke liye proper API URL use karein
- AsyncStorage automatically data save karta hai
- Pull to refresh se data update hota hai

## 🆘 Help

Agar koi issue aaye to:
1. Backend logs check karein
2. Expo terminal mein errors dekhein
3. Phone aur computer same network pe hain confirm karein
4. IP address sahi hai verify karein
