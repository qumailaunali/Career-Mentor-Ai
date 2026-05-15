# Vercel Deployment Guide - Multiple Services

## Prerequisites
- Vercel account (sign up at https://vercel.com)
- Project pushed to GitHub/GitLab/Bitbucket
- Environment variables configured

## Project Structure

```
project/
├── vercel.json                 # Vercel configuration (experimentalServices)
├── .vercelignore              # Files to ignore
├── backend/                   # Backend service (FastAPI)
│   ├── api.py
│   ├── ai_utils.py
│   ├── memory_system.py
│   ├── rag_system.py
│   ├── requirements.txt
│   └── .env
├── frontend/                  # Frontend service (Vite)
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
└── requirements.txt           # Python dependencies for backend
```

## Vercel Configuration

The `vercel.json` uses `experimentalServices` to deploy both services:

```json
{
  "version": 2,
  "experimentalServices": {
    "frontend": {
      "entrypoint": "frontend",
      "routePrefix": "/",
      "framework": "vite"
    },
    "backend": {
      "entrypoint": "backend",
      "routePrefix": "/_/backend"
    }
  }
}
```

- **Frontend**: Available at `https://your-project.vercel.app/`
- **Backend**: Available at `https://your-project.vercel.app/_/backend/`

## Setup Steps

### 1. Connect Your Repository
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Select your GitHub/GitLab/Bitbucket repository
4. Click "Import"

### 2. Configure Environment Variables
In the Vercel dashboard, add environment variables:

```
OPENROUTER_API_KEY=sk-or-v1-xxxxx...
OPENROUTER_CHAT_MODEL=openai/gpt-4o-mini
OPENROUTER_EMBEDDING_MODEL=openai/text-embedding-3-small
API_HOST=0.0.0.0
API_PORT=3000
```

### 3. Configure Root Directory (if needed)
- Leave as default `./` unless your monorepo structure is different

### 4. Deploy
- Click "Deploy"
- Vercel will automatically build both services
- Backend will be available at: `https://your-project.vercel.app/_/backend/*`
- Frontend will be available at: `https://your-project.vercel.app`

## Environment Variables for Frontend

The frontend automatically detects the environment:
- **Local Development**: Uses `http://localhost:8000` (from `VITE_API_BASE_URL` env var)
- **Vercel Production**: Uses `/_/backend` route prefix

No additional configuration needed in the frontend!

## Requirements for Backend

Ensure `backend/requirements.txt` exists with all dependencies:

```
fastapi
uvicorn
openai
python-dotenv
langchain
langchain-text-splitters
langchain-community
chromadb
crewai
pydantic
python-multipart
httpx
```

And a top-level `requirements.txt` for Vercel:

```
fastapi
uvicorn
openai
python-dotenv
langchain
langchain-text-splitters
langchain-community
chromadb
crewai
pydantic
python-multipart
httpx
```

## Troubleshooting

### 404 Errors on Backend API
- Check that API routes are called with `/_/backend` prefix
- Verify `vercel.json` `experimentalServices` is correctly configured
- Ensure backend `.env` file exists with `OPENROUTER_API_KEY`

### Build Failures
- Check Vercel deployment logs
- Ensure `requirements.txt` has all Python dependencies
- Verify `backend/requirements.txt` exists
- Check `package.json` in frontend is valid

### CORS Issues
- The backend CORS middleware already allows localhost and production domains
- Ensure API calls are made to `/_/backend/` endpoints on Vercel

### Frontend Not Connecting to Backend
- Check browser DevTools Network tab
- Verify API_BASE_URL is correctly set (should be `/_/backend` on Vercel)
- Check backend logs in Vercel dashboard

## Local Testing Before Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Test locally with experimentalServices
vercel dev

# Deploy to production
vercel --prod
```

## API Endpoints

All backend endpoints are prefixed with `/_/backend/` on Vercel:

- `POST /_/backend/analyze-career` - Analyze career profile
- `POST /_/backend/analyze-startup` - Analyze startup idea
- `POST /_/backend/chat` - Chat endpoint
- `GET /_/backend/health` - Health check
- `GET /_/backend/session` - Get session data
- `POST /_/backend/download` - Download documents

## Additional Resources
- [Vercel experimentalServices](https://vercel.com/docs/concepts/monorepos/experimental-services)
- [Vercel Python Support](https://vercel.com/docs/concepts/functions/serverless-functions/supported-languages#python)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
