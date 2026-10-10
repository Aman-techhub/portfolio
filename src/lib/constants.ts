// ============================================================
// SITE CONSTANTS — Aman Chauhan Portfolio
// ============================================================

export const SITE_CONFIG = {
  name: "Aman Chauhan",
  headline: "Building AI-Powered Products & Full-Stack Applications.",
  tagline: "Computer Science Engineering Student & Full-Stack Developer",
  shortBio:
    "I'm a Computer Science engineering student passionate about building useful software, full-stack web applications, and AI-powered products. I enjoy solving engineering problems and turning ideas into functional products.",
  aboutBio:
    "I'm a Computer Science engineering student interested in full-stack development, Generative AI, and software engineering. I enjoy building practical applications, exploring new technologies, and improving my ability to design and develop reliable software. My focus is on learning through projects and turning technical ideas into useful products.",
  email: "amankumarchauhan480@gmail.com",
  github: "https://github.com/Aman-techhub",
  linkedin: "https://www.linkedin.com/in/aman-kumar-chauhan-06b498335/",
  twitter: "https://x.com/aman_chauhan05",
  resume: "/resume.pdf",
  availableForWork: true,
  location: "India 🇮🇳",
  roles: [
    "Full-Stack Web Developer",
    "AI Product Engineer",
    "CS Engineering Student",
    "WebRTC & Real-Time Web Builder",
    "Open Source Contributor",
  ],
};

export const NAV_LINKS = [
  { label: "Home",         href: "#home" },
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Projects",     href: "#projects" },
  { label: "Timeline",     href: "#timeline" },
  { label: "Contact",      href: "#contact" },
];

// ─── PROJECTS ─────────────────────────────────────────────
export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  color: string;
  gradient: string;
  github: string;
  live?: string;
  image?: string;
  icon: string;
  featured: boolean;
  year: string;
  caseStudy?: {
    problem: string;
    solution: string;
    architecture: string;
    highlights: string[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "01",
    title: "InterviewIQ.AI",
    subtitle: "Full-Stack AI Interview Preparation Application",
    description:
      "An intelligent full-stack interview preparation platform designed to help software candidates practice technical and behavioral interviews with real-time AI feedback and performance scoring.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Generative AI", "Auth"],
    color: "#7B5CFA",
    gradient: "from-violet-600/20 via-indigo-600/10 to-transparent",
    github: "https://github.com/Aman-techhub",
    icon: "🧠",
    featured: true,
    year: "2026",
    caseStudy: {
      problem: "Software candidates struggle to get objective, instant feedback during technical interview preparation.",
      solution: "Integrated Generative AI SDKs to analyze candidate audio/text answers against technical criteria, providing instant breakdown of strengths and improvement areas.",
      architecture: "React interactive interface communicating with Express/Node REST backend, MongoDB transcript persistence, and secure JWT authentication.",
      highlights: [
        "Real-time answer feedback with LLM integration",
        "Structured candidate performance dashboards",
        "Role-specific interview simulation tracks",
        "Secure MongoDB data persistence"
      ],
    },
  },
  {
    id: "02",
    title: "Resume Xpert",
    subtitle: "AI-Powered Resume Builder & Formatter",
    description:
      "An AI-assisted resume builder that helps job seekers craft ATS-optimized, professional software engineering resumes with live formatting, customizable templates, and PDF export.",
    tags: ["React", "Tailwind CSS", "JavaScript", "Resume Templates", "Export"],
    color: "#3B82F6",
    gradient: "from-blue-600/20 via-cyan-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/Ai-resume-Builder",
    live: "https://github.com/Aman-techhub/Ai-resume-Builder",
    icon: "📄",
    featured: true,
    year: "2026",
    caseStudy: {
      problem: "Static document editors often output poorly formatted PDFs that fail automated ATS resume screeners.",
      solution: "Created a real-time reactive layout engine with structured field validation, ATS keyword checking, and client-side high-resolution PDF rendering.",
      architecture: "Modular React component hierarchy managing dynamic form state with instant live document preview and export utilities.",
      highlights: [
        "Live split-screen document preview",
        "ATS-friendly template layouts",
        "Dynamic section builder for projects & skills",
        "Instant PDF compilation & local storage save"
      ],
    },
  },
  {
    id: "03",
    title: "Connectra",
    subtitle: "Real-Time WebRTC Video Conferencing Platform",
    description:
      "A high-performance WebRTC video conferencing application enabling real-time video, audio streaming, screen sharing, instant messaging, and low-latency custom room signaling.",
    tags: ["WebRTC", "React", "Node.js", "Socket.io", "Tailwind CSS"],
    color: "#10B981",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/Connectra",
    live: "https://connectra-pi.vercel.app",
    icon: "📹",
    featured: true,
    year: "2026",
    caseStudy: {
      problem: "Existing meeting tools can be heavy and laggy during instant peer-to-peer room connections.",
      solution: "Leveraged WebRTC peer connection pipelines coordinated by Node.js/Socket.io signaling server for fast room join handshakes.",
      architecture: "Express signaling backend with WebSocket event dispatchers and React video canvas stream controllers.",
      highlights: [
        "Peer-to-peer video & audio transmission",
        "Screen sharing capability across active rooms",
        "In-room real-time text chat",
        "Production deployment on Vercel"
      ],
    },
  },
  {
    id: "04",
    title: "GupShup",
    subtitle: "Real-Time Messaging & Chat Application",
    description:
      "An intuitive instant messaging chat application built with WebSockets, offering persistent messaging channels, active user presence, and responsive mobile-first design.",
    tags: ["JavaScript", "React", "Node.js", "Express", "Socket.io"],
    color: "#EC4899",
    gradient: "from-pink-600/20 via-rose-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/GupShup",
    icon: "💬",
    featured: false,
    year: "2026",
    caseStudy: {
      problem: "Building reliable real-time message sync across active clients without state conflicts.",
      solution: "Engineered Socket.io event broadcasting with dynamic room isolation and local message buffer queues.",
      architecture: "Node.js micro-server providing Socket.io event layer to React chat components.",
      highlights: [
        "Sub-millisecond message propagation",
        "User online/offline status indicators",
        "Mobile-first responsive chat UI",
        "Clean event-driven architecture"
      ],
    },
  },
  {
    id: "05",
    title: "AssetFlow",
    subtitle: "Asset & Resource Management System",
    description:
      "A structured asset management tool built to simplify inventory tracking, resource allocation, and financial data monitoring with real-time state visualization.",
    tags: ["TypeScript", "React", "Node.js", "REST APIs", "Chart.js"],
    color: "#F59E0B",
    gradient: "from-amber-600/20 via-orange-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/AssetFlow-",
    icon: "📊",
    featured: false,
    year: "2026",
  },
  {
    id: "06",
    title: "3D Design & Scroll",
    subtitle: "Interactive 3D Background & Animation",
    description:
      "A modern web experience combining WebGL rendering with smooth scroll animations, dynamic camera movements, and glowing particle effects.",
    tags: ["Three.js", "JavaScript", "WebGL", "GSAP", "CSS3"],
    color: "#818CF8",
    gradient: "from-indigo-600/20 via-purple-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/3D-design-Bg",
    icon: "🌌",
    featured: false,
    year: "2026",
  },
];

