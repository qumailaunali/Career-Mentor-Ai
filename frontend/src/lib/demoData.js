// Mock data for the Ahmed demo story
export const AHMED_CAREER_PROFILE = {
  name: 'Ahmed Hassan',
  skills: 'Python, React, Data Analysis, SQL basics, Machine Learning fundamentals',
  experience_level: 'junior',
  education: 'BS Computer Science, FAST-NUCES Karachi',
  location: 'Karachi',
  target_role: 'Data Scientist',
};

export const AHMED_CAREER_RESULTS = {
  track: 'career',
  user_profile: AHMED_CAREER_PROFILE,
  cv: {
    cv_text: `# Ahmed Hassan
## Data Scientist | Python • React • Data Analysis

**CONTACT**
📧 ahmed@email.com | 📱 +92-300-1234567 | 🔗 linkedin.com/in/ahmed-hassan

**PROFESSIONAL SUMMARY**
Junior Data Scientist with strong analytical mindset and hands-on experience in Python and machine learning. Seeking to leverage technical skills and problem-solving abilities to drive data-driven insights at a leading Pakistani tech company.

**EXPERIENCE**
**Data Analytics Intern** | TechCorp Pakistan (Jun 2024 - Aug 2024)
- Analyzed 100K+ user records using Python (Pandas, NumPy)
- Built dashboards reducing reporting time by 40%
- Presented insights to C-level executives

**Software Development Intern** | StartupXYZ (Jan 2024 - Apr 2024)
- Developed React components used by 500+ users
- Collaborated with 5-person cross-functional team
- Improved app performance by 25%

**SKILLS**
- **Languages:** Python, JavaScript, SQL (basics)
- **Data:** Pandas, NumPy, Matplotlib, Scikit-learn
- **Frontend:** React, Tailwind CSS
- **Tools:** Git, Jupyter, VS Code, Figma

**EDUCATION**
**BS Computer Science** | FAST-NUCES Karachi (2022 - 2026)
GPA: 3.7/4.0 | Relevant Coursework: Data Structures, Algorithms, Statistics, Database Design

**PROJECTS**
- **Student Performance Predictor** | Python ML Project | Achieved 87% accuracy using Random Forest
- **E-commerce Dashboard** | React + API | Real-time sales analytics for 10 vendors`,
    ats_score: 92,
    sections: ['Summary', 'Experience', 'Skills', 'Education', 'Projects'],
    key_strengths: ['Strong technical foundation', 'Proven internship experience', 'Pakistani education background', 'Relevant project portfolio'],
  },
  interview_questions: {
    questions: [
      'Tell me about a time you analyzed a dataset and discovered an insight that led to action. What was the challenge, what did you do, and what was the result?',
      'Walk me through how you would approach building a predictive model for customer churn. What steps would you take from data exploration to deployment?',
      'Describe your experience with SQL. How would you optimize a slow query that joins three large tables with millions of records?',
    ],
    difficulty_level: 'medium',
    evaluation_criteria: 'Focus on structured problem-solving, specific examples with metrics, and ability to explain technical concepts clearly',
    key_skills_tested: ['Technical depth', 'Problem-solving', 'Communication', 'Data mindset', 'Hands-on experience'],
  },
  skill_gaps: {
    skill_gaps: [
      'Advanced SQL (window functions, CTEs, query optimization)',
      'Statistical inference and hypothesis testing',
      'Time series analysis and forecasting',
      'Deep learning frameworks (TensorFlow, PyTorch)',
      'Production ML (MLOps, model deployment)',
    ],
    proficiency_analysis: 'You have a solid foundation but need 2-3 weeks of focused learning to be interview-ready. SQL and Statistics are your highest priorities.',
    recommended_resources: {
      'SQL Mastery': 'Mode Analytics SQL Tutorial + LeetCode Database Problems',
      'Statistics': 'Khan Academy Statistics or StatQuest YouTube',
      'Time Series': 'Fast.ai Time Series or Kaggle competitions',
      'Deep Learning': 'Fast.ai Part 1 or Coursera Deep Learning Specialization',
    },
    learning_timeline: 21,
    practice_projects: [
      'SQL: Build 5 complex queries from a real dataset',
      'Stats: Conduct A/B testing analysis with real data',
      'ML: Train 3 predictive models on Kaggle datasets',
    ],
    priority_order: ['SQL', 'Statistics', 'Time Series'],
  },
  career_roadmap: {
    total_days: 90,
    phase_1_30_days: {
      focus: 'Master SQL and interview fundamentals',
      goals: ['Learn window functions and CTEs', 'Practice 10 medium LeetCode SQL problems', 'Review Statistics basics'],
      tasks: [
        'Day 1-5: Mode Analytics SQL Tutorial',
        'Day 6-15: LeetCode SQL problems (15 mins/day)',
        'Day 16-20: Khan Academy Statistics',
        'Day 21-30: Mock interviews (2x/week)',
      ],
    },
    phase_2_60_days: {
      focus: 'Build project portfolio and expand technical skills',
      goals: ['Complete 2 data science projects', 'Learn time series basics', 'Build professional network'],
      tasks: [
        'Day 31-45: Build customer churn prediction model',
        'Day 46-60: Build time series forecasting project',
        'Throughout: Weekly networking calls with 3 data scientists',
      ],
    },
    phase_3_90_days: {
      focus: 'Execute job search and convert opportunities',
      goals: ['Apply to 25+ companies', 'Get 5 interviews', 'Secure offer'],
      tasks: [
        'Week 1-2: Finalize CV, LinkedIn, portfolio',
        'Week 3-12: Apply to 2 companies/day',
        'Week 3+: Interview practice 3x/week',
      ],
    },
    weekly_focus: [
      'Week 1-2: SQL Intensive',
      'Week 3-4: Stats + Data Skills',
      'Week 5-8: Project Building',
      'Week 9-12: Networking + Applications',
      'Week 13+: Interview Prep + Applications',
    ],
    application_strategy: 'Start with 5 companies you actually want to work for, then expand. Focus on Pakistani tech companies first.',
    interview_prep_schedule: 'Mock interviews every 3 days starting Week 3. Record and review.',
    networking_tasks: ['Connect with 20 data scientists this week', 'Schedule 3 coffee chats', 'Join Pakistan AI community'],
    success_metrics: 'Ready for interviews by Day 60. Get offer by Day 90.',
    job_landing_probability: 78,
  },
  linkedin_optimization: {
    headline: 'Data Scientist | Python • ML • Analytics | FAST-NUCES',
    bio: `Junior Data Scientist building ML solutions for Pakistani businesses. Passionate about turning data into decisions. 

🎯 Expertise: Python, Data Analysis, SQL, Machine Learning
📊 Recent: Built predictive models @ TechCorp, React dashboard @ StartupXYZ  
🎓 Education: BS Computer Science, FAST-NUCES (3.7 GPA)

Open to opportunities in Karachi. Let's talk data! 💬`,
    keyword_optimization: [
      'Data Scientist',
      'Machine Learning',
      'Python',
      'Data Analysis',
      'SQL',
      'Predictive Analytics',
      'Business Intelligence',
      'Karachi',
      'Junior Data Scientist',
      'Tech Talent Pakistan',
    ],
    endorsement_targets: ['Python', 'Machine Learning', 'Data Analysis', 'SQL', 'React', 'Statistics'],
    content_strategy: 'Share 1 data insight weekly. Post about projects you build. Engage with Pakistani tech community.',
    engagement_tips: 'Comment on 5 posts/day from your network. Start conversations about data science challenges.',
    url_customization: 'linkedin.com/in/ahmed-hassan',
    recruiter_keywords: 'Data Scientist, Python, ML, Analytics, SQL, Karachi, Internship Experience',
  },
  next_steps: [
    'Master SQL window functions (priority)',
    'Practice 10 LeetCode SQL problems this week',
    'Schedule mock interview for next Tuesday',
  ],
};

