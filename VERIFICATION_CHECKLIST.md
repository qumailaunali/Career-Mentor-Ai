# ✅ CareerAI Verification Checklist

Complete this after your servers are running to ensure everything works correctly.

---

## 🔧 Environment Verification

- [ ] Python 3.9+ installed
  ```bash
  python --version  # Should show 3.9 or higher
  ```

- [ ] Node.js & npm installed
  ```bash
  node --version  # Should show v16+
  npm --version   # Should show 8+
  ```

- [ ] GEMINI_API_KEY in backend/.env
  ```bash
  cat backend/.env  # Should show your API key
  ```

---

## 🚀 Server Startup Verification

### Backend Health Check
```bash
# Test 1: Check if running
curl http://localhost:8000/health

# Expected response:
# {"success": true, "data": {"status": "CareerAI API is running"}, ...}
```

- [ ] Backend responds to /health endpoint
- [ ] No error in response
- [ ] HTTP status is 200

### Frontend Loading
```bash
# Test 2: Open in browser
http://localhost:5173

# Should show:
# - CareerAI hero landing page
# - "Start Career Analysis" button
# - "Start Startup Analysis" button
# - "Watch 3-min Demo" button
```

- [ ] Frontend loads without errors
- [ ] Page title shows "CareerAI"
- [ ] All buttons are visible and clickable

### API Documentation
```bash
# Test 3: Open API docs
http://localhost:8000/docs

# Should show:
# - Interactive Swagger UI
# - All endpoints listed: /analyze-career, /analyze-startup, /chat, /session, /download/{document_type}, /health
```

- [ ] Swagger UI loads
- [ ] Can see all endpoints
- [ ] Documentation is readable

---

## 🧪 Functional Testing

### Test 1: Career Analysis Pipeline
```
Steps:
1. Go to http://localhost:5173
2. Click "Start Career Analysis"
3. Fill form:
   - Name: Test User
   - Skills: Python, JavaScript, React
   - Experience: mid
   - Education: Bachelor's
   - Location: Karachi
   - Target: Full Stack Developer
4. Click "Analyze"
5. Wait for completion
```

- [ ] Form validation works
- [ ] Progress bar appears
- [ ] All 5 agents execute (CV, Interview, Skills, Roadmap, LinkedIn)
- [ ] Results load in order
- [ ] No console errors (F12 to check)
- [ ] Total time: 30-60 seconds

**Expected Results Sections:**
- [ ] CV Builder: ATS score, resume text
- [ ] Mock Interviewer: Questions list
- [ ] Skill Gap Analysis: Gaps, timeline, resources
- [ ] Career Roadmap: 30/60/90 day phases
- [ ] LinkedIn Optimizer: Headline, bio

### Test 2: Startup Analysis Pipeline
```
Steps:
1. Go back to landing page
2. Click "Start Startup Analysis"
3. Fill form:
   - Name: Test Founder
   - Idea: AI-powered platform for XYZ
   - Target Users: Pakistani SMEs
   - Budget: medium
   - Location: Lahore
   - Experience: senior
4. Click "Analyze"
5. Wait for completion
```

- [ ] Form accepts startup data
- [ ] Progress bar shows all 5 agents
- [ ] Results load successfully
- [ ] Total time: 45-60 seconds

**Expected Results Sections:**
- [ ] Idea Validation: Market potential score (0-100)
- [ ] Market Research: TAM, competitors, growth rate
- [ ] Financial Model: Costs, burn rate, break-even month
- [ ] Investor Pitch: Tagline, problem, ask
- [ ] Startup Roadmap: 12-week execution plan

### Test 3: Chat Mentor
```
Steps:
1. After analysis, scroll to chat sidebar
2. Type: "What should I do first?"
3. Wait for response
4. Type: "How long will it take?"
5. Wait for response
```

- [ ] Chat sidebar visible after analysis
- [ ] Can type messages
- [ ] Submit button works
- [ ] Typing indicator appears
- [ ] Response appears in 3-5 seconds
- [ ] Responses are context-aware (mentions role, track, etc.)
- [ ] No errors in response

### Test 4: Demo Story
```
Steps:
1. Go to landing page
2. Click "📺 Watch 3-min Demo"
3. Watch all 7 stages auto-play
```

- [ ] Demo loads without errors
- [ ] Ahmed's profile appears (stage 1)
- [ ] Career analysis auto-progresses (stage 2)
- [ ] Career results show (stage 3)
- [ ] Dashboard view appears (stage 4)
- [ ] Startup intro appears (stage 5)
- [ ] Startup analysis auto-progresses (stage 6)
- [ ] Final verdict shows (stage 7)
- [ ] Animations are smooth
- [ ] No console errors

### Test 5: Session Persistence
```
Steps:
1. Complete a career analysis
2. Go to browser DevTools (F12)
3. Run in console:
   fetch('http://localhost:8000/session')
     .then(r => r.json())
     .then(d => console.log(d))
4. Should see stored data
```

- [ ] Session endpoint returns data
- [ ] user_profile is populated
- [ ] career_outputs contains all agent results
- [ ] timestamp is current

---

## 🔐 Error Handling Verification

### Test 1: Validation Errors
```
Steps:
1. Click "Start Career Analysis"
2. Leave "Experience Level" blank
3. Try to analyze
```

- [ ] Error message appears
- [ ] Toast notification shows (should be red)
- [ ] User stays on form page
- [ ] Can retry with correct data