// ─── SKILLS ───────────────────────────────────────────────
export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: "Proficient" | "Advanced" | "Working Knowledge";
    icon: string;
    usedIn?: string;
  }[];
}

export const SKILL_CATEGORIES: Record<string, SkillCategory> = {
  "Languages": {
    title: "Programming Languages",
    description: "Core languages used for problem solving, software engineering, and web development.",
    skills: [
      { name: "JavaScript", level: "Advanced", icon: "🟨", usedIn: "All Web Projects" },
      { name: "TypeScript", level: "Advanced", icon: "🔷", usedIn: "AssetFlow, Portfolio" },
      { name: "Python",     level: "Proficient", icon: "🐍", usedIn: "AI Scripting & Data" },
      { name: "C",          level: "Proficient", icon: "⚙️", usedIn: "Core CS Fundamentals" },
    ],
  },
  "Frontend": {
    title: "Frontend Engineering",
    description: "Building responsive, modern, dynamic user interfaces with clean architecture.",
    skills: [
      { name: "React",       level: "Advanced", icon: "⚛️", usedIn: "InterviewIQ.AI, Connectra, Resume Xpert" },
      { name: "Next.js",     level: "Proficient", icon: "▲", usedIn: "Portfolio Engine" },
      { name: "HTML5",       level: "Advanced", icon: "🌐", usedIn: "Semantic Web Standard" },
      { name: "CSS3",        level: "Advanced", icon: "🎨", usedIn: "Custom Styling & Canvas" },
      { name: "Tailwind CSS",level: "Advanced", icon: "🌊", usedIn: "Connectra, Resume Xpert" },
    ],
  },
  "Backend": {
    title: "Backend Development",
    description: "Designing RESTful APIs, real-time servers, and authentication workflows.",
    skills: [
      { name: "Node.js",     level: "Proficient", icon: "🟢", usedIn: "InterviewIQ.AI, Connectra, GupShup" },
      { name: "Express",     level: "Proficient", icon: "🚂", usedIn: "REST Services & WebSockets" },
      { name: "REST APIs",   level: "Advanced", icon: "🔌", usedIn: "Client-Server Communication" },
    ],
  },
  "Databases": {
    title: "Databases & Storage",
    description: "Data modeling, relational queries, and document store integration.",
    skills: [
      { name: "MongoDB",     level: "Proficient", icon: "🍃", usedIn: "InterviewIQ.AI Data Persistence" },
      { name: "MySQL",       level: "Proficient", icon: "🐬", usedIn: "Relational Schema Queries" },
      { name: "SQL",         level: "Proficient", icon: "📊", usedIn: "Database Systems & Queries" },
    ],
  },
  "Tools & Workflow": {
    title: "Developer Tools & Workflow",
    description: "Version control, development environments, and analytical reporting.",
    skills: [
      { name: "Git",         level: "Advanced", icon: "🌱", usedIn: "Version Control" },
      { name: "GitHub",      level: "Advanced", icon: "🐙", usedIn: "Repository & Code Hosting" },
      { name: "VS Code",     level: "Advanced", icon: "💻", usedIn: "Primary Development IDE" },
      { name: "Power BI",    level: "Working Knowledge", icon: "📈", usedIn: "Data Visualization & Reports" },
    ],
  },
  "AI & ML": {
    title: "AI & ML Applications",
    description: "Integrating Generative AI capabilities and AI APIs into practical web products.",
    skills: [
      { name: "Generative AI APIs", level: "Proficient", icon: "🤖", usedIn: "InterviewIQ.AI, Resume Xpert" },
      { name: "Prompt Engineering", level: "Proficient", icon: "💬", usedIn: "AI Response Tuning" },
    ],
  },
};

