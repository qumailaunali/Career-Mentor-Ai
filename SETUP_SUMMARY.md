# 🎯 CareerAI Project - Complete Setup Guide

## Your Next Steps to Go Live & Test

### 📋 Files You've Been Given

| File | Purpose |
|------|---------|
| **QUICK_START.md** | Start here! 3-step process to get running |
| **TESTING_GUIDE.md** | Detailed testing procedures & scenarios |
| **VERIFICATION_CHECKLIST.md** | 50+ verification points to validate everything |
| **START_BACKEND.bat** | Double-click to start backend server |
| **START_FRONTEND.bat** | Double-click to start frontend server |
| **backend/.env** | Your API key goes here |
| **backend/.env.example** | Template showing what to configure |

---

## 🚀 Quick Start (3 Steps)

### Step 1: Get API Key (2 minutes)
1. Go to https://ai.google.dev
2. Click "Get API Key"
3. Copy your key
4. Paste into `backend/.env`

### Step 2: Start Backend (1 minute)
```bash
# Double-click: START_BACKEND.bat
# OR run manually:
cd "c:\Users\Qumail AunAli\Desktop\CareerMentor Ai"
cd backend
pip install -r requirements.txt
uvicorn api:app --reload
```

Wait for: `🎉 CareerAI API Ready!`

### Step 3: Start Frontend (1 minute)
```bash
# Open new terminal, run:
cd "c:\Users\Qumail AunAli\Desktop\CareerMentor Ai"
cd frontend
npm install
npm run dev
```

Wait for: `Local: http://localhost:5173/`

---

## ✅ Verification (30 seconds)

Open these in your browser:
- http://localhost:8000/health → Should show `{"success": true, ...}`
- http://localhost:5173 → Should show landing page
- http://localhost:8000/docs → Should show API docs

---

## 🧪 Test Scenarios (5-10 minutes)

### Scenario 1: Career Analysis (2 min)
1. Click "Start Career Analysis"
2. Fill in example data
3. Click Analyze
4. Wait 45-60 seconds for results
5. Review CV, Interview Prep, Skills, Roadmap

### Scenario 2: Chat with Mentor (1 min)
1. After analysis, scroll to chat sidebar
2. Ask: "What's the biggest gap in my skills?"
3. Get personalized response

### Scenario 3: Demo Story (3 min)
1. Go back to landing page
2. Click "📺 Watch 3-min Demo"
3. Watch Ahmed's full journey (auto-plays)

### Scenario 4: Error Handling (1 min)
1. Try analyzing with blank fields
2. See error toast notification
3. Verify you can retry

---

## 📊 What You're Testing

```
┌─────────────────────────────────────────────────────────────┐
│                     CareerAI Full Stack                      │
├──────────────────┬──────────────────┬──────────────────────┤
│  FRONTEND        │   BACKEND        │   AI SERVICES        │
│  (React)         │   (FastAPI)      │   (Gemini)           │
├──────────────────┼──────────────────┼──────────────────────┤
│ Landing Page     │ API Endpoints    │ 10 AI Agents:        │
│ Profile Form     │ Error Handling   │ - CV Builder         │
│ Dashboard        │ Logging          │ - Mock Interviewer   │
│ Chat Sidebar     │ CORS Middleware  │ - Skill Gap Analysis │
│ Result Cards     │ Session Memory   │ - Career Roadmap     │
│ Error Boundary   │ Response Format  │ - LinkedIn Optimizer │
│ Toast Notifs     │ Health Check     │ - Idea Validator     │
│ Demo Story       │ Download API     │ - Market Research    │
│                  │                  │ - Financial Modeler  │
│                  │                  │ - Pitch Writer       │
│                  │                  │ - Startup Roadmap    │
│                  │                  │                      │
│                  │ RAG System:      │ Vector Store:        │
│                  │ - Knowledge Base │ - Chroma             │
│                  │ - Context Inject │ - Embeddings         │
│                  │ - Caching        │ - Similarity Search  │
└──────────────────┴──────────────────┴──────────────────────┘
```

