// ============================================================
// ALL YOUR CONTENT LIVES HERE. Edit text between the quotes.
// To remove an item: delete its whole { ... }, line (or lines).
// To add an item: copy one { ... }, line, paste below it, edit.
// Lens tags: ai = AI/ML, sc = Supply Chain & BI, tel = Telecom,
// sec = DevSecOps & Cyber, and = Android, lead = shown only in "All".
// ============================================================
const SITE = {
  name: "Chittranjan Kumar Garg",
  initials: "CG",
  title: "AI Solutions & Transformation Architect",
  tagline: "Telecommunications professional with 13+ years of leadership in mission-critical systems. Seeking Co-op / Internship now, Full-Time from May 2027.",
  badges: ["MS in AI, Illinois Tech", "Supply Chain Analytics, IIM Lucknow", "AWS Certified Cloud Practitioner"],
  location: "Chicago, IL",
  photo: "photo.jpeg",                       // e.g. "photo.jpg" after you upload one
  resume: "resume.pdf",                      // e.g. "resume.pdf" after you upload one
  email: "chittranjan.garg@gmail.com",
  linkedin: "https://linkedin.com/in/ckgarg",
  github: "https://github.com/cgarg5",
  about: "I design AI-enabled systems and the operational workflows around them. After 13 years building secure, high-availability communications and data systems, I am now adding graduate-level AI/ML, supply chain analytics and DevSecOps to turn operational data into decisions. I work best as the architect who connects process, data and people.",
  chatbot: { enabled: false, endpoint: "" }   // later: set enabled true + your chatbot URL
};

const STATS = [
  { n: "13+", l: "years leading technical operations" },
  { n: "80%", l: "faster deployments via CI/CD automation" },
  { n: "3.83", l: "GPA, MS in Artificial Intelligence" },
  { n: "100+", l: "graduate students supported as CA/TA" }
];

const EXPERIENCE = [
  { role: "Graduate Research Assistant", org: "Illinois Institute of Technology (Industry partner: InDigital)", when: "Oct 2025 – Present", items: [
    { t: "Developing an ML-based SDR signal emulator and bandwidth optimizer using synthetic datasets, signal classification and anomaly detection.", tags: ["ai", "tel"] },
    { t: "Building a Next-Gen 911 test bed: certificate authority, SIP agents, proxy and backbone configured to test authentication robustness and failover.", tags: ["tel", "sec"] }
  ]},
  { role: "Course Assistant & Teaching Assistant", org: "Illinois Institute of Technology", when: "Aug 2026 – Present", items: [
    { t: "Support 9 graduate courses (about 159 students) in statistical learning, big data and relational databases with fast response times.", tags: ["ai", "sc"] }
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
    { t: "Built a secure Android app for encrypted SMS and VoIP (AES-256, ZRTP/SRTP, Asterisk). Gold Medal, Best Technical Project.", tags: ["and", "sec"] },
    { t: "Single point of contact for communications and logistics of a 400+ participant international expedition.", tags: ["sc"] },
    { t: "Led cross-functional teams of 100+ people across cultures and environments.", tags: ["lead"] }
  ]}
];

const PROJECTS = [
  { name: "Google-Kaggle AI Agents", sub: "Multi-agent healthcare compliance", when: "Jun 2026", d: "Collaborative multi-agent architecture for healthcare compliance workflows. Project model outputs: 80% workflow automation.", stack: ["Python", "LLM agents"], link: "", code: "" },
  { name: "Patient CashPay AI Agent", sub: "PayPal AI Hackathon", when: "2026", d: "AI agent that streamlines patient cash-pay payments, built for the Build What's Next with PayPal and AI hackathon.", stack: ["AI agent", "PayPal"], link: "https://cashpay.vigilaisolutions.com", code: "" },
  { name: "Privacy-First RAG Chatbot", sub: "Local, grounded Q&A", when: "Feb 2026", d: "End-to-end retrieval pipeline with chunking, embeddings, FAISS and Ollama giving grounded answers in a contained environment.", stack: ["FAISS", "Ollama", "Python"], link: "", code: "" },
  { name: "Resume Ranker", sub: "Semantic matching on AWS", when: "Jan 2026", d: "FastAPI service that ingests PDFs and ranks resumes against a job description by vector similarity; deployed on AWS EC2.", stack: ["FastAPI", "AWS EC2", "Embeddings"], link: "", code: "" },
  { name: "SDR Signal Emulator", sub: "IEEE RTC 2026, 3rd Best Poster", when: "Oct 2025 –", d: "ML-based signal emulation and bandwidth optimization with synthetic datasets, classification and anomaly detection.", stack: ["ML", "GNU Radio", "SDR"], link: "", code: "" },
  { name: "Secure Android Communications", sub: "Gold Medal, 2013", when: "2013", d: "Encrypted SMS and VoIP app over SIP with an Asterisk server; ZRTP/SRTP and AES-256.", stack: ["Android", "Asterisk", "SRTP"], link: "", code: "" }
];

const SKILLS = [
  { g: "AI & Data", v: ["Python", "SQL", "Machine Learning", "Deep Learning", "NLP", "RAG", "Power BI", "scikit-learn", "TensorFlow", "PyTorch"] },
  { g: "Supply Chain & Operations", v: ["Logistics analytics", "Inventory management", "Procurement", "Vendor negotiation", "Operational cost reduction"] },
  { g: "DevSecOps & Cyber", v: ["GitHub Actions", "Docker", "AWS", "Secrets management", "IAM", "DLP", "Network hardening"] },
  { g: "Telecom & Mobile", v: ["Satellite networks", "Motorola DMR", "Fiber (OFC)", "EPABX / VoIP / SIP", "GNU Radio", "Android"] }
];

const EDUCATION = [
  { t: "Professional M.S. in Artificial Intelligence", o: "Illinois Institute of Technology", w: "Aug 2025 – May 2027 (expected), GPA 3.83" },
  { t: "B.S. Telecommunications and IT", o: "Jawaharlal Nehru University", w: "2009 – 2013, GPA 3.68" }
];

const CERTS = [
  { t: "AWS Certified Cloud Practitioner", o: "Amazon Web Services", w: "Jul 2026" },
  { t: "Advanced Program in Global Operations & Supply Chain Analytics", o: "IIM Lucknow", w: "Jun 2025" },
  { t: "Python Bootcamp", o: "Udemy", w: "Jan 2023" }
];

const AWARDS = [
  { t: "3rd Best Poster, IEEE RTC 2026", d: "ML for bandwidth expansion" },
  { t: "Student Honor Marshal Nominee", d: "Illinois Tech Commencement 2026" },
  { t: "Royal commendation, Kingdom of Bhutan", d: "Nov 2017, for real-time dashboards and immersive media" },
  { t: "Gold Medal, Best Technical Project", d: "Jun 2013" }
];

const LENSES = [
  { k: "all", l: "All" }, { k: "ai", l: "AI / ML" }, { k: "sc", l: "Supply Chain & BI" },
  { k: "sec", l: "DevSecOps & Cyber" }, { k: "tel", l: "Telecom" }, { k: "and", l: "Android" }
];
