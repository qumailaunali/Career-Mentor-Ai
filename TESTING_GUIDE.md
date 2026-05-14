# CareerAI - Live Testing Setup Guide

## Overview
This guide walks you through getting CareerAI running for local development and testing.

---

## STEP 1: Environment Setup

### 1.1 Backend Environment (.env file)
Create `backend/.env` with:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

**How to get GEMINI_API_KEY:**
1. Go to https://ai.google.dev
2. Click "Get API Key"
3. Create a new API key
4. Copy it to `.env` file

### 1.2 Verify Project Structure
```
CareerMentor Ai/
├── backend/
│   ├── .env                    (CREATE THIS)
│   ├── api.py                  (production-ready)
│   ├── memory_system.py
│   ├── rag_system.py
│   ├── agents/                 (10 agent modules)
│   ├── chroma_db/              (will auto-create)
│   ├── knowledge_base/         (must exist with .txt/.md files)
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── pages/
│   │   ├── components/
│   │   ├── lib/
│   │   │   ├── api.js          (already configured)
│   │   │   ├── logger.js       (error handling & logging)
│   │   │   └── demoData.js
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── TESTING_GUIDE.md            (this file)
```

---

## STEP 2: Backend Startup

### 2.1 Open Terminal 1 (Backend)
```bash
cd "c:/Users/Qumail AunAli/Desktop/CareerMentor Ai"
```

### 2.2 Install Dependencies
```bash
pip install -r backend/requirements.txt
```

**Expected output:**
```
Successfully installed fastapi uvicorn google-generativeai python-dotenv langchain langchain-google-genai langchain-community chromadb pydantic
```

### 2.3 Start Backend Server
```bash
uvicorn backend.api:app --reload --host 127.0.0.1 --port 8000
```

**Expected output:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
🎉 CareerAI API Ready!
📊 Endpoints available: /analyze-career, /analyze-startup, /chat, /session, /health
```

### 2.4 Verify Backend Health
Open browser: **http://localhost:8000/health**

**Expected response:**
```json
{
  "success": true,
  "track": null,
  "data": {
    "status": "CareerAI API is running"
  },
  "timestamp": "2026-05-14T10:30:45.123456Z",
  "processing_time_ms": 5
}
```

### 2.5 Explore API Documentation
Open browser: **http://localhost:8000/docs**

You'll see interactive Swagger UI with all endpoints.

---

## STEP 3: Frontend Startup

### 3.1 Open Terminal 2 (Frontend)
```bash
cd "c:/Users/Qumail AunAli/Desktop/CareerMentor Ai/frontend"
```

### 3.2 Install Dependencies
```bash
npm install
```

**Expected output:**
```
added 120 packages
```

### 3.3 Start Frontend Server
```bash
npm run dev
```

**Expected output:**
```
  VITE v5.4.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### 3.4 Open Frontend in Browser
Go to: **http://localhost:5173**

---

## STEP 4: Live Testing Scenarios

### Scenario 1: Career Track Flow
1. Click **"Start Career Analysis"** button
2. Fill in:
   - Name: `Ahmed Hassan`
   - Skills: `Python, SQL, React`
   - Experience: `mid`
   - Education: `Bachelor's in CS`
   - Location: `Karachi, Pakistan`
   - Target Role: `Senior Full Stack Developer`
3. Click **Analyze**
4. Watch progress indicators for 5 agents
5. Review results on Dashboard
6. Ask mentor questions in chat

**Expected behavior:**
- ✅ Progress bar animates as agents run
- ✅ Results appear progressively
- ✅ Chat sidebar responds to messages
- ✅ No errors in browser console

### Scenario 2: Startup Track Flow
1. Click **"Start Startup Analysis"** button
2. Fill in:
   - Name: `Fatima Khan`
   - Startup Idea: `AI-powered resume screening platform`
   - Target Users: `Pakistani HR departments`
   - Budget: `medium`
   - Location: `Lahore, Pakistan`
   - Experience: `senior`
3. Click **Analyze**
4. Wait for 5 agents to process
5. Review startup results

**Expected behavior:**
- ✅ Idea validation with market potential score
- ✅ Financial model with break-even month
- ✅ Investor pitch template
- ✅ 12-week execution roadmap

### Scenario 3: Demo Story
1. Click **"📺 Watch 3-min Demo"** button
2. Watch Ahmed's complete career journey
3. Watch Ahmed's startup idea analysis
4. See final verdict with opportunities and risks

**Expected behavior:**
- ✅ Auto-progresses through 7 stages
- ✅ Smooth animations and transitions
- ✅ All mock data loads without errors

### Scenario 4: Chat Mentor
1. After analysis, ask questions like:
   - "How do I improve my CV?"
   - "What's the biggest risk for this startup?"
   - "Should I learn Docker?"
2. Get context-aware responses

**Expected behavior:**
- ✅ Mentor understands user's profile and track
- ✅ Responses are personalized and actionable
- ✅ Typing indicator shows while generating

### Scenario 5: Error Handling
1. **Try with blank fields** → See validation error toast
2. **Disconnect network** → See timeout error (5 min max)
3. **Kill backend** → See connection error
4. **Ask chat without profile** → See graceful fallback

**Expected behavior:**
- ✅ Toast notifications appear (error in red)
- ✅ User stays on page, not crashed
- ✅ Errors logged to console with [CareerAI] prefix
- ✅ Can retry after fixing issue