---

## 📈 Expected Performance

| Operation | Time | Notes |
|-----------|------|-------|
| Career Analysis | 45-60s | 5 agents × 8-12s each |
| Startup Analysis | 45-60s | 5 agents × 8-12s each |
| Chat Response | 2-5s | Gemini inference |
| Frontend Load | <2s | React + Vite |
| API Health Check | <100ms | Immediate response |
| Session Retrieval | <200ms | In-memory data |

---

## 🔍 Troubleshooting Quick Reference

| Problem | Solution |
|---------|----------|
| **Backend won't start** | Check GEMINI_API_KEY in .env |
| **CORS error** | Ensure backend on :8000, frontend on :5173 |
| **"Cannot find module"** | Run `npm install` in frontend folder |
| **API times out** | Backend might be overloaded, check logs |
| **Chat not responding** | Verify GEMINI_API_KEY is valid |
| **Demo story broken** | Clear browser cache (Ctrl+Shift+Delete) |

---

## 📱 Testing on Different Devices

### Local Network Testing
```bash
# Find your machine's IP:
# Windows: ipconfig | findstr "IPv4"
# Share link: http://YOUR_IP:5173
```

### Mobile Testing
- Use ngrok for tunneling: `ngrok http 5173`
- Share ngrok URL with team

---

## 🎯 Success Criteria

You're successful when:

✅ Both servers start without errors  
✅ Frontend loads at http://localhost:5173  
✅ Can complete career analysis (45-60 seconds)  
✅ Can complete startup analysis (45-60 seconds)  
✅ Chat mentor responds with context-aware answers  
✅ Error messages display user-friendly notifications  
✅ Console shows [CareerAI] prefixed logs  
✅ Backend logs show agent execution  
✅ Demo story plays smoothly  
✅ No unhandled errors in console (F12)  

---

## 📊 Project Statistics

| Category | Count | Status |
|----------|-------|--------|
| **Frontend Components** | 8+ | ✅ Complete |
| **Backend Endpoints** | 8 | ✅ Complete |
| **AI Agents** | 10 | ✅ Complete |
| **Error Handlers** | 3 | ✅ Complete |
| **Logging Points** | 20+ | ✅ Complete |
| **Test Scenarios** | 5 | ✅ Ready |
| **Documentation Pages** | 4 | ✅ Complete |

---

## 🔐 Security Notes

- **API Key:** Stored in .env, never exposed to frontend
- **CORS:** Configured for localhost + production domain
- **Rate Limiting:** Not implemented (add later if needed)
- **Authentication:** Session-based (upgrade later if needed)
- **Logging:** Contains user data (handle appropriately)

---

## 🚀 Next Phase (After Testing)

### Immediate (This Week)
- [ ] Verify all functionality works locally
- [ ] Test error scenarios
- [ ] Review logs and performance
- [ ] Get team feedback

### Short-term (Next 2 Weeks)
- [ ] Deploy backend to production
- [ ] Deploy frontend to Vercel
- [ ] Configure production API key
- [ ] Set up database (MongoDB/PostgreSQL)

### Medium-term (Next Month)
- [ ] Add user authentication
- [ ] Add payment processing (if needed)
- [ ] Scale RAG knowledge base
- [ ] Implement analytics

---

## 📞 Getting Help

1. **Check Logs First:**
   - Backend terminal for server errors
   - Browser console (F12) for frontend errors
   - backend.log file for detailed traces

2. **Read Documentation:**
   - QUICK_START.md (overview)
   - TESTING_GUIDE.md (procedures)
   - VERIFICATION_CHECKLIST.md (validation)

3. **Common Issues:**
   - See TESTING_GUIDE.md "Troubleshooting" section

---

## 🎉 You're All Set!

Your CareerAI is ready for live testing. 

**Next action:** Open terminal and run:
```bash
START_BACKEND.bat    # Terminal 1
START_FRONTEND.bat   # Terminal 2
```

Then visit: http://localhost:5173

**Happy testing!** 🚀
