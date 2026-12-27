// ============================================================
// ALL YOUR CONTENT LIVES HERE. Edit text between the quotes.
// Remove an item: delete its whole { ... }, line.
// Add an item: copy one { ... }, line, paste below it, edit.
// Lens tags: ai, sc, sec, tel. Tag "mentor" = Leadership & Mentoring toggle.
// ============================================================
const SITE = {
  name: "Chittranjan Kumar Garg",
  nick: "CG",
  initials: "CG",
  title: "AI Solutions & Transformation Architect",
  veteran: "Former Lieutenant Colonel · Indian Army",
  pitch: "Military precision, operational leadership and AI-driven thinking for complex technology challenges.",
  kicker: "13+ years of technology & leadership · AI · Data · Systems transformation",
  seeking: "Open to co-op / internship now · full-time from May 2027",
  badges: ["MS in AI, Illinois Tech", "Supply Chain Analytics, IIM Lucknow", "AWS Certified Cloud Practitioner"],
  location: "Chicago, IL",
  photo: "photo.jpg",
  email: "chittranjan.garg@gmail.com",
  linkedin: "https://linkedin.com/in/ckgarg",
  github: "https://github.com/cgarg5",
  about: "I design AI-enabled systems and the operational workflows around them. After 13 years building secure, high-availability communications and data systems, I am now adding graduate-level AI/ML, supply chain analytics and DevSecOps to turn operational data into decisions. I work best as the architect who connects process, data and people.",
  chatbot: {
    enabled: true,
    endpoint: "https://garg-chat.chittranjan-garg.workers.dev/",
    greeting: "Hello! I’m CG’s digital professional assistant. Curious about his journey from military technology leadership to AI and intelligent systems?",
    starters: [
      "What are CG’s leadership traits?",
      "Show me his recent achievements",
      "Tell me about his latest project",
      "What is his cyber security experience?",
      "How does his supply chain background help?",
      "Why should we hire him?"
    ]
  }
};

// Resume versions: upload PDFs into the resumes/ folder with these names.
// kw = words that describe the job titles/skills this version fits best.
const RESUMES = [
  { k: "general", l: "General professional profile", f: "resumes/generic.pdf", kw: "general generalist professional engineer analyst manager consultant associate" },
  { k: "ai", l: "AI / ML / AI Solutions Architect", f: "resumes/ai-ml.pdf", kw: "ai ml machine learning deep learning nlp rag llm genai agents python data scientist solutions architect research engineer mlops forward deployed" },
  { k: "bi", l: "Business Intelligence / Data / Supply Chain", f: "resumes/bi-supply-chain.pdf", kw: "business intelligence bi data analyst analytics supply chain logistics operations inventory procurement planner forecasting power bi sql dashboard reporting transformation" },
  { k: "tel", l: "Telecommunications / Network Engineering", f: "resumes/telecom.pdf", kw: "telecom telecommunications network networking engineer voip sip satellite radio infrastructure wireless noc systems cloud devops security" },
  { k: "lead", l: "Technical Leadership / Training / Mentoring", f: "resumes/leadership.pdf", kw: "technical leadership lead training trainer mentoring mentor teaching instructor teaching assistant program project manager management education coach director" }
];

// Insignia strip. img = file in logos/ (e.g. "logos/army.png"); "" shows initials.
const AFFIL = [
  { n: "Indian Army", s: "Former Lt Col", i: "IA", img: "" },
  { n: "Corps of Signals", s: "Indian Army", i: "CS", img: "" },
  { n: "Illinois Tech", s: "Red Talon", i: "IT", img: "" },
  { n: "IIM Lucknow", s: "Supply chain analytics", i: "IIM", img: "" },
  { n: "IETE", s: "Associate Member", i: "IE", img: "" }
];

// Highlighted recognition (shown as badge cards). x = small chip like "×2".
const BADGES = [
  { t: "Outstanding TA, Coursera MDS", d: "Fall A 2026 and Fall B 2026, consecutive terms", x: "×2", img: "" }
];

const HOBBIES = [
  { e: "📚", t: "Avid reader", d: "Books on leadership, history and technology", img: "" },
  { e: "🏊", t: "Sports", d: "Squash, swimming, soccer, basketball; international marathon participant", img: "" },
  { e: "🥁", t: "Tabla", d: "Performed at the Indian Embassy in Bhutan", img: "" },
  { e: "💃", t: "Dance", d: "Stage and social dance", img: "" },
  { e: "🎮", t: "Computer games", d: "Strategy and problem-solving for fun", img: "" }
];