### Test 2: Network Error
```
Steps:
1. Kill backend server (Ctrl+C)
2. Try to analyze in frontend
```

- [ ] Error toast appears
- [ ] Frontend doesn't crash
- [ ] Error message is clear
- [ ] "Try Again" option appears

### Test 3: Timeout Handling
```
Steps:
1. Check that timeout is set to 5 minutes max
2. Verify in frontend/src/lib/api.js:
   REQUEST_TIMEOUT = 5 * 60 * 1000
```

- [ ] Timeout is 5 minutes (300000ms)
- [ ] Error shown if request takes longer

### Test 4: Error Boundary
```
Steps:
1. Open browser console (F12)
2. Type: window.throw = () => { throw new Error("Test"); }; window.throw();
```

- [ ] Error boundary catches it (should see fallback UI)
- [ ] Page doesn't go blank
- [ ] "Try Again" button appears and works

---

## 📊 Logging Verification

### Backend Logs
```bash
# Check terminal running backend server
# Should see logs like:
📥 POST /analyze-career
🎯 Starting career pipeline...
📄 Running CV Builder agent
✅ Career pipeline completed successfully
📤 POST /analyze-career - 200 (3450ms)
```

- [ ] Logs appear for every request
- [ ] Processing time is shown in milliseconds
- [ ] No error messages (unless intentionally triggered)

### Frontend Logs
```bash
# Open browser console (F12) and look for:
[CareerAI] 🚀 Initializing app...
[CareerAI] 📤 Sending request to /analyze-career
[CareerAI] ⏱️ Request took 3450ms
[CareerAI] ✅ Analysis complete
```

- [ ] All logs have [CareerAI] prefix
- [ ] API requests are logged
- [ ] Response times are tracked
- [ ] Success/error states are logged

### Backend Log File
```bash
# Check backend.log file exists:
backend/backend.log

# Should contain timestamped entries like:
# 2026-05-14 10:30:45,123 - backend.api - INFO - ...
```

- [ ] backend.log file is created
- [ ] Contains timestamped entries
- [ ] Log level is appropriate (INFO, ERROR, WARNING)

---

## 📈 Performance Verification

### Response Times
- [ ] Career analysis: **30-60 seconds** (5 agents, each ~6-10s)
- [ ] Startup analysis: **45-60 seconds** (5 agents, each ~8-12s)
- [ ] Chat response: **2-5 seconds** (Gemini inference)
- [ ] /health endpoint: **< 100ms**
- [ ] /session endpoint: **< 200ms**

### Resource Usage
- [ ] Backend memory: Stable (< 500MB with loaded models)
- [ ] Frontend memory: Stable (< 150MB)
- [ ] No memory leaks after multiple analyses
- [ ] Network usage reasonable (RAG context: ~20-50KB)

---

## 🔗 API Endpoints Verification

Test each endpoint manually:

### GET /health
```bash
curl http://localhost:8000/health

# Expected: 200 OK with success: true
```
- [ ] Returns 200
- [ ] success: true

### POST /analyze-career
```bash
curl -X POST http://localhost:8000/analyze-career \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test", "skills": "Python", "experience_level": "mid",
    "education": "BS", "location": "Karachi", "target_role": "Developer"
  }'

# Expected: 200 OK with all results
```
- [ ] Returns 200
- [ ] Includes cv, interview_questions, skill_gaps, etc.
- [ ] processing_time_ms is shown

### POST /analyze-startup
```bash
curl -X POST http://localhost:8000/analyze-startup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test", "startup_idea": "AI platform", "target_users": "SMEs",
    "budget_level": "medium", "location": "Lahore", "experience_level": "senior"
  }'

# Expected: 200 OK with all results
```
- [ ] Returns 200
- [ ] Includes idea_validation, market_research, financial_model, etc.

### POST /chat
```bash
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What should I do next?"}'

# Expected: 200 OK with mentor response
```
- [ ] Returns 200
- [ ] response field contains text
- [ ] context includes user profile info

### GET /session
```bash
curl http://localhost:8000/session

# Expected: 200 OK with profile and outputs
```
- [ ] Returns 200
- [ ] user_profile populated
- [ ] career_outputs or startup_outputs present

### GET /download/{document_type}
```bash
curl http://localhost:8000/download/cv

# Expected: 200 OK with JSON data
```
- [ ] Returns 200 for cv, roadmap, financial_model, pitch
- [ ] Returns 400 for invalid document_type

---

## 🎯 Final Checklist

- [ ] All 5 career agents execute successfully
- [ ] All 5 startup agents execute successfully
- [ ] Chat mentor provides context-aware responses
- [ ] Error handling shows user-friendly messages
- [ ] Logging captures all important events
- [ ] Performance is acceptable (< 60s for analysis)
- [ ] No console errors or warnings
- [ ] Demo story plays smoothly
- [ ] Session data persists correctly
- [ ] CORS allows requests from frontend

---

## 📝 Sign-Off

If all checks pass:

**Date:** ________________  
**Tester:** ________________  
**Environment:** Local / Production / Other  
**Notes:** ________________________________________________________________  

---

## 🚀 Ready for Deployment?

If all checks pass, your CareerAI is ready for:
- [ ] Production deployment
- [ ] User testing
- [ ] Scaling to multiple users
- [ ] Adding more features

**Next:** See TESTING_GUIDE.md for detailed deployment steps.