export const SKILL_NODES = [
  { name: "React",      color: "#61DAFB", size: 1.2 },
  { name: "Next.js",    color: "#FFFFFF", size: 1.1 },
  { name: "TypeScript", color: "#3178C6", size: 1.1 },
  { name: "Node.js",    color: "#339933", size: 1.0 },
  { name: "Express",    color: "#888888", size: 1.0 },
  { name: "MongoDB",    color: "#47A248", size: 0.9 },
  { name: "MySQL",      color: "#4479A1", size: 0.9 },
  { name: "Python",     color: "#3776AB", size: 0.9 },
  { name: "Tailwind",   color: "#06B6D4", size: 0.9 },
  { name: "Git",        color: "#F05032", size: 0.8 },
  { name: "GenAI APIs", color: "#7B5CFA", size: 0.9 },
];

// ─── TIMELINE ─────────────────────────────────────────────
export const TIMELINE = [
  {
    year: "Present",
    type: "education",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Graduation (Pursuing)",
    description: "Specializing in Full-Stack Web Development, Data Structures & Algorithms, Systems Architecture, and Software Engineering.",
    icon: "🎓",
    color: "#7B5CFA",
  },
  {
    year: "12th Standard",
    type: "education",
    title: "Class 12th (Senior Secondary)",
    organization: "CBSE Board",
    description: "Completed Senior Secondary CBSE examinations with an aggregate score of 90%.",
    icon: "📜",
    color: "#3B82F6",
  },
  {
    year: "10th Standard",
    type: "education",
    title: "Class 10th (Secondary School)",
    organization: "CBSE Board",
    description: "Completed Secondary School CBSE examinations with distinction score of 95%.",
    icon: "🏆",
    color: "#10B981",
  },
];