const STATS = [
  { n: "13+", l: "years leading technical operations" },
  { n: "80%", l: "faster deployments via CI/CD automation" },
  { n: "3.89", l: "GPA, MS in Artificial Intelligence" },
  { n: "100+", l: "graduate students supported as CA/TA" }
];

const EXPERIENCE = [
  { role: "Graduate Research Assistant", org: "Illinois Institute of Technology (Industry partner: InDigital)", when: "Oct 2025 – Present", items: [
    { t: "Developing an ML-based SDR signal emulator and bandwidth optimizer using synthetic datasets, signal classification and anomaly detection.", tags: ["ai", "tel"] },
    { t: "Building a Next-Gen 911 test bed: certificate authority, SIP agents, proxy and backbone configured to test authentication robustness and failover.", tags: ["tel", "sec"] }
  ]},
  { role: "Course Assistant & Teaching Assistant", org: "Illinois Institute of Technology", when: "Aug 2026 – Present", items: [
    { t: "Support 9 graduate courses (about 159 students) in statistical learning, big data and relational databases with fast response times.", tags: ["ai", "sc", "mentor"] }
  ]},
  { role: "Campus Life Ambassador", org: "Illinois Institute of Technology", when: "May 2026 – Present", items: [
    { t: "Student engagement, campus events and onboarding/orientation support at the front desk.", tags: ["mentor"] }
  ]},
  { role: "DevSecOps Intern", org: "SupplyBistro (Gusto AI Tech)", when: "May 2026 – Jul 2026", items: [
    { t: "Migrated code repositories off plaintext secrets to secure secret management, moving toward a zero-trust pipeline.", tags: ["sec"] },
    { t: "Automated production deployment with GitHub Actions, cutting deploy time 80% (15 min to under 3 min).", tags: ["sec", "sc"] }
  ]},
  { role: "Technology & Operations Lead", org: "Indian Armed Forces, Corps of Signals (Retired Officer)", when: "2012 – 2025", items: [
    { t: "Built decision dashboards and automated anomaly detection on mixed datasets, improving decision turnaround 3x.", tags: ["ai", "sc"] },
    { t: "Deployed real-time telematics to track asset and convoy movement over 370+ miles, cutting manual verification by 30%.", tags: ["sc", "ai"] },
    { t: "Ran procurement, vendor negotiation, acceptance testing and maintenance contracts for infrastructure projects.", tags: ["sc"] },
    { t: "Replaced manual logs with SQL inventory and personnel systems (1,000+ entries per attribute).", tags: ["sc"] },
    { t: "Integrated face recognition into an organizational database, reducing operational errors by 60%.", tags: ["ai"] },
    { t: "Implemented identity and access management, DLP, remote audit and token-based authentication; audited 50+ computers.", tags: ["sec"] },
    { t: "Technical lead for the network migration of a ~4,200-person organizational merger.", tags: ["tel", "sec"] },
    { t: "Engineered failsafe networks for 3,000+ users: fiber LAN, satellite, Motorola DMR radio, EPABX, power and earthing.", tags: ["tel"] },
    { t: "Single point of contact for communications and logistics of a 400+ participant international expedition.", tags: ["sc", "mentor"] },
    { t: "Lead instructor for seminars on cyber hygiene and software development for 100+ personnel; ran training cadres.", tags: ["mentor", "sec"] },
    { t: "Led cross-functional teams of 100+ people across cultures and environments.", tags: ["mentor"] }
  ]}
];

const PROJECTS = [
  { name: "Google-Kaggle AI Agents", sub: "Multi-agent healthcare compliance", when: "Jun 2026", d: "Collaborative multi-agent architecture for healthcare compliance workflows. Project model outputs: 80% workflow automation.", stack: ["Python", "LLM agents"], tags: ["ai"], link: "", code: "" },
  { name: "Patient CashPay AI Agent", sub: "PayPal AI Hackathon", when: "2026", d: "AI agent that streamlines patient cash-pay payments, built for the Build What’s Next with PayPal and AI hackathon.", stack: ["AI agent", "PayPal"], tags: ["ai","sc"], link: "https://cashpay.vigilaisolutions.com", code: "" },
  { name: "Privacy-First RAG Chatbot", sub: "Local, grounded Q&A", when: "Feb 2026", d: "End-to-end retrieval pipeline with chunking, embeddings, FAISS and Ollama giving grounded answers in a contained environment.", stack: ["FAISS", "Ollama", "Python"], tags: ["ai","sec"], link: "", code: "" },
  { name: "Resume Ranker", sub: "Semantic matching on AWS", when: "Jan 2026", d: "FastAPI service that ingests PDFs and ranks resumes against a job description by vector similarity; deployed on AWS EC2.", stack: ["FastAPI", "AWS EC2", "Embeddings"], tags: ["ai"], link: "", code: "" },
  { name: "SDR Signal Emulator", sub: "IEEE RTC 2026, 3rd Best Poster", when: "Oct 2025 –", d: "ML-based signal emulation and bandwidth optimization with synthetic datasets, classification and anomaly detection.", stack: ["ML", "GNU Radio", "SDR"], tags: ["ai","tel"], link: "", code: "" },
  { name: "Secure Android Communications", sub: "Gold Medal, 2013", when: "2013", d: "Encrypted SMS and VoIP app over SIP with an Asterisk server; ZRTP/SRTP and AES-256.", stack: ["Android", "Asterisk", "SRTP"], tags: ["sec","tel"], link: "", code: "" }
];

