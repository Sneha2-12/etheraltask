# 🚢 Railway Deployment Guide - EtheralTask

Complete guide to deploy your EtheralTask application on Railway.app

---

## 📋 Prerequisites

- ✅ GitHub account with your repository pushed
- ✅ Railway.app account (free tier available)
- ✅ MongoDB Atlas account (for database hosting)
- ✅ Environment variables configured

---

## 🔧 Setup MongoDB Atlas (Database)

### Step 1: Create MongoDB Atlas Cluster

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up / Log in
3. Click "Create" → "Build a Cluster"
4. Select:
   - Cloud Provider: AWS
   - Region: Choose closest to you
   - Cluster Tier: M0 (Free)
5. Click "Create Cluster"

### Step 2: Set Database Credentials

1. Go to "Database Access"
2. Click "Add New Database User"
3. Create username & password (save these!)
4. Click "Add User"

### Step 3: Get Connection String

1. Go to "Clusters" → "Connect"
2. Click "Connect your application"
3. Copy connection string (resembles):
   ```
   mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<password>` with your password
5. Add database name at end:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/etherealtask
   ```

### Step 4: Whitelist IP

1. Go to "Network Access"
2. Click "Add IP Address"
3. Select "Allow access from anywhere"
4. Click "Confirm"

---

## 🚀 Deploy on Railway

### Step 1: Create Railway Project

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Authorize Railway to access GitHub
6. Select your EtheralTask repository
7. Click "Deploy"

### Step 2: Add Backend Service

1. Click "New Service" → "GitHub Repo"
2. Select your repo
3. In service settings:
   - **Name:** `api`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

4. Add Environment Variables (click "Variables"):
   ```
   PORT=5000
   NODE_ENV=production
   JWT_SECRET=your_secret_key_change_this_to_something_random
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/etherealtask
   CLIENT_URL=https://<your-frontend-domain>.railway.app
   ```

5. Save and deploy

### Step 3: Get Backend API URL

1. After backend deploys, go to "Deployments"
2. Copy the "Railway Provided Domain" (e.g., `etherealtask-api.railway.app`)
3. Backend URL will be: `https://etherealtask-api.railway.app`

### Step 4: Add Frontend Service

1. Click "New Service" → "GitHub Repo"
2. Select your repo
3. In service settings:
   - **Name:** `web`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run preview` or use static hosting

4. Add Environment Variables:
   ```
   VITE_API_URL=https://etherealtask-api.railway.app/api
   ```

5. Save and deploy

### Step 5: Configure Frontend for Production

Update `frontend/.env.production`:
```env
VITE_API_URL=https://your-api-domain.railway.app/api
```

Update `frontend/vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    middlewareMode: true,
  },
  preview: {
    middlewareMode: true,
    port: 3000,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
```

---

## ✅ Verify Deployment

### Test Backend API

```bash
# Test health check
curl https://your-api-domain.railway.app/

# Test signup
curl -X POST https://your-api-domain.railway.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"test123"}'
```

### Test Frontend

1. Visit `https://your-frontend-domain.railway.app`
2. You should see the home page
3. Try signing up
4. Verify login works
5. Check dashboard displays correctly

---

## 🔄 Update Backend URL in Frontend

If backend URL changes:

1. Update `frontend/.env.production`
2. Update `VITE_API_URL` in Railway frontend service variables
3. Redeploy frontend

---

## 🔒 Security Best Practices

### 1. Change JWT Secret
```env
JWT_SECRET=generate_random_string_at_least_32_chars
# Use: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. Hide Sensitive Data
```
# Add to .gitignore
.env
.env.local
.env.production.local
```

### 3. Use Railway Secrets
1. Go to Project Settings → Variables
2. Create new "Secrets" not "Variables"
3. Secrets won't appear in logs

### 4. Enable HTTPS
- Railway automatically provides HTTPS
- Update `CLIENT_URL` to use `https://`

---

## 📊 Monitor Deployments

### View Logs
1. Go to your service on Railway
2. Click "Deployments"
3. Select deployment
4. View logs in real-time

### Common Issues

**"Cannot find module"**
```
Solution: Make sure node_modules is installed
npm install before deploying
```

**"MONGODB_URI not set"**
```
Solution: Add MONGODB_URI to Railway environment variables
```

**"CORS Error"**
```
Solution: Update CLIENT_URL in backend to match frontend domain
```

**"Cannot connect to database"**
```
Solution: 
1. Verify MongoDB Atlas IP whitelist
2. Check connection string format
3. Ensure password has no special chars or URL encode them
```

---

## 🆘 Troubleshooting

### Deployment Fails
1. Check build logs for errors
2. Ensure all dependencies in package.json
3. Verify environment variables are set
4. Check Git commit includes all files

### Backend Returns 500 Error
1. Check backend logs in Railway
2. Verify MONGODB_URI is correct
3. Check JWT_SECRET is set
4. Ensure database has tables/collections

### Frontend Cannot Connect to Backend
1. Verify VITE_API_URL in frontend
2. Check CORS settings in backend
3. Verify CLIENT_URL in backend matches frontend domain
4. Check network tab in browser DevTools

### Blank Page After Deployment
1. Clear browser cache
2. Check frontend build succeeded
3. Verify environment variables
4. Check browser console for errors

---

## 📈 Scaling & Optimization

### Add Database Backups
1. In MongoDB Atlas
2. Go to "Backup"
3. Enable "Backup Compliance"
4. Set automatic backups

### Monitor Performance
1. Railway Dashboard shows CPU/Memory usage
2. Set alerts for high usage
3. Upgrade tier if needed

### Optimize Database
```javascript
// Add indexes in models
schema.index({ email: 1 }, { unique: true });
```

---

## 🔄 Continuous Deployment

Railway automatically deploys when you push to GitHub:

1. Make changes locally
2. Commit and push to GitHub
3. Railway detects changes
4. Automatically rebuilds and deploys
5. No manual steps needed!

---

## 📱 Access Your App

Once deployed:

- **Frontend:** `https://your-frontend-domain.railway.app`
- **Backend:** `https://your-api-domain.railway.app`
- **API Docs:** Available in README

---

## 💰 Pricing

**Railway Free Tier:**
- $5 credit/month
- Enough for small projects
- Shared resources
- Perfect for learning

**Paid Plans:**
- Pay as you go
- Dedicated resources
- Better performance
- Email support

---

## 📞 Support

- Railway Docs: https://docs.railway.app
- Railway Support: hello@railway.app
- GitHub Issues: Your repository

---

## ✨ Next Steps

1. ✅ Deploy on Railway
2. ✅ Share your app with friends
3. ✅ Add more features
4. ✅ Grow your user base
5. ✅ Submit to Product Hunt

---

**Congratulations! 🎉 Your app is live!**

Built with ❤️ using EtheralTask
