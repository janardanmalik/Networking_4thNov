# Vercel Deployment Guide for NIA Registration Form

## 🚀 Quick Deployment Steps

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI globally:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from project directory:**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? **Yes**
   - Which scope? **Your account**
   - Link to existing project? **No** (for first deployment)
   - Project name: **nia-registration-form** (or your preferred name)
   - Directory: **./** (current directory)
   - Override settings? **No**

### Method 2: GitHub Integration

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NIA registration form"
   git branch -M main
   git remote add origin https://github.com/yourusername/nia-registration.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import from GitHub
   - Select your repository
   - Vercel will auto-detect Next.js settings

## 🔧 Build Configuration

### Build Commands for Vercel:
```bash
# Install dependencies
npm install --legacy-peer-deps

# Build command
npm run build

# Start command (for production)
npm run start
```

### Vercel Settings:
- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `.next` (auto-detected)
- **Install Command:** `npm install --legacy-peer-deps`

## 📁 Project Structure
```
├── app/                    # Next.js app directory
├── components/            # React components
├── public/               # Static assets
├── registration-form.tsx # Main form component
├── package.json         # Dependencies
├── next.config.mjs      # Next.js config
├── vercel.json          # Vercel config
└── tailwind.config.js   # Tailwind config
```

## 🌐 Environment Variables (if needed)

If you need to add environment variables:
1. Go to your Vercel project dashboard
2. Settings → Environment Variables
3. Add any required variables

## 🔄 Deployment Process

1. **Local Testing:**
   ```bash
   npm run build
   npm run start
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

3. **Automatic Deployments:**
   - Every push to main branch triggers deployment
   - Preview deployments for pull requests

## 📊 Monitoring

- **Vercel Dashboard:** Monitor deployments, performance, and analytics
- **Function Logs:** Check serverless function execution
- **Edge Network:** Global CDN performance

## 🚨 Troubleshooting

### Common Issues:

1. **Build Failures:**
   - Check `vercel.json` configuration
   - Ensure all dependencies are in `package.json`
   - Use `--legacy-peer-deps` for dependency conflicts

2. **Image Loading Issues:**
   - Add images to `public/` directory
   - Use relative paths: `/images/logo.png`

3. **Environment Variables:**
   - Add in Vercel dashboard under Settings
   - Use `process.env.VARIABLE_NAME` in code

## ✅ Post-Deployment Checklist

- [ ] Form loads correctly
- [ ] All form fields are functional
- [ ] Google Apps Script integration works
- [ ] Images load properly
- [ ] Mobile responsiveness works
- [ ] Form submission works end-to-end

## 🔗 Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel CLI Reference](https://vercel.com/docs/cli)