const SKILLS = [
  { g: "AI & Data", v: ["Python", "SQL", "Machine Learning", "Deep Learning", "NLP", "RAG", "Power BI", "scikit-learn", "TensorFlow", "PyTorch"] },
  { g: "Supply Chain & Operations", v: ["Logistics analytics", "Inventory management", "Procurement", "Vendor negotiation", "Operational cost reduction"] },
  { g: "DevSecOps & Cyber", v: ["GitHub Actions", "Docker", "AWS", "Secrets management", "IAM", "DLP", "Network hardening"] },
  { g: "Telecom & Mobile", v: ["Satellite networks", "Motorola DMR", "Fiber (OFC)", "EPABX / VoIP / SIP", "GNU Radio", "Android"] }
];

// ---- CERTIFICATE SHELF ------------------------------------------------
// tier "major" = always visible. tier "minor" = appears only when its lens
// is selected. img = path to a picture you upload into the certs/ folder
// (e.g. "certs/aws-ccp.png"); leave "" to show a placeholder icon.
const CERTS = [
  { t: "AWS Certified Cloud Practitioner", o: "Amazon Web Services", w: "Jul 2026", tier: "major", tags: ["sec", "ai"], img: "aws-cpp.png" },
  { t: "Advanced Program in Global Operations & Supply Chain Analytics", o: "IIM Lucknow", w: "Jun 2025", tier: "major", tags: ["sc"], img: "" },
  { t: "Python Bootcamp", o: "Udemy", w: "Jan 2023", tier: "minor", tags: ["ai"], img: "" },
  { t: "Teaching Assistant onboarding and training cleared", o: "Illinois Institute of Technology", w: "Aug 2026", tier: "minor", tags: ["mentor"], img: "" },
  { t: "Student Volunteer, Pack Expo 2026", o: "Pack Expo", w: "2026", tier: "minor", tags: ["mentor", "sc"], img: "" }
];

const EDUCATION = [
  { t: "Professional M.S. in Artificial Intelligence", o: "Illinois Institute of Technology", w: "Aug 2025 – May 2027 (expected), GPA 3.89" },
  { t: "B.S. Telecommunications and IT", o: "Jawaharlal Nehru University", w: "2009 – 2013, GPA 3.68" }
];

const AWARDS = [
  { t: "3rd Best Poster, IEEE RTC 2026", d: "ML for bandwidth expansion" },
  { t: "Student Honor Marshal Nominee", d: "Illinois Tech Commencement 2026" },
  { t: "Royal commendation, Kingdom of Bhutan", d: "Nov 2017, for real-time dashboards and immersive media" },
  { t: "Gold Medal, Best Technical Project", d: "Jun 2013" }
];

const LENSES = [
  { k: "all", l: "All", c: "#7aa8ff", h: "Choose a lens to read my record through one professional identity." },
  { k: "ai", l: "AI & Intelligent Systems", c: "#A78BFA", h: "Applied AI that turns messy operational data into decisions." },
  { k: "sc", l: "AI/BI & Supply Chain", c: "#70C7B1", h: "Data, analytics and logistics thinking for supply chains that cannot afford to fail." },
  { k: "sec", l: "Cyber & DevSecOps", c: "#D6B46C", h: "Security built into pipelines, networks and operations from day one." },
  { k: "tel", l: "Telecom & Mission-Critical Networks", c: "#78A8FF", h: "Networks designed to stay up when it matters." }
];
// "Leadership & Mentoring" is a cross-cutting toggle (tag: mentor), not a colour.
