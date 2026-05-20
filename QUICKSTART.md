# 🚀 Quick Start Guide

Get EtheralTask running in minutes!

## Prerequisites
- Node.js v20+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy example env (adjust values as needed)
cp .env.example .env

# Start server
npm run dev
```

Backend running on: http://localhost:5000

## Setup Frontend

```bash
cd frontend

# Install dependencies  
npm install

# Copy example env
cp .env.example .env

# Start dev server
npm run dev
```

Frontend running on: http://localhost:5174

## Test the App

1. **Visit Home:** http://localhost:5174
2. **Sign Up:** Create a test account
3. **Login:** Use your credentials
4. **Dashboard:** See your projects and tasks
5. **Create Project:** Click "New Project"

## Build for Production

```bash
# Frontend build
cd frontend
npm run build

# Backend is ready to deploy as-is
# Just run: npm start
```

## Deploy to Railway

Follow the detailed [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

## Troubleshooting

**Backend won't connect to MongoDB?**
- Verify MONGODB_URI in `.env`
- Check MongoDB is running (local) or connection string is correct (Atlas)
- Ensure IP is whitelisted (Atlas only)

**Frontend can't connect to backend?**
- Check VITE_API_URL in `.env`
- Verify backend is running on port 5000
- Check browser DevTools Network tab for CORS errors

**Package not found errors?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## Next Steps

- Read [README.md](./README.md) for full documentation
- Check [API documentation](./README.md#-api-documentation) for endpoints
- Setup [Railway deployment](./DEPLOYMENT_GUIDE.md)
- Customize theme and features

## Get Help

- GitHub Issues: Post your questions
- Check existing issues for solutions
- Read error messages carefully - they often point to the solution

Happy coding! 🎉