export const AHMED_STARTUP_PROFILE = {
  name: 'Ahmed Hassan',
  startup_idea: 'AI-powered resume screening platform for Pakistani HR departments. Automates initial CV filtering saving 10+ hours per week for recruiters.',
  target_users: 'HR managers at tech companies, recruiting firms, and large enterprises in Pakistan',
  budget_level: 'low',
  location: 'Karachi',
  experience_level: 'junior',
};

export const AHMED_STARTUP_RESULTS = {
  track: 'startup',
  user_profile: AHMED_STARTUP_PROFILE,
  idea_validation: {
    idea_summary: 'Resume screening is a $2B+ market globally. Pakistani companies waste significant time on manual CV review. Your AI solution addresses a real pain point.',
    market_potential: 78,
    pakistan_fit: 85,
    uniqueness_score: 72,
    feasibility_score: 88,
    validation_verdict: 'pass',
    strengths: [
      'Clear market need - Pakistan has 1000+ tech companies spending 10+ hours/week on CV screening',
      'You have domain knowledge - internship experience gives you credibility',
      'Technical feasibility - can MVP in 4 weeks with Python + ML',
      'Pakistan-first advantage - few competitors targeting local market',
    ],
    weaknesses: [
      'Limited business experience - youll need co-founder with sales background',
      'Competitive market - large Indian and US startups exist',
      'Implementation complexity - legal/privacy considerations',
    ],
    risks: [
      'Customer acquisition - convincing enterprises to try new tool',
      'Data privacy - handling sensitive CV data requires compliance',
      'Product-market fit - may need pivots based on user feedback',
    ],
  },
  market_research: {
    market_size_estimate: '$150M+ TAM in South Asia; $25M+ serviceable market in Pakistan',
    market_growth_rate: '25% CAGR in HR-tech',
    target_market_split: {
      'Tech Companies': '40%',
      'Recruiting Firms': '35%',
      'Enterprises': '25%',
    },
    competitor_analysis: 'International: HireScreen, Beamery. Pakistan: None direct competitors. Opportunity to be category leader.',
    market_gap: 'No local solution built for Pakistani salary expectations, education standards, and company culture',
    entry_barriers: 'Enterprise sales cycle (3-6 months), integration complexity, data privacy requirements',
    customer_acquisition_cost: '$500-2000 per customer with direct outreach',
    revenue_potential: '$10K-50K MRR by month 12 if you sign 20-50 customers',
    market_readiness: 'NOW - customers are actively looking for solutions',
  },
  financial_model: {
    startup_costs_breakdown: {
      'Infrastructure (AWS/GCP)': '$2,000',
      'Tools & Software': '$1,000',
      'Legal/Compliance': '$1,500',
      'Marketing': '$1,500',
    },
    monthly_burn_rate: 2500,
    revenue_model: 'SaaS: $500-2000/month per company based on team size + usage',
    revenue_projections: {
      'Month 1': 0,
      'Month 3': 2000,
      'Month 6': 8000,
      'Month 9': 18000,
      'Month 12': 35000,
    },
    break_even_month: 6,
    unit_economics: {
      'CAC': 1200,
      'LTV': 18000,
      'Payback Period': '4 months',
    },
    funding_requirement: '$50K seed to scale to 50 customers',
    cash_runway: '20 months with $50K seed',
    profitability_timeline: 'Profitable month 7 with disciplined spending',
    key_assumptions: [
      'Sign 1 customer in month 2, 2 in month 3, ramping to 5/month by month 6',
      'Average contract value $1500/month',
      'Customer retention 90% monthly',
      'Monthly burn rate $2500',
    ],
  },
  investor_pitch: {
    title: 'ResumeAI - AI Resume Screening for Pakistani Enterprises',
    tagline: 'Save 10 hours/week on CV screening. Hire better, faster.',
    problem_statement: 'Pakistani tech companies waste 10+ hours/week manually reviewing CVs. This slows hiring and leads to missed talent.',
    solution: 'AI-powered resume screening that ranks candidates in seconds, surfaces top matches, and learns from hires you make.',
    market_size: '$150M+ in South Asia, $25M+ in Pakistan',
    business_model: '$500-2000/month SaaS for HR departments',
    traction: 'MVP ready. 3 companies expressed interest in beta.',
    team: 'Founder: Ahmed Hassan (Data Scientist, FAST-NUCES). Seeking: Co-founder with B2B sales experience.',
    funding_ask: '$50K seed for product development and enterprise sales',
    competitive_advantage: 'Pakistan-first, built for local context, founder has insider knowledge of talent market',
    vision: 'Category leader in HR-tech for South Asia by 2028.',
    call_to_action: 'Let\'s grab coffee and talk about revolutionizing hiring in Pakistan.',
    pitch_slide_order: [
      'Problem',
      'Solution',
      'Market',
      'Traction',
      'Business Model',
      'Team',
      'Ask',
      'Vision',
    ],
  },
  startup_roadmap: {
    total_weeks: 12,
    weekly_roadmap: [
      {
        week_number: 1,
        theme: 'Foundation & MVP Kickoff',
        goals: 'Set up tech stack, build core CV parsing, validate assumptions',
        tasks: [
          'Set up Python/FastAPI backend + React frontend',
          'Integrate resume parsing library (PyResparser)',
          'Build basic ranking algorithm',
          'Schedule 5 customer interviews',
        ],
        deliverables: ['GitHub repo', 'Tech architecture doc'],
        tools_needed: ['Python', 'FastAPI', 'Supabase', 'GitHub'],
        success_criteria: 'Tech stack working, 5 companies interested',
        risks: 'Parsing accuracy issues',
        contingency: 'Use pre-built parsing APIs if DIY too slow',
      },
      {
        week_number: 2,
        theme: 'MVP Development - Part 1',
        goals: 'Build core product features',
        tasks: [
          'Build job posting + resume upload UI',
          'Train ML ranking model on 500+ resume examples',
          'Set up Stripe for payments',
          'Create user authentication',
        ],
        deliverables: ['Working MVP (70%)'],
        tools_needed: ['Scikit-learn', 'Stripe', 'Supabase'],
        success_criteria: 'Core features working, users can upload resumes',
        risks: 'Model accuracy below 80%',
        contingency: 'Add human-in-the-loop feedback',
      },
      {
        week_number: 3,
        theme: 'MVP Development - Part 2 & Beta Testing',
        goals: 'Complete MVP and start beta testing',
        tasks: [
          'Polish UI/UX for first users',
          'Add analytics dashboard',
          'Deploy to production',
          'Onboard 2 beta customers',
          'Gather feedback and iterate',
        ],
        deliverables: ['Public MVP', '2 paying beta customers'],
        tools_needed: ['Vercel/AWS', 'Mixpanel'],
        success_criteria: 'MVP live, first customers active',
        risks: 'Product-market fit unclear',
        contingency: 'Quick pivot based on user feedback',
      },
      {
        week_number: 4,
        theme: 'Customer Acquisition Sprint 1',
        goals: 'Land first 5 customers',
        tasks: [
          'Create sales deck and demo video',
          'Reach out to 50 target companies',
          'Schedule 10+ demos',
          'Close 5 customers',
          'Document onboarding playbook',
        ],
        deliverables: ['5 paying customers', 'Sales playbook'],
        tools_needed: ['Outreach tools', 'Calendly', 'CRM'],
        success_criteria: '$3K+ MRR by end of week',
        risks: 'Low close rate',
        contingency: 'Offer free trial + support',
      },
      {
        week_number: 5,
        theme: 'Product Improvements & Support',
        goals: 'Improve product based on feedback, strong customer support',
        tasks: [
          'Add requested features from beta customers',
          'Improve model accuracy to 85%+',
          'Build customer support process',
          'Create user training videos',
          'Plan Series A conversations',
        ],
        deliverables: ['v1.1 product update', 'Support docs'],
        tools_needed: ['Intercom', 'Loom'],
        success_criteria: 'Customer satisfaction 4.5+/5',
        risks: 'Churn due to missing features',
        contingency: 'Monthly product updates',
      },
      {
        week_number: 6,
        theme: 'Break-Even & Scale Planning',
        goals: 'Hit break-even, plan scaling',
        tasks: [
          'Sign 10th customer (break-even achieved)',
          'Analyze unit economics',
          'Plan expansion to other cities',
          'Interview potential co-founder for sales',
        ],
        deliverables: ['Break-even achieved', 'Scaling plan'],
        tools_needed: ['Spreadsheets', 'Analytics'],
        success_criteria: '$6K+ MRR',
        risks: 'Cannot scale with current team',
        contingency: 'Hire first sales/marketing person',
      },
    ],
    milestone_weeks: [1, 3, 6, 12],
    first_customer_week: 3,
    go_live_checklist: [
      'Product passes internal QA',
      'Legal/privacy docs ready',
      'Customer support process live',
      'Analytics and monitoring set up',
      'Incident response plan documented',
    ],
  },
  next_steps: [
    'Validate with 5 target customers this week',
    'Build 4-week MVP timeline',
    'Find co-founder with B2B sales background',
  ],
};