// ─── ACHIEVEMENTS ─────────────────────────────────────────
export const ACHIEVEMENTS = [
  {
    id: "cbse-10th",
    title: "Class 10th CBSE",
    subtitle: "Academic Distinction 🌟",
    description: "Achieved 95% aggregate score in CBSE Board Examinations.",
    year: "2020",
    badge: "🏆",
    color: "#10B981",
    stat: "95%",
  },
  {
    id: "cbse-12th",
    title: "Class 12th CBSE",
    subtitle: "Academic Excellence 📜",
    description: "Achieved 90% aggregate score in CBSE Senior Secondary Examinations.",
    year: "2022",
    badge: "🎓",
    color: "#3B82F6",
    stat: "90%",
  },
  {
    id: "connectra-app",
    title: "Connectra Video App",
    subtitle: "WebRTC Shipped 🎥",
    description: "Designed & deployed a live real-time video conferencing application on Vercel.",
    year: "2026",
    badge: "📹",
    color: "#7B5CFA",
    stat: "Live Project",
  },
  {
    id: "github-repos",
    title: "GitHub Portfolio",
    subtitle: "Public Repositories 🚀",
    description: "Built & open-sourced 8+ software projects across WebRTC, AI tools, and full-stack web.",
    year: "2026",
    badge: "💻",
    color: "#F59E0B",
    stat: "8+ Repos",
  },
  {
    id: "interviewiq-app",
    title: "InterviewIQ.AI",
    subtitle: "AI Interview Prep 🧠",
    description: "Architected AI-driven interview feedback system with full-stack MongoDB integration.",
    year: "2026",
    badge: "🧠",
    color: "#818CF8",
    stat: "AI Product",
  },
  {
    id: "resume-xpert",
    title: "Resume Xpert",
    subtitle: "Smart Resume Builder 📄",
    description: "Engineered real-time ATS resume generator with template rendering & PDF export.",
    year: "2026",
    badge: "📄",
    color: "#EC4899",
    stat: "Full-Stack",
  },
];

// ─── CERTIFICATIONS ───────────────────────────────────────
export const CERTIFICATIONS = [
  {
    id: "deloitte-data-analytics",
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Deloitte",
    description: "Completed hands-on simulation focusing on data analysis, visualization, and business intelligence strategies.",
    year: "2025",
    badge: "📊",
    color: "#10B981",
    link: "https://www.linkedin.com/in/aman-kumar-chauhan-06b498335/details/certifications/",
  },
  {
    id: "tata-genai-analytics",
    title: "Tata – GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group",
    description: "Applied generative AI techniques to solve real-world data analytics challenges and derive actionable insights.",
    year: "2025",
    badge: "🤖",
    color: "#3B82F6",
    link: "https://www.linkedin.com/in/aman-kumar-chauhan-06b498335/details/certifications/",
  },
  {
    id: "siemens-project-manager",
    title: "Siemens Mobility – Commercial Project Manager Job Simulation",
    issuer: "Siemens Mobility",
    description: "Gained experience in project planning, stakeholder management, and commercial decision-making processes.",
    year: "2025",
    badge: "⚙️",
    color: "#06B6D4",
    link: "https://www.linkedin.com/in/aman-kumar-chauhan-06b498335/details/certifications/",
  },
  {
    id: "deloitte-cybersecurity",
    title: "Deloitte Certified Cybersecurity Simulation",
    issuer: "Deloitte",
    description: "Developed understanding of security frameworks, threat analysis, and risk mitigation strategies.",
    year: "2025",
    badge: "🛡️",
    color: "#7B5CFA",
    link: "https://www.linkedin.com/in/aman-kumar-chauhan-06b498335/details/certifications/",
  },
  {
    id: "ai-appreciate-badge",
    title: "AI Appreciate Badge – AI For All",
    issuer: "AI For All",
    description: "Demonstrated foundational knowledge in artificial intelligence concepts and applications.",
    year: "2025",
    badge: "🌟",
    color: "#F59E0B",
    link: "https://www.linkedin.com/in/aman-kumar-chauhan-06b498335/details/certifications/",
  },
];

// ─── GITHUB STATS ─────────────────────────────────────────
export const GITHUB_STATS = {
  commits: "500+",
  repos: "8+",
  prs: "20+",
  stars: "10+",
  contributions: "350+",
  streak: "Active",
};

// ─── EASTER EGGS ──────────────────────────────────────────
export const KONAMI_CODE = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a"
];

export const ACHIEVEMENT_DEFS = [
  { id: "first_visit",    title: "Welcome!",        desc: "You found the portfolio 👋", icon: "👋" },
  { id: "cursor_master",  title: "Cursor Master",   desc: "Moved the mouse 1000px",     icon: "🖱️" },
  { id: "scroll_depth",   title: "Deep Diver",      desc: "Scrolled to the bottom",     icon: "🤿" },
  { id: "konami",         title: "Gamer Detected",  desc: "Entered the Konami code!",   icon: "🎮" },
  { id: "dark_arts",      title: "Dev Mode",        desc: "Opened secret dev console",  icon: "🔮" },
  { id: "matrix",         title: "Wake Up, Neo",    desc: "Activated Matrix mode",      icon: "💊" },
  { id: "contact",        title: "Let's Connect!",  desc: "Clicked the contact CTA",    icon: "🤝" },
  { id: "resume",         title: "Resume Snatcher", desc: "Downloaded the resume",      icon: "📄" },
];

