// ============================================================
// CASE STUDIES DATA — Aman Chauhan Portfolio (Phase 2)
// ============================================================

export interface ChallengeItem {
  title: string;
  problem: string;
  whyItMattered: string;
  solution: string;
  result: string;
}

export interface ApiEndpointItem {
  method: "GET" | "POST" | "PUT" | "DELETE" | "SOCKET";
  endpoint: string;
  description: string;
  authRequired: boolean;
  requestBody?: string;
  responseSample?: string;
}

export interface CaseStudyData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  icon: string;
  color: string;
  gradient: string;
  year: string;
  featured: boolean;
  github?: string;
  live?: string;

  // A. Project Overview
  overview: {
    problem: string;
    targetUsers: string;
    utility: string;
    myRole: string;
    status: string;
  };

  // B. Features & User Journey
  userJourney: {
    step: number;
    title: string;
    description: string;
  }[];
  implementedFeatures: {
    name: string;
    description: string;
  }[];
  plannedFeatures: string[];

  // C. Technology Stack
  techStack: {
    category: "Frontend" | "Backend" | "Database" | "Authentication" | "AI/ML" | "APIs & Services" | "Infrastructure";
    items: { name: string; rationale: string }[];
  }[];

  // D. System Architecture
  architecture: {
    nodes: { id: string; label: string; subtext: string; category: "client" | "api" | "auth" | "db" | "ai" | "service" }[];
    connections: { from: string; to: string; label: string }[];
    explanation: string;
  };

  backendDeployment?: {
    runtime: string;
    routes: string[];
    persistence: string;
    authentication: string;
    aiProvider: string;
    frontendConfig: string;
    deploymentPath: { label: string; detail: string; kind: "client" | "api" | "data" | "external" }[];
    renderUrl?: string;
  };

  // E. Challenges & Solutions
  challenges: ChallengeItem[];

  // F. API & Data Flow
  apiFlows: ApiEndpointItem[];

  // G. Engineering Trade-offs
  tradeoffs: {
    decision: string;
    rationale: string;
    alternativeConsidered: string;
    futureScaling: string;
  }[];
}

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  "interviewiq-ai": {
    id: "01",
    slug: "interviewiq-ai",
    title: "InterviewIQ.AI",
    subtitle: "Full-Stack AI Interview Preparation Application",
    tagline: "Empowering candidates with real-time AI mock interviews and technical feedback.",
    icon: "🧠",
    color: "#7B5CFA",
    gradient: "from-violet-600/20 via-indigo-600/10 to-transparent",
    year: "2026",
    featured: true,
    github: "https://github.com/Aman-techhub/InterviewAi",
    live: "https://interview-ai-eight-theta.vercel.app",

    overview: {
      problem:
        "Software engineering candidates struggle to practice realistic technical and behavioral interviews. Existing mock interview coaching is expensive, inflexible, and lacks instant detailed scoring on answer structure and accuracy.",
      targetUsers:
        "Computer science students, bootcamp graduates, and software engineers preparing for coding and system design interviews.",
      utility:
        "Provides dynamic AI-generated interview questions, analyzes user spoken/written responses in real time, and produces comprehensive rubric scores with actionable improvement tips.",
      myRole:
        "Lead Full-Stack Developer — Designed database schemas, built REST API endpoints in Express/Node.js, integrated LLM SDKs with custom prompt templates, and crafted the React candidate interface.",
      status: "Implemented Prototype & Functional Core Engine",
    },

    userJourney: [
      {
        step: 1,
        title: "Role & Topic Selection",
        description: "Candidate selects target job position (e.g. Full-Stack Engineer, Frontend Specialist) and difficulty level.",
      },
      {
        step: 2,
        title: "Interactive Interview Session",
        description: "AI interviewer prompts candidate with targeted questions while tracking answer duration and response context.",
      },
      {
        step: 3,
        title: "Answer Submission & Analysis",
        description: "Candidate submits response. Express API forwards payload to AI evaluation module for criteria assessment.",
      },
      {
        step: 4,
        title: "Detailed Feedback & Scorecard",
        description: "Candidate receives score breakdown across technical depth, clarity, and missing key concepts with suggested answers.",
      },
    ],

    implementedFeatures: [
      {
        name: "Role-Specific Interview Track Generator",
        description: "Generates tailored interview questions based on selected engineering domain and experience level.",
      },
      {
        name: "Real-Time AI Response Evaluator",
        description: "Evaluates submitted text answers against standard engineering rubrics using structured LLM prompts.",
      },
      {
        name: "Persistent Session Dashboard",
        description: "Stores historical mock interview scorecards and tracks candidate progress over time in MongoDB.",
      },
      {
        name: "JWT Authentication & User Profiles",
        description: "Secures candidate history and prevents unauthorized data access across session routes.",
      },
    ],
    plannedFeatures: [
      "Voice-to-Text audio streaming via WebSpeech API",
      "Live coding sandbox integration for real-time syntax execution",
      "Peer-to-peer mock interview matching mode",
    ],

    techStack: [
      {
        category: "Frontend",
        items: [
          { name: "React", rationale: "Declarative component-based UI ideal for multi-step interview state management." },
          { name: "Tailwind CSS", rationale: "Utility-first CSS framework ensuring responsive, dark-mode accessible UI design." },
        ],
      },
      {
        category: "Backend",
        items: [
          { name: "Node.js", rationale: "Non-blocking event loop ideal for asynchronous AI API request handling." },
          { name: "Express", rationale: "Lightweight routing framework providing clean REST API middleware pipelines." },
        ],
      },
      {
        category: "Database",
        items: [
          { name: "MongoDB", rationale: "Flexible document model perfect for storing variable JSON evaluation scorecards." },
        ],
      },
      {
        category: "Authentication",
        items: [
          { name: "JWT (JSON Web Tokens)", rationale: "Stateless token authentication for secure client-server sessions." },
        ],
      },
      {
        category: "AI/ML",
        items: [
          { name: "Generative AI API SDK", rationale: "Powers automated question generation and candidate answer rubric evaluation." },
        ],
      },
      {
        category: "Infrastructure",
        items: [
          { name: "Vercel / Node Hosting", rationale: "Provides low-latency deployment for client and API instances." },
        ],
      },
    ],

    architecture: {
      explanation:
        "The application follows a classic client-server multi-tier architecture. The React single-page app communicates via HTTPS REST requests. The Express backend uses authentication middleware before invoking controller logic that interacts with MongoDB for persistence and external AI API providers for evaluation.",
      nodes: [
        { id: "client", label: "React Frontend Client", subtext: "Candidate UI & Session State", category: "client" },
        { id: "auth", label: "JWT Auth Middleware", subtext: "Token verification & protection", category: "auth" },
        { id: "api", label: "Express API Controller", subtext: "Interview session logic", category: "api" },
        { id: "db", label: "MongoDB Database", subtext: "User profiles & Scorecard documents", category: "db" },
        { id: "ai", label: "Generative AI SDK", subtext: "Prompt execution & score evaluation", category: "ai" },
      ],
      connections: [
        { from: "client", to: "auth", label: "1. HTTP Request + Bearer Token" },
        { from: "auth", to: "api", label: "2. Authorized Context" },
        { from: "api", to: "ai", label: "3. Evaluate Candidate Response" },
        { from: "ai", to: "api", label: "4. Return Structured Evaluation" },
        { from: "api", to: "db", label: "5. Save Scorecard Document" },
        { from: "api", to: "client", label: "6. Return Scorecard JSON to Client" },
      ],
    },

    backendDeployment: {
      runtime: "Node.js + Express 5",
      routes: ["/api/auth", "/api/interview"],
      persistence: "Mongoose connects to MongoDB through MONGO_URI. Interview reports, users, and blacklisted tokens use dedicated models.",
      authentication: "Auth routes issue an httpOnly cookie. Protected routes check the cookie, reject blacklisted tokens, and verify JWT_SECRET before attaching the decoded user to the request.",
      aiProvider: "The backend AI service uses the Groq SDK to generate interview reports and resume output.",
      frontendConfig: "The Vite frontend reads VITE_API_URL, appends /api, and sends requests with credentials enabled. Vercel also rewrites /api/* requests to the Render service.",
      deploymentPath: [
        { label: "Browser", detail: "Vite frontend on Vercel", kind: "client" },
        { label: "Express API", detail: "Render service", kind: "api" },
        { label: "MongoDB", detail: "MONGO_URI connection", kind: "data" },
        { label: "Groq API", detail: "External AI provider", kind: "external" },
      ],
      renderUrl: "https://interviewai-icn6.onrender.com",
    },

    challenges: [
      {
        title: "Structuring AI API Responses consistently",
        problem: "Raw AI text responses frequently varied in format, causing JSON parsing exceptions on the frontend.",
        whyItMattered: "Unstructured output broke scorecard rendering and caused random blank application states.",
        solution: "Implemented strict JSON schema prompt constraints along with server-side validation and fallback parser routines.",
        result: "Eliminated JSON parsing crashes and guaranteed consistent feedback card structures for candidates.",
      },
      {
        title: "Session State Persistence Across Component Unmounts",
        problem: "Navigating between interview steps refreshed state, risking loss of active question progress.",
        whyItMattered: "Losing current candidate answers mid-interview degraded user trust and session flow.",
        solution: "Centralized interview state in local session storage with reactive context synchronizers.",
        result: "Candidates can navigate tabs or refresh without losing active interview progress.",
      },
    ],

    apiFlows: [
      {
        method: "POST",
        endpoint: "/api/interview/start",
        description: "Initializes a new interview session and fetches generated role questions.",
        authRequired: true,
        requestBody: '{\n  "role": "Full-Stack Engineer",\n  "experience": "Entry Level"\n}',
        responseSample: '{\n  "sessionId": "session_98231",\n  "questions": [\n    {\n      "id": "q1",\n      "text": "Explain the difference between SQL and NoSQL databases and when you would choose each."\n    }\n  ]\n}',
      },
      {
        method: "POST",
        endpoint: "/api/interview/evaluate",
        description: "Submits candidate answer for AI rubric evaluation and score calculation.",
        authRequired: true,
        requestBody: '{\n  "sessionId": "session_98231",\n  "questionId": "q1",\n  "answerText": "SQL is relational with fixed schema..."\n}',
        responseSample: '{\n  "score": 85,\n  "strengths": ["Clear schema explanation", "Good use cases"],\n  "improvements": ["Mention ACID compliance"],\n  "modelAnswer": "SQL databases use structured tables..."\n}',
      },
    ],

    tradeoffs: [
      {
        decision: "Monolithic Express API over Microservices",
        rationale: "Fast development iteration and low complexity for Phase 1 scope.",
        alternativeConsidered: "Decoupled Serverless functions for question generation vs evaluation.",
        futureScaling: "As traffic grows, evaluation tasks can be moved to an asynchronous worker queue (e.g. BullMQ + Redis).",
      },
      {
        decision: "REST APIs over GraphQL",
        rationale: "Predictable endpoints with minimal data overhead for interview multi-step workflow.",
        alternativeConsidered: "GraphQL query interface.",
        futureScaling: "REST endpoints remain easy to cache and test independently.",
      },
    ],
  },

  "resume-xpert": {
    id: "02",
    slug: "resume-xpert",
    title: "Resume Xpert",
    subtitle: "AI-Powered Resume Builder & Formatter",
    tagline: "Empowering job seekers to build ATS-optimized software engineering resumes effortlessly.",
    icon: "📄",
    color: "#3B82F6",
    gradient: "from-blue-600/20 via-cyan-600/10 to-transparent",
    year: "2026",
    featured: true,
    github: "https://github.com/Aman-techhub/Ai-resume-Builder",

    overview: {
      problem:
        "Job candidates spend hours formatting resumes manually in generic word processors, producing PDFs that fail automated Applicant Tracking Systems (ATS) due to invalid column structures and missing keywords.",
      targetUsers:
        "Students, entry-level engineers, and tech professionals looking to format clean, recruiter-approved ATS resumes.",
      utility:
        "Provides a real-time dual-pane editor with live rendering, ATS keyword suggestions, modular section toggles, and instant clean PDF downloading.",
      myRole:
        "Creator & Frontend Architect — Designed dynamic form state systems, built live preview canvas renderers, and implemented client-side PDF export functionality.",
      status: "Shipped & Public Repository",
    },

    userJourney: [
      {
        step: 1,
        title: "Profile & Section Input",
        description: "User inputs contact info, work experience, projects, skills, and education into dynamic form fields.",
      },
      {
        step: 2,
        title: "Live Preview Rendering",
        description: "The live preview engine instantly updates the visual resume layout without page reloads.",
      },
      {
        step: 3,
        title: "ATS Optimization Check",
        description: "User reviews formatting alignment, section spacing, and technical keyword density.",
      },
      {
        step: 4,
        title: "Instant Export",
        description: "User exports high-resolution, print-ready ATS compliant PDF document with a single click.",
      },
    ],

    implementedFeatures: [
      {
        name: "Dual-Pane Live Preview Editor",
        description: "Synchronizes form input changes with a pixel-accurate visual document preview instantly.",
      },
      {
        name: "Dynamic Section Builder",
        description: "Allows candidates to add, remove, and reorder custom projects, skills, and experience items.",
      },
      {
        name: "Client-Side PDF Document Exporter",
        description: "Generates high-definition PDF files natively in the browser without server roundtrips.",
      },
      {
        name: "Local Storage State Persistence",
        description: "Auto-saves draft progress locally so users never lose entered data when closing the tab.",
      },
    ],
    plannedFeatures: [
      "AI summary bullet points auto-generator",
      "Multi-template style toggle (Classic, Modern, Minimal)",
      "ATS keyword comparison tool against job descriptions",
    ],

    techStack: [
      {
        category: "Frontend",
        items: [
          { name: "React", rationale: "Powers reactive dual-pane state synchronization between form and preview canvas." },
          { name: "Tailwind CSS", rationale: "Provides precise print-oriented styles and clean modern UI elements." },
          { name: "JavaScript (ES6+)", rationale: "Drives complex state manipulation and dynamic array management." },
        ],
      },
      {
        category: "APIs & Services",
        items: [
          { name: "HTML-to-PDF Renderer", rationale: "Converts client DOM elements into high-resolution downloadable PDF files." },
        ],
      },
      {
        category: "Infrastructure",
        items: [
          { name: "GitHub / Vercel", rationale: "Ensures instant static hosting and version controlled releases." },
        ],
      },
    ],

    architecture: {
      explanation:
        "Resume Xpert operates primarily as a client-side reactive web application. User input flows through a centralized React state object. Changes trigger immediate DOM re-renders in the preview canvas. When exporting, the document renderer converts preview nodes directly into a downloadable PDF.",
      nodes: [
        { id: "input", label: "Dynamic Form Input", subtext: "User entry fields", category: "client" },
        { id: "state", label: "Centralized Form State", subtext: "React State & LocalStorage", category: "auth" },
        { id: "preview", label: "Live Preview Canvas", subtext: "ATS HTML layout", category: "api" },
        { id: "export", label: "PDF Compiler Module", subtext: "Client DOM to PDF converter", category: "service" },
      ],
      connections: [
        { from: "input", to: "state", label: "1. Input Change Event" },
        { from: "state", to: "preview", label: "2. Reactive Re-render" },
        { from: "state", to: "state", label: "3. Auto-save LocalStorage" },
        { from: "preview", to: "export", label: "4. Trigger PDF Generation" },
      ],
    },

    challenges: [
      {
        title: "Preventing Page Overflow in Client PDF Export",
        problem: "Custom user content lengths often broke PDF page boundaries unexpectedly during export.",
        whyItMattered: "Split headers and awkward page breaks made exported resumes look un-professional to recruiters.",
        solution: "Configured print CSS media queries, strict page-break rule definitions, and line-height constraints.",
        result: "Clean multi-page breaks and consistent single-page alignment across all modern browsers.",
      },
      {
        title: "Performance during rapid keypress updates",
        problem: "Re-rendering complex multi-section preview nodes on every keystroke led to slight typing lag.",
        whyItMattered: "Sluggish typing input ruined the real-time editing experience.",
        solution: "Implemented debounced state updating for preview canvas while keeping input inputs controlled.",
        result: "Butter-smooth typing response with instant visual feedback.",
      },
    ],

    apiFlows: [
      {
        method: "GET",
        endpoint: "Client Local Storage ('resume_draft_v1')",
        description: "Loads saved draft state from local browser storage on initial app mount.",
        authRequired: false,
        responseSample: '{\n  "personalInfo": { "name": "Aman Chauhan" },\n  "projects": [{ "title": "Resume Xpert" }]\n}',
      },
    ],

    tradeoffs: [
      {
        decision: "Client-Side Processing vs Server-Side PDF Rendering",
        rationale: "Instant export speed with zero server computing cost or privacy leak risk.",
        alternativeConsidered: "Puppeteer server-side headless browser PDF rendering.",
        futureScaling: "Server-side rendering could be added for advanced SVG graphics if needed.",
      },
    ],
  },

  "connectra": {
    id: "03",
    slug: "connectra",
    title: "Connectra",
    subtitle: "Real-Time WebRTC Video Conferencing Platform",
    tagline: "High-performance peer-to-peer real-time video, audio, and screen sharing.",
    icon: "📹",
    color: "#10B981",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    year: "2026",
    featured: true,
    github: "https://github.com/Aman-techhub/Connectra",
    live: "https://connectra-pi.vercel.app",

    overview: {
      problem:
        "Building low-latency real-time video communications requires complex WebRTC peer connection handshakes, ICE candidate exchanges, and signaling coordination.",
      targetUsers:
        "Remote teams, students, and developers needing instant browser-based video meetings without plugin downloads.",
      utility:
        "Enables instant room creation, WebRTC video/audio streaming, screen sharing, and live text chat in a responsive modern web UI.",
      myRole:
        "Full-Stack WebRTC Engineer — Implemented Socket.io signaling protocols, WebRTC media stream handling, room management logic, and responsive video grid layout.",
      status: "Deployed Live on Vercel",
    },

    userJourney: [
      {
        step: 1,
        title: "Room Creation or Joining",
        description: "User creates a custom room ID or enters an existing room link.",
      },
      {
        step: 2,
        title: "Media Permission & Preview",
        description: "Browser requests camera/microphone permissions and initializes local media stream preview.",
      },
      {
        step: 3,
        title: "WebRTC Signaling Handshake",
        description: "Socket.io server relays WebRTC offer/answer SDPs and ICE candidates between peers.",
      },
      {
        step: 4,
        title: "Live Peer Video Conference",
        description: "Peers establish direct media streaming with screen share controls and live text chat.",
      },
    ],

    implementedFeatures: [
      {
        name: "Peer-to-Peer Video & Audio Streaming",
        description: "Direct WebRTC media connection between active room participants.",
      },
      {
        name: "Socket.io Real-Time Signaling Server",
        description: "Coordinates room membership events and WebRTC SDP/ICE candidate exchange.",
      },
      {
        name: "Screen Sharing Capability",
        description: "Allows participants to stream system desktop or specific window feeds.",
      },
      {
        name: "In-Room Instant Text Chat",
        description: "Low-latency message exchange via active WebSocket channel.",
      },
    ],
    plannedFeatures: [
      "Selective Forwarding Unit (SFU) backend for multi-participant mesh optimization",
      "Meeting recording to local file",
      "Virtual background blurring",
    ],

    techStack: [
      {
        category: "Frontend",
        items: [
          { name: "React", rationale: "Manages active video grid layouts and media toggle states." },
          { name: "Tailwind CSS", rationale: "Styles video grid tiles and responsive meeting control bar." },
        ],
      },
      {
        category: "Backend",
        items: [
          { name: "Node.js & Express", rationale: "Serves signaling endpoint and static application assets." },
          { name: "Socket.io", rationale: "Provides low-latency bi-directional WebSocket event channels for WebRTC signaling." },
        ],
      },
      {
        category: "APIs & Services",
        items: [
          { name: "WebRTC API", rationale: "Native browser protocol for peer-to-peer real-time media exchange." },
        ],
      },
      {
        category: "Infrastructure",
        items: [
          { name: "Vercel", rationale: "Deploys static frontend and API server instance." },
        ],
      },
    ],

    architecture: {
      explanation:
        "Connectra utilizes a hybrid signaling architecture. The Node.js/Socket.io signaling server manages room join handshakes and exchanges SDP offer/answer objects and ICE candidates. Once signaling is complete, video and audio streams flow directly peer-to-peer via WebRTC RTCPeerConnection.",
      nodes: [
        { id: "peerA", label: "Peer A (React Client)", subtext: "Local Media Stream", category: "client" },
        { id: "signal", label: "Socket.io Signaling Server", subtext: "Node.js WebSocket Hub", category: "api" },
        { id: "peerB", label: "Peer B (React Client)", subtext: "Remote Media Stream", category: "client" },
      ],
      connections: [
        { from: "peerA", to: "signal", label: "1. Join Room & Send Offer SDP" },
        { from: "signal", to: "peerB", label: "2. Relay Offer SDP to Peer B" },
        { from: "peerB", to: "signal", label: "3. Return Answer SDP & ICE Candidates" },
        { from: "signal", to: "peerA", label: "4. Relay Answer SDP to Peer A" },
        { from: "peerA", to: "peerB", label: "5. Direct WebRTC P2P Media Connection Stream" },
      ],
    },

    challenges: [
      {
        title: "Handling Network Reconnections & Disconnects",
        problem: "Peers closing tabs or losing Wi-Fi connections left orphan video tiles on remaining clients.",
        whyItMattered: "Frozen media tiles confused meeting participants.",
        solution: "Added Socket.io disconnect event listeners that trigger immediate WebRTC connection cleanup and DOM tile removal.",
        result: "Clean video grid updates when participants leave or rejoin.",
      },
      {
        title: "Cross-Browser Camera Permission Handling",
        problem: "Different browsers threw varied media permission errors if camera or mic hardware was busy.",
        whyItMattered: "Uncaught permission errors caused blank video canvases without user feedback.",
        solution: "Wrapped media stream initialization in comprehensive try-catch blocks with user-friendly permission error modals.",
        result: "Clear user guidance when audio or video access is denied.",
      },
    ],

    apiFlows: [
      {
        method: "SOCKET",
        endpoint: "ws://server/socket.io/?room=room_123",
        description: "WebSocket connection for room signaling events.",
        authRequired: false,
        requestBody: 'socket.emit("join-room", { roomId: "room_123", userId: "user_456" })',
        responseSample: 'socket.on("user-connected", { userId: "user_789" })',
      },
    ],

    tradeoffs: [
      {
        decision: "Full Peer-to-Peer Mesh Architecture",
        rationale: "Zero media server operational costs and maximum privacy for small meetings.",
        alternativeConsidered: "SFU (Selective Forwarding Unit) media server like Janus or Mediasoup.",
        futureScaling: "SFU server architecture can be integrated for large 10+ participant calls.",
      },
    ],
  },

  "gupshup": {
    id: "04",
    slug: "gupshup",
    title: "GupShup",
    subtitle: "Real-Time Messaging & Chat Application",
    tagline: "Intuitive instant messaging chat platform built with WebSockets.",
    icon: "💬",
    color: "#EC4899",
    gradient: "from-pink-600/20 via-rose-600/10 to-transparent",
    year: "2026",
    featured: false,
    github: "https://github.com/Aman-techhub/GupShup",

    overview: {
      problem: "Traditional chat platforms can be bloated with unnecessary complexity for quick messaging.",
      targetUsers: "Friends, small study groups, and team channels needing instant web messaging.",
      utility: "Provides instant room messaging, user status presence, and responsive chat UI.",
      myRole: "Full-Stack Developer — Built Socket.io event layer, message broadcasting, and React chat UI.",
      status: "Public GitHub Repository",
    },

    userJourney: [
      { step: 1, title: "Username & Channel Choice", description: "User enters nickname and joins a active chat room." },
      { step: 2, title: "Real-Time Message Broadcast", description: "Messages sent are broadcast instantly via WebSockets to all room members." },
    ],

    implementedFeatures: [
      { name: "Sub-millisecond WebSocket Messaging", description: "Instant message dispatch powered by Socket.io." },
      { name: "Active User Status", description: "Shows real-time list of active room participants." },
    ],
    plannedFeatures: ["Database message history persistence", "File attachment sharing"],

    techStack: [
      { category: "Frontend", items: [{ name: "React", rationale: "Renders reactive chat timeline." }] },
      { category: "Backend", items: [{ name: "Node.js & Socket.io", rationale: "Powers real-time message event loop." }] },
    ],

    architecture: {
      explanation: "Client connects via Socket.io to Node.js server. Messages sent by any peer are broadcast to all connected sockets in the room.",
      nodes: [
        { id: "client1", label: "Chat Client 1", subtext: "React UI", category: "client" },
        { id: "server", label: "Socket.io Server", subtext: "Node.js Hub", category: "api" },
        { id: "client2", label: "Chat Client 2", subtext: "React UI", category: "client" },
      ],
      connections: [
        { from: "client1", to: "server", label: "1. Send Message Event" },
        { from: "server", to: "client2", label: "2. Broadcast Message to Room" },
      ],
    },

    challenges: [
      {
        title: "Duplicate Message Rendering on React Re-renders",
        problem: "Multiple socket listener subscriptions created duplicate chat entries.",
        whyItMattered: "Chat timeline showed identical messages twice.",
        solution: "Cleaned up socket event subscriptions inside React useEffect return handlers.",
        result: "Single, clean message log.",
      },
    ],

    apiFlows: [
      { method: "SOCKET", endpoint: "chat-message", description: "Broadcasts message to active room", authRequired: false },
    ],

    tradeoffs: [
      { decision: "In-Memory Chat State", rationale: "Simple fast prototyping.", alternativeConsidered: "MongoDB persistence", futureScaling: "Add Redis or Mongo database." },
    ],
  },

  "assetflow": {
    id: "05",
    slug: "assetflow",
    title: "AssetFlow",
    subtitle: "Asset & Resource Management System",
    tagline: "Structured resource management tool for inventory flow and financial monitoring.",
    icon: "📊",
    color: "#F59E0B",
    gradient: "from-amber-600/20 via-orange-600/10 to-transparent",
    year: "2026",
    featured: false,
    github: "https://github.com/Aman-techhub/AssetFlow-",

    overview: {
      problem: "Small businesses struggle to track equipment inventory and financial values cleanly.",
      targetUsers: "Resource managers, project leads, and inventory coordinators.",
      utility: "Tracks asset states, visualizes values, and provides analytical reporting.",
      myRole: "Full-Stack Engineer — Built TypeScript models, data visualization components, and REST services.",
      status: "Public GitHub Repository",
    },

    userJourney: [
      { step: 1, title: "Asset Logging", description: "Input hardware or inventory asset details and values." },
      { step: 2, title: "Analytics Overview", description: "Review dynamic balance metrics and chart visualizations." },
    ],

    implementedFeatures: [
      { name: "TypeScript Type Safety", description: "Enforces strict type interfaces across asset schemas." },
      { name: "Interactive Visual Analytics", description: "Chart visualizations of resource allocation." },
    ],
    plannedFeatures: ["CSV export tool", "Role-based permission roles"],

    techStack: [
      { category: "Frontend", items: [{ name: "TypeScript & React", rationale: "Type safe UI development." }] },
      { category: "Backend", items: [{ name: "Node.js", rationale: "REST data services." }] },
    ],

    architecture: {
      explanation: "TypeScript React frontend consumes Node REST services to query and update inventory record states.",
      nodes: [
        { id: "ui", label: "TypeScript React UI", subtext: "Inventory Dashboard", category: "client" },
        { id: "api", label: "Node.js REST API", subtext: "Asset Services", category: "api" },
      ],
      connections: [
        { from: "ui", to: "api", label: "1. Query Assets" },
        { from: "api", to: "ui", label: "2. Return Asset Records JSON" },
      ],
    },

    challenges: [
      {
        title: "Managing Complex Nested Inventory State",
        problem: "Updating nested item properties caused state mutation bugs.",
        whyItMattered: "UI metrics displayed outdated asset counts.",
        solution: "Utilized immutable update patterns with TypeScript strict type guards.",
        result: "Accurate real-time metric cards.",
      },
    ],

    apiFlows: [
      { method: "GET", endpoint: "/api/assets", description: "Returns list of tracked assets", authRequired: false },
    ],

    tradeoffs: [
      { decision: "Client-side filtering", rationale: "Fast instant searching.", alternativeConsidered: "Server-side SQL search", futureScaling: "Add SQL database index." },
    ],
  },

  "3d-design-bg": {
    id: "06",
    slug: "3d-design-bg",
    title: "3D Design & Scroll",
    subtitle: "Interactive 3D Background & Animation",
    tagline: "Immersive WebGL experience combining 3D rendering with scroll animations.",
    icon: "🌌",
    color: "#818CF8",
    gradient: "from-indigo-600/20 via-purple-600/10 to-transparent",
    year: "2026",
    featured: false,
    github: "https://github.com/Aman-techhub/3D-design-Bg",

    overview: {
      problem: "Static web pages can lack visual depth and interactive engagement.",
      targetUsers: "Creative web visitors and digital art enthusiasts.",
      utility: "Demonstrates 3D WebGL particle rendering synchronized with page scroll position.",
      myRole: "Creative Technologist — Built Three.js particle system and GSAP scroll triggers.",
      status: "Public GitHub Repository",
    },

    userJourney: [
      { step: 1, title: "Interactive Canvas Landing", description: "User enters page and moves cursor to interact with 3D camera." },
      { step: 2, title: "Scroll Driven Motion", description: "Scrolling transforms 3D particle positions smoothly." },
    ],

    implementedFeatures: [
      { name: "Three.js Particle Canvas", description: "Renders thousands of dynamic WebGL points." },
      { name: "GSAP Scroll Sync", description: "Maps scroll depth to 3D camera rotation and zoom." },
    ],
    plannedFeatures: ["Custom shader GLSL effects", "Audio-reactive particle pulse"],

    techStack: [
      { category: "Frontend", items: [{ name: "Three.js & WebGL", rationale: "High performance 3D GPU graphics rendering." }, { name: "GSAP", rationale: "Smooth animation timelines." }] },
    ],

    architecture: {
      explanation: "React canvas element hosts Three.js render loop. Browser window scroll events update camera coordinates.",
      nodes: [
        { id: "scroll", label: "Scroll Event Listener", subtext: "GSAP Trigger", category: "client" },
        { id: "three", label: "Three.js Scene Loop", subtext: "WebGL GPU Render", category: "api" },
      ],
      connections: [
        { from: "scroll", to: "three", label: "Update Camera Coordinates" },
      ],
    },

    challenges: [
      {
        title: "Optimizing WebGL Frame Rates on Mobile Devices",
        problem: "Heavy particle counts caused frame drops on low-end smartphones.",
        whyItMattered: "Janky scrolling degraded mobile user experience.",
        solution: "Dynamically scaled particle count based on window device pixel ratio.",
        result: "Smooth 60 FPS performance across desktop and mobile devices.",
      },
    ],

    apiFlows: [
      { method: "GET", endpoint: "Client WebGL Canvas", description: "Executes RequestAnimationFrame loop", authRequired: false },
    ],

    tradeoffs: [
      { decision: "Canvas background overlay", rationale: "Striking visual aesthetic.", alternativeConsidered: "Static video background", futureScaling: "Lower memory footprint." },
    ],
  },
};
