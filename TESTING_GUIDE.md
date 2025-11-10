# 🧪 Complete Testing Guide - AI Task Hub

## ✅ Pre-requisites Check

1. **Backend Status**: Running on http://localhost:3000
2. **Browser**: Chrome/Firefox/Edge (latest version)
3. **Internet**: Required for Tailwind CSS & Google Fonts

---

## 🔐 Test 1: Login Functionality

### Admin Login Test
1. Open: `frontend/login.html`
2. Enter:
   - Email: `admin@example.com`
   - Password: `admin123`
   - Role: Select **Admin**
3. Click **Login**
4. **Expected**: Redirect to Admin Dashboard

### Employee Login Test
1. Refresh page or logout
2. Enter:
   - Email: `employee@example.com`
   - Password: `emp123`
   - Role: Select **Employee**
3. Click **Login**
4. **Expected**: Redirect to Employee Dashboard

### Lead Login Test
1. Refresh page or logout
2. Enter:
   - Email: `lead@example.com`
   - Password: `lead123`
   - Role: Select **Lead**
3. Click **Login**
4. **Expected**: Redirect to Lead Dashboard

### Error Handling Test
1. Enter wrong password: `wrongpass`
2. Click **Login**
3. **Expected**: Red error message "Invalid credentials"

---

## 👨‍💼 Test 2: Admin Dashboard

### Stats Display Test
1. Login as Admin
2. **Check**:
   - Total Employees: Should show `3`
   - Active Tasks: Should show `2`
   - Daily Attendance: Should show percentage with animated circle

### Real-time Updates Test
1. Keep Admin dashboard open
2. Open new tab → Login as Employee
3. Employee dashboard pe check-in karein
4. Admin dashboard refresh karein
5. **Expected**: Attendance percentage update hoga

### Navigation Test
1. Bottom navigation bar check karein
2. Click on different tabs (Tasks, Employees, Reports)
3. **Expected**: Icons highlight honi chahiye

### Logout Test
1. Top-right corner pe logout icon click karein
2. **Expected**: Login page pe redirect ho

---

## 👨‍💻 Test 3: Employee Dashboard

### Attendance Check-in Test
1. Login as Employee
2. **Check-In** button click karein
3. **Expected**: 
   - Status update: "Checked-in at: [TIME]"
   - Button text change: "Check-Out"

### Attendance Check-out Test
1. After check-in, **Check-Out** button click karein
2. **Expected**:
   - Status: "Checked-in: [TIME] | Checked-out: [TIME]"
   - Button disabled with "Completed" text

### Task Completion Test
1. Tasks list mein checkbox click karein
2. **Expected**:
   - Checkbox checked ho jaye
   - Progress bar 100% ho jaye
   - Task summary update: "(X/Y Completed)"

### Task Uncomplete Test
1. Completed task ka checkbox uncheck karein
2. **Expected**:
   - Progress bar 0% ho jaye
   - Task summary update ho

### AI Insight Display Test
1. Scroll down
2. **Check**: AI Insight card visible ho with tip

---

## 👥 Test 4: Team Lead Dashboard

### Basic Access Test
1. Login as Lead
2. **Expected**: Welcome message with "Team Lead Dashboard"

### Navigation Test
1. Bottom tabs check karein
2. **Expected**: Dashboard, Tasks, Team tabs visible

---

## 🔄 Test 5: API Integration

### Backend Connection Test
1. Backend stop karein (Ctrl+C in terminal)
2. Login try karein
3. **Expected**: Error message "Server connection error"
4. Backend restart karein
5. Login again
6. **Expected**: Successful login

### Token Expiry Test
1. Login karein
2. Browser console open karein (F12)
3. Type: `localStorage.removeItem('token')`
4. Page refresh karein
5. **Expected**: Redirect to login page

### Role-based Access Test
1. Login as Employee
2. Browser console mein type:
```javascript
fetch('http://localhost:3000/api/admin/stats', {
  headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
}).then(r => r.json()).then(console.log)
```
3. **Expected**: Error "Access denied" (403)

---

## 🎨 Test 6: UI/UX Testing

### Responsive Design Test
1. Browser window resize karein (mobile size)
2. **Check**: All elements properly aligned
3. Bottom navigation visible and functional

### Dark Theme Test
1. All pages dark theme mein hone chahiye
2. Text readable ho
3. Glassmorphism effects visible

### Animation Test
1. Login button hover karein
2. Input fields focus karein
3. **Expected**: Glow effects and smooth transitions

### Password Visibility Toggle
1. Password field mein type karein
2. Eye icon click karein
3. **Expected**: Password visible/hidden toggle

---

## 🐛 Test 7: Error Scenarios

### Network Error Test
1. Backend running hai ensure karein
2. Browser DevTools → Network tab → Offline mode enable
3. Login try karein
4. **Expected**: Connection error message

### Invalid Token Test
1. Login karein
2. Console mein: `localStorage.setItem('token', 'invalid-token')`
3. Dashboard refresh karein
4. **Expected**: Redirect to login

### Duplicate Check-in Test
1. Employee login → Check-in karein
2. Page refresh karein
3. Check-in again try karein
4. **Expected**: Already checked in (button shows Check-Out)

---

## 📊 Test 8: Data Persistence

### Task State Persistence
1. Employee login → Task complete karein
2. Logout karein
3. Login again
4. **Expected**: Task still completed

### Attendance Persistence
1. Check-in karein
2. Logout → Login again
3. **Expected**: Check-in status maintained

---

## 🔧 Test 9: Browser Compatibility

Test in multiple browsers:
- ✅ Chrome
- ✅ Firefox
- ✅ Edge
- ✅ Safari (if available)

---

## 📝 Test 10: Console Errors

1. Open Browser DevTools (F12)
2. Check Console tab
3. **Expected**: No red errors (warnings OK)

---

## ✅ Success Criteria

All tests should pass:
- [x] Login works for all roles
- [x] Dashboard displays correct data
- [x] API calls successful
- [x] Error handling works
- [x] UI responsive and smooth
- [x] No console errors
- [x] Token authentication working
- [x] Role-based access control working

---

## 🚨 Common Issues & Solutions

### Issue 1: "Server connection error"
**Solution**: Check if backend is running on port 3000

### Issue 2: CORS error
**Solution**: Backend already has CORS enabled, restart backend

### Issue 3: Blank dashboard
**Solution**: Check browser console for errors, verify token in localStorage

### Issue 4: Login redirects to wrong dashboard
**Solution**: Clear localStorage and login again

### Issue 5: Tasks not updating
**Solution**: Check network tab in DevTools, verify API response

---

## 🎯 Quick Test Checklist

```
□ Backend running on localhost:3000
□ Login page opens without errors
□ Admin login successful
□ Employee login successful
□ Lead login successful
□ Admin dashboard shows stats
□ Employee can check-in
□ Employee can check-out
□ Tasks can be marked complete
□ Logout works
□ Error messages display correctly
□ No console errors
□ Responsive on mobile view
```

---

## 📞 Need Help?

Check:
1. Backend terminal for errors
2. Browser console (F12) for frontend errors
3. Network tab for API call failures
4. README.md for setup instructions
