export const profile = {
  name: "Affan",
  fullName: "Affan",
  title: "CS & Business Systems Student",
  subtitle: "Developer • Problem Solver • Tech Enthusiast",
  tagline: "Building Digital Experiences That Create Real Impact.",
  description:
    "Passionate about software development, cloud computing, AI, business technology, and digital innovation. Currently in my third year of Computer Science & Business Systems engineering.",
  email: "affan@example.com",
  phone: "+91 00000 00000",
  location: "India",
  linkedin: "https://linkedin.com/in/affan",
  github: "https://github.com/Lxzeroo",
  indeed: "https://indeed.com/r/affan",
  instagram: "https://instagram.com/affan",
  facebook: "https://facebook.com/affan",
  resumeLink: "/resume.pdf",
  profileImage: "/profile.jpg",
  availability: "Open to Internships & Placements",

  about: `I'm a third-year Computer Science & Business Systems student with a strong passion for building technology that solves real problems. My program bridges the gap between deep technical expertise and business strategy, giving me a unique perspective on how technology drives value.

I've built production-grade projects ranging from ML-powered anomaly detection systems to GPS-based web apps and legal literacy platforms. I'm actively preparing for campus placements with a focus on cybersecurity, cloud architecture, and developer roles.

When I'm not coding, I'm exploring business strategy, working on side projects, or improving my understanding of how great products are built.`,

  education: {
    degree: "B.Tech in Computer Science & Business Systems",
    institution: "Your Institution Name",
    year: "2022 – 2026",
    gpa: "8.x / 10",
  },

  projects: [
    {
      id: "velix",
      title: "Velix",
      description:
        "A GPS-based driving tracker web app that monitors trips in real time, computes a driving score using a custom algorithm, and syncs data to the cloud. Features Firebase Auth, Firestore sync, and canvas-based analytics charts.",
      longDescription:
        "Single-file HTML app with Firebase Authentication, Firestore sync, canvas-based charts, and a driving score algorithm.",
      tech: ["HTML", "CSS", "JavaScript", "Firebase", "Firestore", "Vercel"],
      github: "https://github.com/Lxzeroo/velix",
      demo: "https://velix.vercel.app",
      category: "Web App",
      featured: true,
      color: "#4F46E5",
    },
    {
      id: "expense-anomaly",
      title: "Personal Expense Anomaly Detector",
      description:
        "An ML-powered personal finance tool that uses Isolation Forest to detect spending anomalies. Ships with a Streamlit UI, a CLI pipeline, and full deployment to GitHub.",
      longDescription:
        "ML project using Isolation Forest (scikit-learn), with a Streamlit UI, CLI pipeline, and full deployment to GitHub.",
      tech: ["Python", "scikit-learn", "Streamlit", "Pandas", "Matplotlib"],
      github: "https://github.com/Lxzeroo/expense-anomaly-detector",
      demo: "https://github.com/Lxzeroo/expense-anomaly-detector",
      category: "Machine Learning",
      featured: false,
      color: "#06B6D4",
    },
    {
      id: "lawlens",
      title: "LawLens",
      description:
        "An app designed to make law accessible to everyday users. Features simplified legal explanations, case summaries, and a conversational interface for legal literacy. Actively in development.",
      longDescription: "App teaching law to general users — actively in development.",
      tech: ["React", "Node.js", "MongoDB", "Express", "AI/NLP"],
      github: "https://github.com/Lxzeroo/lawlens",
      demo: "#",
      category: "EdTech",
      featured: false,
      color: "#7C3AED",
    },
    {
      id: "nagrik",
      title: "Nagrik Aur Samvidhan",
      description:
        "A gamified constitutional literacy app built for Smart India Hackathon. Makes the Indian Constitution engaging through quizzes, interactive modules, and citizen-focused content.",
      longDescription:
        "Gamified constitutional literacy app built for Smart India Hackathon.",
      tech: ["React", "Firebase", "Tailwind CSS", "Gamification"],
      github: "https://github.com/Lxzeroo/nagrik-aur-samvidhan",
      demo: "#",
      category: "Civic Tech",
      featured: false,
      color: "#22C55E",
    },
  ],

  skills: {
    "Programming Languages": ["Java", "Python", "C", "JavaScript", "TypeScript"],
    "Web Development": ["HTML5", "CSS3", "Tailwind CSS", "React", "Next.js"],
    "Cloud & DevOps": ["AWS", "Firebase", "Vercel", "Docker", "CI/CD"],
    Cybersecurity: ["Network Security", "ZTNA", "Security Fundamentals", "Cisco"],
    "Business & Analytics": [
      "Business Analysis",
      "Digital Marketing",
      "Lean Canvas",
      "Data Analysis",
    ],
    "Tools & Platforms": ["Git", "GitHub", "VS Code", "Postman", "Figma", "Jenkins"],
    "AI & ML": ["scikit-learn", "Isolation Forest", "Streamlit", "Pandas", "NumPy"],
  },

  experience: [
    {
      role: "Freelance Developer",
      org: "Self-Employed",
      duration: "2023 – Present",
      type: "Freelance",
      achievements: [
        "Built and deployed production web applications for clients",
        "Developed portfolio projects demonstrating full-stack capabilities",
        "Explored social media marketing and digital strategy",
      ],
    },
    {
      role: "Hackathon Participant",
      org: "Smart India Hackathon",
      duration: "2024",
      type: "Competition",
      achievements: [
        "Built Nagrik Aur Samvidhan — a gamified constitutional literacy platform",
        "Collaborated with a cross-functional team under tight deadlines",
        "Presented solution to national-level judges",
      ],
    },
  ],

  certifications: [
    {
      title: "Agentic AI Professional",
      issuer: "IBM",
      date: "2025",
      logo: "🔵",
      color: "#054ADA",
    },
    {
      title: "Agentblazer Champion",
      issuer: "Salesforce",
      date: "2025",
      logo: "☁️",
      color: "#00A1E0",
    },
    {
      title: "Introduction to Cybersecurity",
      issuer: "Cisco",
      date: "2024",
      logo: "🔒",
      color: "#1BA0D7",
    },
    {
      title: "Spoken Tutorial Certifications",
      issuer: "IIT Bombay",
      date: "2023–2024",
      logo: "🎓",
      color: "#FF6B35",
    },
  ],

  stats: [
    { label: "Projects Completed", value: 10, suffix: "+" },
    { label: "Certifications Earned", value: 8, suffix: "+" },
    { label: "Technologies Learned", value: 20, suffix: "+" },
    { label: "GitHub Contributions", value: 200, suffix: "+" },
  ],

  roadmap: [
    { year: "2022", title: "Started CSBS", desc: "Began Computer Science & Business Systems engineering" },
    { year: "2023", title: "First Projects", desc: "Built first production-grade applications" },
    { year: "2024", title: "Hackathon & Certs", desc: "Competed at Smart India Hackathon, earned certifications" },
    { year: "2025", title: "Real Projects & ML", desc: "Built Velix, Expense Detector, and FortiFin research" },
    { year: "2026", title: "Internship & Placement", desc: "Targeting cybersecurity, cloud & dev roles" },
    { year: "2027", title: "Full-Time Role", desc: "Enter the industry as a software engineer" },
  ],
};
