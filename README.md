# ✨ EtheralTask - Professional Task Management Platform

A modern, full-stack task management application built with **React**, **Express.js**, **MongoDB**, and **Tailwind CSS**. Features a stunning glassmorphism UI with real-time updates and seamless team collaboration.

![EtheralTask](https://img.shields.io/badge/Status-Active-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Node](https://img.shields.io/badge/Node-v20%2B-green)

---

## 🎯 Features

- ✅ **User Authentication** - Secure signup/login with JWT tokens
- ✅ **Task Management** - Create, update, and track tasks seamlessly
- ✅ **Project Organization** - Organize tasks by projects with color coding
- ✅ **Real-time Dashboard** - Live statistics and activity tracking
- ✅ **Team Collaboration** - Assign tasks and manage team members
- ✅ **Beautiful UI** - Glassmorphism design with smooth animations
- ✅ **Responsive Design** - Works perfectly on all devices
- ✅ **Dark Theme** - Eye-friendly dark mode by default
- ✅ **Production Ready** - Railway deployment configuration included

---

## 🏗️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS 4** - Utility-first CSS
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **React Hot Toast** - Notifications
- **Lucide React** - Beautiful icons

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin requests
- **Dotenv** - Environment variables

---

## 📁 Project Structure

```
EtheralTask/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Auth & validation
│   │   ├── config/          # Database config
│   │   └── index.js         # Server entry
│   ├── .env                 # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/           # React pages
│   │   ├── components/      # Reusable components
│   │   ├── context/         # Auth context
│   │   ├── services/        # API calls
│   │   ├── hooks/           # Custom hooks
│   │   ├── App.jsx          # Main app
│   │   └── main.jsx         # Entry point
│   ├── .env                 # Environment variables
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v20 or higher
- MongoDB (local or Atlas)
- npm or yarn

### Installation

**1. Clone Repository**
```bash
git clone https://github.com/yourusername/EtheralTask.git
cd EtheralTask
```

**2. Backend Setup**
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
MONGODB_URI=mongodb://localhost:27017/etherealtask
CLIENT_URL=http://localhost:5174
EOF

# Start development server
npm run dev
```

**3. Frontend Setup**
```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
VITE_API_URL=http://localhost:5000/api
EOF

# Start development server
npm run dev
```

**4. Access Application**
- Frontend: http://localhost:5174
- Backend API: http://localhost:5000
- Home Page: http://localhost:5174/

---

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/signup    - Register new user
POST   /api/auth/login     - Login user
GET    /api/auth/me        - Get current user (protected)
```

### Projects Endpoints
```
GET    /api/projects       - Get all user projects (protected)
POST   /api/projects       - Create new project (protected)
GET    /api/projects/:id   - Get project by ID (protected)
PUT    /api/projects/:id   - Update project (protected)
DELETE /api/projects/:id   - Delete project (protected)
```

### Tasks Endpoints
```
GET    /api/tasks/:projectId   - Get project tasks (protected)
POST   /api/tasks              - Create task (protected)
PUT    /api/tasks/:id          - Update task (protected)
DELETE /api/tasks/:id          - Delete task (protected)
```

### Dashboard Endpoints
```
GET    /api/dashboard          - Get dashboard stats (protected)
```

---

## 🔐 Authentication

The application uses **JWT (JSON Web Tokens)** for authentication:

1. User signs up/logs in
2. Server returns JWT token
3. Token is stored in localStorage
4. Token is sent with every request in Authorization header
5. Server validates token and grants access

**Token Format:**
```
Authorization: <jwt_token>
```

---

## 🎨 UI/UX Features

- **Glassmorphism Design** - Modern frosted glass effect
- **Gradient Backgrounds** - Blue to purple gradient theme
- **Smooth Animations** - Framer Motion transitions
- **Responsive Grid** - Adapts to all screen sizes
- **Dark Theme** - Eye-friendly dark color scheme
- **Interactive Elements** - Hover effects and transitions
- **Loading States** - Spinners and skeleton screens
- **Error Handling** - Toast notifications for feedback

---

## 🚢 Deployment on Railway

### Step 1: Prepare for Deployment

**Backend - Add Procfile**
```bash
cd backend
echo "web: npm start" > Procfile
```

**Backend - Update package.json**
```json
{
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  }
}
```

**Frontend - Build Configuration**
```bash
# Already configured in vite.config.js
npm run build  # Creates dist/ folder
```

### Step 2: Deploy to Railway

**Backend Deployment:**
1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Select `backend` directory as root
5. Add environment variables:
   - `PORT=5000`
   - `JWT_SECRET=your_secret_key`
   - `MONGODB_URI=your_mongodb_connection_string`
   - `CLIENT_URL=https://your-frontend-domain.railway.app`
