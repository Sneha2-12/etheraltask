# 📚 GitHub Setup & Push Guide

Complete guide to push EtheralTask to GitHub and configure for deployments.

## 🔧 Initial Setup

### Step 1: Initialize Git (if not already done)

```bash
cd /path/to/EtheralTask

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: EtheralTask application"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name:** `EtheralTask`
3. **Description:** Professional task management platform
4. Select **Public** (for portfolio) or **Private**
5. ✅ Skip "Initialize with README" (we have one)
6. Click "Create repository"

### Step 3: Push to GitHub

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/EtheralTask.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## 📝 Repository Structure

```
EtheralTask/
├── backend/
│   ├── src/
│   ├── .env.example
│   ├── Dockerfile
│   ├── Procfile
│   └── package.json
├── frontend/
│   ├── src/
│   ├── .env.example
│   ├── vite.config.js
│   └── package.json
├── .gitignore
├── README.md
├── QUICKSTART.md
├── DEPLOYMENT_GUIDE.md
└── railway.json
```

## 🔐 Security - Protect Sensitive Data

### .gitignore

Make sure `.gitignore` includes:

```
# Environment variables
.env
.env.local
.env.production.local
.env.*.local

# Dependencies
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Production
/dist
/build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.vite/

# IDE
.vscode/
.idea/
*.swp
*.swo
```

## 📋 Add GitHub Repository Secrets (for CI/CD)

1. Go to your GitHub repo
2. Settings → Secrets and variables → Actions
3. Add these secrets for automated deployments:
   - `MONGODB_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Your JWT secret key
   - `RAILWAY_TOKEN` - Your Railway API token

## 🔄 GitHub Workflow - Daily Development

### Create Feature Branch

```bash
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b bugfix/bug-description

# Or for documentation
git checkout -b docs/documentation-update
```

### Make Changes

```bash
# Check status
git status

# Stage changes
git add .

# Or stage specific files
git add backend/src/index.js

# Commit changes
git commit -m "Add feature: brief description"
```

### Push Changes

```bash
git push origin feature/your-feature-name
```

### Create Pull Request

1. Go to GitHub repo
2. Click "Compare & pull request"
3. Add description of changes
4. Request reviewers (if team)
5. Click "Create pull request"

### Merge to Main

1. Wait for CI/CD checks (if configured)
2. Click "Merge pull request"
3. Delete feature branch (optional)
4. Local cleanup:
   ```bash
   git checkout main
   git pull origin main
   git branch -d feature/your-feature-name
   ```

## 📊 Repository Badges

Add to your README.md:

```markdown
![GitHub Stars](https://img.shields.io/github/stars/YOUR_USERNAME/EtheralTask?style=social)
![GitHub Forks](https://img.shields.io/github/forks/YOUR_USERNAME/EtheralTask?style=social)
![License](https://img.shields.io/badge/License-MIT-blue)
![Node](https://img.shields.io/badge/Node-v20%2B-green)
![MongoDB](https://img.shields.io/badge/MongoDB-5.0%2B-brightgreen)
```

## 🚀 Enable Automatic Deployments

### With Railway

1. Go to Railway.app
2. Create new project
3. Select "Deploy from GitHub repo"
4. Authorize Railway
5. Select your EtheralTask repo
6. Select backend and frontend
7. Configure environment variables
8. Deploy!

Now every push to `main` automatically deploys!

## 📖 Contributing Guide

Create `CONTRIBUTING.md`:

```markdown
# Contributing to EtheralTask

We love contributions! Here's how to help:

## Getting Started

1. Fork the repository
2. Clone your fork
3. Create a feature branch
4. Make your changes
5. Push and create a PR

## Code Style

- Use ESLint for JavaScript
- Format with Prettier
- Write descriptive commit messages

## Testing

Before submitting:
- Test locally
- Check for console errors
- Verify all features work

## Pull Request Process

1. Update README if needed
2. Add tests if applicable
3. Follow code style
4. Add description
5. Link related issues

Thank you for contributing! ❤️
```

## 📊 GitHub Pages (Optional - for Documentation)

```bash
# Create docs branch
git checkout --orphan gh-pages

# Create simple index.html
echo "# EtheralTask Docs" > index.md

# Push documentation
git add index.md
git commit -m "Add GitHub Pages"
git push origin gh-pages
```

Enable in GitHub:
- Settings → Pages
- Source: gh-pages branch
- Your docs at: `https://YOUR_USERNAME.github.io/EtheralTask`

## 🔑 Access Tokens for Automation

### Generate GitHub Token

1. Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select scopes: `repo`, `workflow`
4. Copy token (save safely!)

Use for:
- Local scripts
- CI/CD pipelines
- Release automation

### Generate Railway Token

1. Railway account → Account settings
2. API Tokens
3. Create new token
4. Use in GitHub Actions

## 📈 Track Progress

### GitHub Projects

1. Go to repo → Projects tab
2. Create new project
3. Add issues as cards
4. Track progress visually

### GitHub Milestones

```bash
# Via web interface:
# Issues → Milestones → New milestone

# Track releases:
# v1.0.0 - Initial release
# v1.1.0 - Added real-time updates
# v2.0.0 - Mobile app
```

## 🏆 Release Management

### Create a Release

```bash
# Tag a version
git tag -a v1.0.0 -m "Version 1.0.0 - Initial Release"

# Push tag
git push origin v1.0.0
```

Or via GitHub:
1. Releases → Draft new release
2. Tag version: v1.0.0
3. Add release notes
4. Publish release

## 📞 Support & Issues

### Create Good Issues

When reporting bugs:

```markdown
## Description
Brief description of the issue

## Steps to Reproduce
1. Go to...
2. Click...
3. Error occurs

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: Windows 10
- Node: v20.0.0
- Browser: Chrome 120
```

### Request Features

```markdown
## Feature Request
Description of the feature

## Why?
Why this feature is needed

## Proposed Solution
How you'd implement it

## Alternatives
Other possible approaches
```

## 🎯 Best Practices

1. ✅ Write clear commit messages
2. ✅ Make small, focused commits
3. ✅ Update documentation
4. ✅ Test before pushing
5. ✅ Use descriptive branch names
6. ✅ Keep main branch clean
7. ✅ Review before merging
8. ✅ Delete merged branches

## 🔗 Useful Links

- GitHub Guides: https://guides.github.com
- Git Documentation: https://git-scm.com/doc
- GitHub Actions: https://github.com/features/actions
- Railway Integration: https://docs.railway.app/integrations/github

---

**Your repo is now on GitHub and ready to deploy! 🚀**

For deployment, check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

Happy coding! 💻
