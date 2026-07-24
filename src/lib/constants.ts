// ============================================================
// SITE CONSTANTS — Aman Chauhan Portfolio
// ============================================================

export const SITE_CONFIG = {
  name: "Aman Chauhan",
  tagline: "Crafting Digital Experiences That Move People",
  shortBio: "Full-stack developer building real-time web applications, interactive tools, and open-source projects.",
  email: "amankumarchauhan480@gmail.com",
  github: "https://github.com/Aman-techhub",
  linkedin: "https://www.linkedin.com/in/aman-kumar-chauhan-06b498335/",
  twitter: "https://x.com/aman_chauhan05",
  resume: "/resume.pdf",
  availableForWork: true,
  location: "India 🇮🇳",
  roles: [
    "Full-Stack Developer",
    "WebRTC & Real-time Dev",
    "Open Source Builder",
    "UI/UX Enthusiast",
    "Three.js Explorer",
  ],
};

export const NAV_LINKS = [
  { label: "Work",         href: "#projects" },
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Timeline",     href: "#timeline" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact",      href: "#contact" },
];

// ─── PROJECTS ─────────────────────────────────────────────
export const PROJECTS = [
  {
    id: "01",
    title: "Connectra",
    subtitle: "Real-Time Video Conferencing Platform",
    description:
      "A high-performance WebRTC video conferencing application enabling seamless real-time video, audio, and screen sharing. Built with Node.js and Socket.io signaling, featuring custom room creation, instant messaging, and responsive UI.",
    tags: ["WebRTC", "React", "Node.js", "Socket.io", "TailwindCSS"],
    color: "#7B5CFA",
    gradient: "from-violet-600/20 via-indigo-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/Connectra",
    live: "https://connectra-pi.vercel.app",
    image: "/projects/connectra.jpg",
    icon: "📹",
    featured: true,
    year: "2026",
  },
  {
    id: "02",
    title: "GupShup",
    subtitle: "Real-Time Messaging & Chat Application",
    description:
      "An intuitive instant chat application designed for close circles and quick communication. Features real-time message delivery powered by WebSockets, persistent chat channels, dynamic user status, and responsive mobile-first UI.",
    tags: ["JavaScript", "React", "Node.js", "Express", "Socket.io"],
    color: "#3B82F6",
    gradient: "from-blue-600/20 via-cyan-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/GupShup",
    live: "https://github.com/Aman-techhub/GupShup",
    image: "/projects/gupshup.jpg",
    icon: "💬",
    featured: true,
    year: "2026",
  },
  {
    id: "03",
    title: "AI Resume Builder",
    subtitle: "Smart & Interactive Resume Generator",
    description:
      "An intelligent web app that helps job seekers craft professional, ATS-optimized resumes. Features dynamic form sections, live preview rendering, auto-formatting, and intelligent text suggestions.",
    tags: ["React", "JavaScript", "Node.js", "TailwindCSS", "HTML5"],
    color: "#818CF8",
    gradient: "from-indigo-600/20 via-purple-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/Ai-resume-Builder",
    live: "https://github.com/Aman-techhub/Ai-resume-Builder",
    image: "/projects/ai-resume.jpg",
    icon: "📄",
    featured: true,
    year: "2026",
  },
  {
    id: "04",
    title: "3D Design & Scroll",
    subtitle: "Interactive 3D Background & Animation",
    description:
      "A modern interactive web experience combining WebGL rendering with smooth scroll animations. Demonstrates dynamic 3D camera controls, glowing particle effects, and responsive canvas sizing.",
    tags: ["Three.js", "JavaScript", "WebGL", "GSAP", "CSS3"],
    color: "#10B981",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/3D-design-Bg",
    live: "https://github.com/Aman-techhub/3D-design-Bg",
    image: "/projects/3d-design.jpg",
    icon: "🌌",
    featured: false,
    year: "2026",
  },
  {
    id: "05",
    title: "AssetFlow",
    subtitle: "Asset & Resource Management System",
    description:
      "A structured asset management tool built to simplify resource tracking, inventory flow, and financial monitoring with real-time state updates and analytical visualizations.",
    tags: ["TypeScript", "React", "Node.js", "REST APIs", "Chart.js"],
    color: "#F59E0B",
    gradient: "from-amber-600/20 via-orange-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/AssetFlow-",
    live: "https://github.com/Aman-techhub/AssetFlow-",
    image: "/projects/assetflow.jpg",
    icon: "📊",
    featured: false,
    year: "2026",
  },
  {
    id: "06",
    title: "ImageEditor.js",
    subtitle: "Canvas-Based Web Image Studio",
    description:
      "A client-side image processing application built on HTML5 Canvas. Supports real-time image filters, brightness/contrast adjustments, rotation, cropping, and instant image downloading.",
    tags: ["JavaScript", "HTML5 Canvas", "CSS3", "Web APIs"],
    color: "#EC4899",
    gradient: "from-pink-600/20 via-rose-600/10 to-transparent",
    github: "https://github.com/Aman-techhub/ImageEditor-js",
    live: "https://github.com/Aman-techhub/ImageEditor-js",
    image: "/projects/imageeditor.jpg",
    icon: "🎨",
    featured: false,
    year: "2026",
  },
];

