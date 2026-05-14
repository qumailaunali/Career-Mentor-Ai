# 🚀 CareerAI - Quick Start Guide

## Welcome! Let's Get You Running

This is the fastest way to test CareerAI locally on Windows.

---

## Prerequisites
- **Python 3.9+** installed (check: `python --version`)
- **Node.js & npm** installed (check: `node --version` and `npm --version`)
- **Git** (optional, for version control)

---

## 3-Step Startup (Choose One Method)

### Method 1: Quick Start Scripts (Easiest) ⭐

#### Step 1: Get Your Gemini API Key
1. Go to https://ai.google.dev
2. Click **"Get API Key"** 
3. Create new API key for "CareerAI"
4. Copy the key

#### Step 2: Configure Backend
1. Open `backend/.env`
2. Replace `your_gemini_api_key_here` with your actual key
3. Save the file

#### Step 3: Run Both Servers

**Option A: Run in Separate Windows**

Terminal 1 (Backend):
```bash
# Double-click START_BACKEND.bat
# OR manually:
cd "c:\Users\Qumail AunAli\Desktop\CareerMentor Ai"
START_BACKEND.bat
```

Wait for: `INFO: Application startup complete`

Terminal 2 (Frontend):
```bash
# Open new terminal/command prompt
cd "c:\Users\Qumail AunAli\Desktop\CareerMentor Ai"
START_FRONTEND.bat
```

Wait for: `➜ Local: http://localhost:5173/`

---

### Method 2: Manual Commands

**Terminal 1 - Backend:**
```bash
cd "c:\Users\Qumail AunAli\Desktop\CareerMentor Ai"
cd backend
pip install -r requirements.txt
uvicorn api:app --reload --host 127.0.0.1 --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd "c:\Users\Qumail AunAli\Desktop\CareerMentor Ai"
cd frontend
npm install
npm run dev
```

---

## ✅ Verification Checklist

After both servers start:

- [ ] Backend running: Open http://localhost:8000/health
  - Should show: `{"success": true, "data": {"status": "CareerAI API is running"}}`

- [ ] Frontend running: Open http://localhost:5173
  - Should show: CareerAI landing page with "Start Career Analysis" button

- [ ] API Docs: Open http://localhost:8000/docs
  - Should show: Interactive Swagger UI with all endpoints

---

## 🧪 Test the App (2-Minute Demo)

### Quick Test 1: Career Analysis
1. Go to **http://localhost:5173**
2. Click **"Start Career Analysis"**
3. Fill form:
   - Name: `Ahmed Hassan`
   - Skills: `Python, SQL, React`
   - Experience: `mid`
   - Education: `BS Computer Science`
   - Location: `Karachi, Pakistan`
   - Target Role: `Senior Full Stack Developer`
4. Click **Analyze**
5. Watch progress bar → Results appear in 45-60 seconds
6. Scroll through CV, Interview Q&A, Roadmap, etc.

### Quick Test 2: Chat with Mentor
1. Scroll to bottom of results
2. See chat sidebar on the left
3. Ask: "What's the biggest gap in my skills?"
4. Get personalized response in 3-4 seconds

### Quick Test 3: Demo Story
1. Go back to landing page (click logo)
2. Click **"📺 Watch 3-min Demo"**
3. Auto-plays Ahmed's story (7 stages)
4. See smooth animations and transitions

---

## 📊 What You'll See

### Backend Terminal Output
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

### Frontend Console (F12 → Console tab)
```
[CareerAI] 🚀 Initializing app...
[CareerAI] 📤 Sending request to /analyze-career
[CareerAI] ⏱️ Request took 3450ms
[CareerAI] ✅ Analysis complete
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **"GEMINI_API_KEY not found"** | Add your key to `backend/.env` |
| **"Address already in use"** | Kill old process: `netstat -ano \| findstr :8000` |
| **"Cannot find module"** | Run `npm install` in frontend folder |
| **"No such file: requirements.txt"** | Make sure you're in the project root |
| **CORS error in console** | Backend must be running on port 8000 |
| **Chat not responding** | Check backend is still running, check API key |

---

## 📁 Important Files

```
CareerMentor Ai/
├── backend/
│   ├── .env                    ← Add your GEMINI_API_KEY here!
│   ├── api.py                  ← Main API server
│   ├── memory_system.py        ← Session management
│   ├── rag_system.py           ← Knowledge retrieval
│   ├── agents/                 ← 10 AI agents
│   ├── chroma_db/              ← Vector store (auto-created)
│   ├── knowledge_base/         ← RAG documents
│   └── requirements.txt        ← Python dependencies
├── frontend/
│   ├── src/App.jsx             ← Main React component
│   ├── src/lib/api.js          ← API client
│   ├── src/lib/logger.js       ← Error handling & logging
│   ├── package.json            ← npm dependencies
│   └── vite.config.js          ← Build config
├── START_BACKEND.bat           ← Double-click to start backend ⭐
├── START_FRONTEND.bat          ← Double-click to start frontend ⭐
└── TESTING_GUIDE.md            ← Detailed testing guide
```

---

## 🎯 Next Steps

After confirming everything works:

1. **Explore Features:**
   - Try Startup track
   - Ask different questions
   - Check error handling (try blank form)

2. **Review Logs:**
   - Backend logs: See agent execution details
   - Frontend console (F12): See API calls and timing

3. **Monitor Performance:**
   - Track how long each step takes
   - Check memory usage
   - Verify no errors in logs

4. **Deploy (Later):**
   - Backend: Render.com / Railway.app / Heroku
   - Frontend: Vercel / Netlify
   - Keep this setup for local development

---

## 📞 Support

- **Backend issues?** Check `backend.log` file
- **Frontend issues?** Open DevTools: F12 → Console
- **API issues?** Check http://localhost:8000/docs (Swagger)

---

## 🎉 You're Ready!

Double-click `START_BACKEND.bat` and `START_FRONTEND.bat`, then open:
- **Frontend:** http://localhost:5173
- **API Docs:** http://localhost:8000/docs

**Happy Testing!** 🚀
