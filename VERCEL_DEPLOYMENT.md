# Vercel Deployment Guide

## Prerequisites
- Vercel account (sign up at https://vercel.com)
- Project pushed to GitHub/GitLab/Bitbucket
- Environment variables configured

## Setup Steps

### 1. Connect Your Repository
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Select your GitHub/GitLab/Bitbucket repository
4. Click "Import"

### 2. Configure Environment Variables
In the Vercel dashboard, add the following environment variables:

```
OPENROUTER_API_KEY=sk-or-v1-xxxxx...
OPENROUTER_CHAT_MODEL=openai/gpt-4o-mini
OPENROUTER_EMBEDDING_MODEL=openai/text-embedding-3-small
API_HOST=0.0.0.0
API_PORT=3000
```

### 3. Configure Project Settings
1. **Framework**: Select "Vite"
2. **Build Command**: `npm install && cd frontend && npm install && npm run build`
3. **Output Directory**: `frontend/dist`
4. **Install Command**: `npm install && cd frontend && npm install`
5. **Root Directory**: `./` (leave default)

### 4. Deploy
- Click "Deploy"
- Vercel will automatically build and deploy your project
- Backend API will be available at: `https://your-project.vercel.app/api/*`
- Frontend will be available at: `https://your-project.vercel.app`

## Project Structure for Vercel

```
project/
├── vercel.json                 # Vercel configuration
├── .vercelignore              # Files to ignore
├── api/                       # Serverless functions
│   └── index.py               # FastAPI handler
├── backend/                   # Backend source
│   ├── api.py
│   ├── ai_utils.py
│   ├── memory_system.py
│   ├── rag_system.py
│   ├── requirements.txt
│   └── ...
├── frontend/                  # Frontend source
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── ...
└── requirements.txt           # Python dependencies
```

## Updating Frontend API Endpoint

Create `frontend/.env.production`:
```
VITE_API_BASE_URL=https://your-project.vercel.app
```

Or set it in Vercel Environment Variables:
```
VITE_API_BASE_URL=https://your-project.vercel.app
```

## Troubleshooting

### 404 Errors on API Calls
- Ensure `vercel.json` routes are correctly configured
- Check that `api/index.py` exists and is properly set up
- Verify environment variables are set in Vercel dashboard

### Build Failures
- Check build logs in Vercel dashboard
- Ensure `requirements.txt` is in the root directory
- Verify `backend/requirements.txt` has all dependencies

### CORS Issues
- The backend already has CORS middleware configured
- Ensure `VITE_API_BASE_URL` matches the production domain

## Local Testing Before Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Test locally
vercel dev

# Deploy
vercel --prod
```

## Additional Resources
- [Vercel Python Support](https://vercel.com/docs/concepts/functions/serverless-functions/supported-languages#python)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Vercel Routing](https://vercel.com/docs/configuration#routes)