6. Deploy and copy the URL (e.g., `https://etherealtask-api.railway.app`)

**Frontend Deployment:**
1. Click "New Project" → "Deploy from GitHub"
2. Select your repository
3. Select `frontend` directory as root
4. Add environment variables:
   - `VITE_API_URL=https://your-api-domain.railway.app/api`
5. Deploy and get your frontend URL

### Step 3: Update CORS & Environment

1. Update backend `.env` with frontend URL
2. Update frontend `.env.production` with backend API URL
3. Redeploy both services

---

## 🧪 Testing

### Manual Testing

**Signup Flow:**
1. Go to http://localhost:5174
2. Click "Get Started"
3. Fill signup form
4. Verify token is stored in localStorage
5. Should redirect to dashboard

**Login Flow:**
1. Go to http://localhost:5174/login
2. Enter credentials
3. Should redirect to dashboard
4. Dashboard loads with stats and data

**Create Project:**
1. Click "New Project" button
2. Fill project form
3. Should appear in projects list

**Task Management:**
1. Create tasks from project
2. Assign to team members
3. Update status
4. Dashboard updates in real-time

---

## 🐛 Troubleshooting

**CORS Error:**
```
Solution: Ensure CLIENT_URL in backend .env matches frontend URL
```

**MongoDB Connection Failed:**
```
Solution: Check MONGODB_URI in .env
- Local: mongodb://localhost:27017/etherealtask
- Atlas: mongodb+srv://user:pass@cluster.mongodb.net/etherealtask
```

**Token Not Working:**
```
Solution: Clear localStorage and login again
localStorage.clear()
```

**Build Failing:**
```
Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📝 Environment Variables

**Backend (.env)**
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this
MONGODB_URI=mongodb://localhost:27017/etherealtask
CLIENT_URL=http://localhost:5174
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🔄 Git Workflow

```bash
# Clone
git clone https://github.com/yourusername/EtheralTask.git

# Create feature branch
git checkout -b feature/your-feature

# Make changes
git add .
git commit -m "Add feature description"

# Push
git push origin feature/your-feature

# Create Pull Request on GitHub
```

---

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

---

## 🎯 Roadmap

- [ ] Real-time notifications with WebSockets
- [ ] File uploads for task attachments
- [ ] Advanced filtering and search
- [ ] Team roles and permissions
- [ ] Calendar view for tasks
- [ ] Mobile app (React Native)
- [ ] Dark/Light theme toggle
- [ ] Export to PDF/Excel
- [ ] Analytics dashboard
- [ ] Integrations (Slack, Teams, etc)

---

## 📄 License

This project is licensed under the **MIT License** - see LICENSE file for details

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 💬 Support

For support, email: support@etherealtask.com

Or open an issue on GitHub: [Issues](https://github.com/yourusername/EtheralTask/issues)

---

## 🙏 Acknowledgments

- React community for amazing tools
- Tailwind CSS for utilities
- Framer Motion for animations
- MongoDB for database
- Railway for hosting

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your@email.com

---

## 📊 Stats

![GitHub Stars](https://img.shields.io/github/stars/yourusername/EtheralTask?style=social)
![GitHub Forks](https://img.shields.io/github/forks/yourusername/EtheralTask?style=social)
![GitHub Issues](https://img.shields.io/github/issues/yourusername/EtheralTask)

---

**Built with ❤️ by Your Name**

*Last Updated: May 2026*
