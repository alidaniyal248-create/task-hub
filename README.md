# AI Task Hub - Full Stack Application

Complete task management system with role-based authentication (Admin, Team Lead, Employee).

## Features

- **Authentication**: JWT-based login with role-based access
- **Admin Dashboard**: View stats (employees, tasks, attendance)
- **Employee Dashboard**: Check-in/out, view and update tasks
- **Team Lead Dashboard**: Manage team tasks
- **Real-time Updates**: Dynamic data loading from backend

## Tech Stack

**Frontend**: HTML, Tailwind CSS, Vanilla JavaScript
**Backend**: Node.js, Express.js
**Auth**: JWT (JSON Web Tokens)

## Installation & Setup

### 1. Backend Setup

```cmd
cd backend
npm install
npm start
```

Backend will run on `http://localhost:3000`

### 2. Frontend Setup

Open `frontend/login.html` in your browser or use a local server:

```cmd
cd frontend
python -m http.server 8000
```

Then visit `http://localhost:8000/login.html`

## Test Credentials

| Role     | Email                  | Password |
|----------|------------------------|----------|
| Admin    | admin@example.com      | admin123 |
| Lead     | lead@example.com       | lead123  |
| Employee | employee@example.com   | emp123   |

## API Endpoints

### Authentication
- `POST /api/login` - User login

### Admin Routes (Requires admin role)
- `GET /api/admin/stats` - Get dashboard statistics

### Employee Routes
- `GET /api/tasks` - Get user tasks
- `PUT /api/tasks/:id` - Update task status
- `POST /api/attendance/checkin` - Check-in
- `POST /api/attendance/checkout` - Check-out
- `GET /api/attendance/status` - Get attendance status

### Task Management (Admin/Lead)
- `POST /api/tasks` - Create new task

## Configuration

### CORS Settings
Backend allows all origins by default. For production, update in `server.js`:

```javascript
app.use(cors({
  origin: 'https://your-domain.com'
}));
```

### Environment Variables
Create `.env` file in backend folder (see `.env.example`):

```
PORT=3000
SECRET_KEY=your-secret-key-here
```

## Project Structure

```
├── backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Dependencies
│   └── .env.example       # Environment template
├── frontend/
│   ├── login.html         # Login page
│   ├── admin-dashboard.html
│   ├── employee-dashboard.html
│   └── lead-dashboard.html
└── README.md
```

## Development

### Backend Development Mode
```cmd
npm install -g nodemon
cd backend
npm run dev
```

### Testing API
Use Postman or curl:

```bash
# Login
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123","role":"admin"}'

# Get Stats (with token)
curl http://localhost:3000/api/admin/stats \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Error Handling

- Invalid credentials: Returns 401 error
- Unauthorized access: Returns 403 error
- Server errors: Returns 500 with error message
- Frontend shows user-friendly error messages

## Security Notes

⚠️ **For Production:**
1. Change `SECRET_KEY` in server.js
2. Use environment variables for sensitive data
3. Enable HTTPS
4. Implement rate limiting
5. Add input validation
6. Use secure password hashing (bcrypt)
7. Store passwords in database, not in code

## Future Improvements

- Database integration (MongoDB/PostgreSQL)
- Password hashing with bcrypt
- Email verification
- Password reset functionality
- File upload for tasks
- Real-time notifications (Socket.io)
- Task comments and attachments
- Advanced reporting and analytics

## Troubleshooting

**Backend not starting?**
- Check if port 3000 is available
- Run `npm install` again

**CORS errors?**
- Ensure backend is running
- Check API_URL in frontend files

**Login not working?**
- Verify backend is running on port 3000
- Check browser console for errors
- Ensure credentials match test accounts

## License

MIT License - Free to use and modify