---

## STEP 5: Monitoring & Debugging

### 5.1 Backend Logs
**Terminal 1 (Backend):**
```
📥 POST /analyze-career
🎯 Starting career pipeline for Ahmed Hassan
📄 Running CV Builder agent
💼 Running Mock Interviewer agent
📊 Running Skill Gap Analyzer agent
🗺️ Running Career Roadmap agent
🔗 Running LinkedIn Optimizer agent
✅ Career pipeline completed successfully
📤 POST /analyze-career - 200 (3450ms)
```

### 5.2 Frontend Console
**Browser DevTools (F12) → Console:**
```
[CareerAI] 🚀 Initializing app...
[CareerAI] 📊 API Base URL: http://localhost:8000
[CareerAI] 📤 Sending request to /analyze-career (Ahmed Hassan)
[CareerAI] ⏱️ Request took 3450ms
[CareerAI] ✅ Analysis complete
[CareerAI] 💬 Chat message sent: "How do I improve my CV?"
[CareerAI] ✅ Chat response received: "Great question! Here are 5 ways..."
```

### 5.3 Backend Log File
**backend/backend.log:**
```
2026-05-14 10:30:45,123 - backend.api - INFO - 📥 POST /analyze-career
2026-05-14 10:30:45,456 - backend.api - INFO - 🎯 Starting career pipeline for Ahmed Hassan
2026-05-14 10:33:56,789 - backend.api - INFO - ✅ Career pipeline completed successfully
2026-05-14 10:33:56,901 - backend.api - INFO - 📤 POST /analyze-career - 200 (3450ms)
```

### 5.4 Check Error Boundary
1. In browser DevTools, trigger an error: `window.throw("test")`
2. See ErrorBoundary component render fallback UI
3. Click "Try Again" to recover

---

## STEP 6: Performance Testing

### Test 1: Load Time
**Career analysis should complete in 30-60 seconds:**
- CV Builder: ~5-8s
- Mock Interview: ~6-10s
- Skill Gap Analysis: ~5-8s
- Career Roadmap: ~5-8s
- LinkedIn Optimizer: ~5-8s
- **Total: ~30-45s**

### Test 2: Chat Response Time
**Should respond in 2-5 seconds:**
- Message sent
- Gemini processes
- Response displayed
- ~3-4s typical

### Test 3: Session Persistence
1. Complete career analysis
2. Refresh page
3. Go to `/session` endpoint
4. Should see all stored outputs

---

## STEP 7: Troubleshooting

### Backend Won't Start
```bash
# Error: "GEMINI_API_KEY not found"
# Solution: Make sure backend/.env has your API key

# Error: "Address already in use"
# Solution: Change port:
uvicorn backend.api:app --reload --port 8001
```

### Frontend Can't Connect to Backend
```bash
# Error: "Failed to fetch" or CORS error
# Solution: Make sure backend is running on port 8000

# Check frontend/src/lib/api.js:
const API_BASE_URL = 'http://localhost:8000';  # Should point to running backend
```

### RAG System (Knowledge Base) Issues
```bash
# Error: "Knowledge base empty"
# Solution: Create backend/knowledge_base/ directory with .txt or .md files:

backend/knowledge_base/
├── startup_guides.txt
├── job_market_pakistan.txt
├── business_frameworks.txt
└── interview_tips.md
```

### Gemini API Errors
```bash
# Error: "Invalid API key"
# Solution: Verify key at https://ai.google.dev and update .env

# Error: "Rate limited"
# Solution: Wait a few minutes or get a different API key
```

---

## STEP 8: Testing Checklist

- [ ] Backend starts and shows "CareerAI API Ready!"
- [ ] Frontend loads at http://localhost:5173
- [ ] Can view API docs at http://localhost:8000/docs
- [ ] Career track analysis completes successfully
- [ ] Startup track analysis completes successfully
- [ ] Demo story plays smoothly
- [ ] Chat mentor responds with context-aware answers
- [ ] Toast notifications show for errors
- [ ] Console logs have [CareerAI] prefix
- [ ] Backend logs show all agent execution
- [ ] Session endpoint returns profile and outputs
- [ ] Error boundary catches crashes gracefully
- [ ] Loading times are reasonable (< 60 seconds)
- [ ] Can refresh and session persists

---

## STEP 9: Next Steps (After Testing)

### Local Validation ✅
- [ ] Test all features locally
- [ ] Verify error handling works
- [ ] Check logging output

### Production Deployment 🚀
1. **Backend:** Deploy to hosting (Render, Railway, Heroku)
   ```bash
   # Set GEMINI_API_KEY in production environment variables
   ```

2. **Frontend:** Deploy to Vercel
   ```bash
   # Set VITE_API_BASE_URL=https://careerai-backend.com
   ```

3. **Database:** Keep session in-memory for MVP
   - Future: Add MongoDB/PostgreSQL for persistence

---

## Support Commands

```bash
# Kill all processes
Ctrl+C  (in terminal)

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Python cache
find . -type d -name __pycache__ -exec rm -r {} +

# Check if ports are in use
# Windows:
netstat -ano | findstr :8000  (backend)
netstat -ano | findstr :5173  (frontend)

# View API response
curl http://localhost:8000/health
```

---

## You're All Set! 🎉

Your CareerAI project is ready for live testing. Follow the steps above and enjoy the journey!

**Questions?** Check browser console logs (F12) and backend terminal output.