// ─── SKILLS ───────────────────────────────────────────────
export const SKILLS = {
  "Frontend": [
    { name: "React / Next.js", level: 95, icon: "⚛️" },
    { name: "TypeScript",      level: 90, icon: "🔷" },
    { name: "GSAP / Motion",   level: 85, icon: "✨" },
    { name: "TailwindCSS",     level: 95, icon: "🎨" },
    { name: "HTML / CSS",      level: 98, icon: "🖥️" },
  ],
  "Backend": [
    { name: "MySQL",           level: 82, icon: "🐬" },
    { name: "SQL",             level: 85, icon: "📊" },
    { name: "MongoDB",         level: 80, icon: "🍃" },
    { name: "Node.js",         level: 88, icon: "🟢" },
    { name: "Express",         level: 86, icon: "🚂" },
    { name: "Power BI",        level: 75, icon: "📈" },
  ],
  "Creative": [
    { name: "Canvas / HTML5",  level: 80, icon: "🎨" },
    { name: "Photoshop",       level: 72, icon: "🖼️" },
    { name: "MS Word",         level: 90, icon: "📝" },
    { name: "MS Excel",        level: 88, icon: "📉" },
  ],
};

export const SKILL_NODES = [
  { name: "React",      color: "#61DAFB", size: 1.2 },
  { name: "Next.js",    color: "#FFFFFF", size: 1.1 },
  { name: "TypeScript", color: "#3178C6", size: 1.1 },
  { name: "Node.js",    color: "#339933", size: 1.0 },
  { name: "Express",    color: "#888888", size: 1.0 },
  { name: "MongoDB",    color: "#47A248", size: 0.9 },
  { name: "MySQL",      color: "#4479A1", size: 0.9 },
  { name: "GSAP",       color: "#88CE02", size: 0.9 },
  { name: "Tailwind",   color: "#06B6D4", size: 0.9 },
  { name: "SQL",        color: "#F29111", size: 0.8 },
  { name: "Power BI",   color: "#F2C811", size: 0.8 },
  { name: "Photoshop",  color: "#31A8FF", size: 0.75 },
  { name: "Canvas",     color: "#E44D26", size: 0.75 },
  { name: "Git",        color: "#F05032", size: 0.75 },
];

// ─── TIMELINE ─────────────────────────────────────────────
export const TIMELINE = [
  {
    year: "Present",
    type: "education",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Graduation (Pursuing)",
    description: "Specializing in Full-Stack Web Development, Data Structures & Algorithms, Systems Architecture, and Modern Web Engineering.",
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
    description: "Completed Secondary School CBSE examinations with an aggregate score of 95%.",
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
    description: "Built & open-sourced 8+ projects ranging from AI Resume Builder to 3D Canvas tools.",
    year: "2026",
    badge: "💻",
    color: "#F59E0B",
    stat: "8+ Repos",
  },
  {
    id: "gupshup-app",
    title: "GupShup Chat",
    subtitle: "Real-Time Messaging 💬",
    description: "Built full-stack instant chat system using Node.js & Socket.io.",
    year: "2026",
    badge: "💬",
    color: "#EC4899",
    stat: "Full-Stack",
  },
  {
    id: "canvas-3d",
    title: "Creative Web & Canvas",
    subtitle: "WebGL & 3D Shaders 🌌",
    description: "Created interactive 3D background scroll systems and browser image editing tools.",
    year: "2026",
    badge: "🎨",
    color: "#818CF8",
    stat: "Three.js",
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
