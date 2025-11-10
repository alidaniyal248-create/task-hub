const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('../'));

// Mock Database
const users = [
  { id: 1, email: 'admin@example.com', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 2, email: 'lead@example.com', password: 'lead123', role: 'lead', name: 'Team Lead' },
  { id: 3, email: 'employee@example.com', password: 'emp123', role: 'employee', name: 'Alex Employee' }
];

let tasks = [
  { id: 1, title: 'Finalize Q3 Report Draft', dueTime: '4:00 PM', completed: true, progress: 100, assignedTo: 3 },
  { id: 2, title: 'Prepare for Client Meeting', dueTime: '11:00 AM', completed: false, progress: 75, assignedTo: 3 },
  { id: 3, title: 'Team Sync-up Call', dueTime: '2:00 PM', completed: false, progress: 0, assignedTo: 3 }
];

let attendance = [
  { id: 1, userId: 3, checkIn: '09:02 AM', checkOut: null, date: new Date().toISOString().split('T')[0] }
];

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied' });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Routes

// Login
app.post('/api/login', (req, res) => {
  const { email, password, role } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password && u.role === role);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET_KEY, { expiresIn: '24h' });
  
  res.json({ 
    success: true, 
    token, 
    user: { id: user.id, email: user.email, role: user.role, name: user.name }
  });
});

// Get Dashboard Stats (Admin)
app.get('/api/admin/stats', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  const totalEmployees = users.filter(u => u.role === 'employee').length;
  const activeTasks = tasks.filter(t => !t.completed).length;
  const todayAttendance = attendance.filter(a => a.date === new Date().toISOString().split('T')[0]);
  const attendanceRate = Math.round((todayAttendance.length / totalEmployees) * 100);
  
  res.json({
    totalEmployees: users.length,
    activeTasks,
    attendanceRate
  });
});

// Get Employee Tasks
app.get('/api/tasks', authenticateToken, (req, res) => {
  const userTasks = tasks.filter(t => t.assignedTo === req.user.id);
  res.json({ tasks: userTasks });
});

// Update Task Status
app.put('/api/tasks/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { completed, progress } = req.body;
  
  const task = tasks.find(t => t.id === parseInt(id));
  
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  if (completed !== undefined) task.completed = completed;
  if (progress !== undefined) task.progress = progress;
  
  res.json({ success: true, task });
});

// Check-in/Check-out
app.post('/api/attendance/checkin', authenticateToken, (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const existing = attendance.find(a => a.userId === req.user.id && a.date === today);
  
  if (existing) {
    return res.status(400).json({ error: 'Already checked in today' });
  }
  
  const newAttendance = {
    id: attendance.length + 1,
    userId: req.user.id,
    checkIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    checkOut: null,
    date: today
  };
  
  attendance.push(newAttendance);
  res.json({ success: true, attendance: newAttendance });
});

app.post('/api/attendance/checkout', authenticateToken, (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const record = attendance.find(a => a.userId === req.user.id && a.date === today);
  
  if (!record) {
    return res.status(400).json({ error: 'No check-in record found' });
  }
  
  if (record.checkOut) {
    return res.status(400).json({ error: 'Already checked out' });
  }
  
  record.checkOut = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  res.json({ success: true, attendance: record });
});

// Get Attendance Status
app.get('/api/attendance/status', authenticateToken, (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const record = attendance.find(a => a.userId === req.user.id && a.date === today);
  
  res.json({ attendance: record || null });
});

// Create New Task (Admin/Lead)
app.post('/api/tasks', authenticateToken, (req, res) => {
  if (req.user.role === 'employee') {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  const { title, dueTime, assignedTo } = req.body;
  
  const newTask = {
    id: tasks.length + 1,
    title,
    dueTime,
    completed: false,
    progress: 0,
    assignedTo: parseInt(assignedTo)
  };
  
  tasks.push(newTask);
  res.json({ success: true, task: newTask });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Network: http://${getLocalIP()}:${PORT}`);
  console.log('\nTest Credentials:');
  console.log('Admin: admin@example.com / admin123');
  console.log('Lead: lead@example.com / lead123');
  console.log('Employee: employee@example.com / emp123');
});

function getLocalIP() {
  const os = require('os');
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}
