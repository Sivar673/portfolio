export type ProjectTag = "AI/Agents" | "Robotics" | "Data" | "Web";

export const PROJECT_TAGS: ("All" | ProjectTag)[] = [
  "All",
  "AI/Agents",
  "Robotics",
  "Data",
  "Web",
];

export interface ProjectLink {
  github?: string;
  demo?: string;
  note?: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

/** One layer of a system diagram, drawn as `nodes` squares (default 1). */
export interface ArchitectureStage {
  label: string;
  detail: string;
  nodes?: number;
}

export interface Project {
  slug: string;
  /** Short module code. Falls back to SYS-01, SYS-02… by position. */
  codeId?: string;
  /** Short category used in module headers. Falls back to the first tag. */
  domain?: string;
  /** Headline numbers. Cards fall back to `highlight` when omitted. */
  metrics?: ProjectMetric[];
  /** Ordered system layers. The diagram is hidden when omitted. */
  architecture?: ArchitectureStage[];
  title: string;
  oneLiner: string;
  date: string;
  status?: "In Progress" | "Complete" | "Live" | "Internal";
  tags: ProjectTag[];
  highlight: string;
  problem: string;
  built: string[];
  impact: string[];
  stack: string[];
  links: ProjectLink;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export const siteConfig = {
  name: "Rithish Sivakumar",
  initials: "RS",
  tagline: "CS + Stats student building AI agents and tools",
  subheadline:
    "Applied AI & Modeling Intern at SAS and B.S. Computer Science & Statistics student at UNC Chapel Hill ('28). Focused on autonomous agent infrastructure, LLM security, and edge/physical AI systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rithishsivakumar.vercel.app",
  email: "sivar@ad.unc.edu",
  githubUsername: "Sivar673",
  githubUrl: "https://github.com/Sivar673",
  linkedinUrl: "https://linkedin.com/in/rithishsivakumar",
  resumePath: "/resume.pdf",
  location: "Chapel Hill, NC",
  availability: "Open to SWE, Applied AI & AI Security roles",
  greeting: "Hi, I'm Rithish.",
  intro: "I build AI agents, and the guardrails that keep them in check.",
  introDetail:
    "I study CS and Stats at UNC Chapel Hill and work as an Applied AI intern at SAS, where I attack our own AI agents to find what breaks. The rest of my time goes to Jarvis, my personal assistant, and to training.",
  currently: [
    "red-teaming AI agents at SAS",
    "teaching Jarvis to ask before it acts",
    "training for Men's Physique",
    "studying CS + Stats at UNC",
  ],
  timeZone: "America/New_York",
  education: {
    school: "University of North Carolina at Chapel Hill",
    degree: "B.S. in Computer Science & Statistics",
    graduation: "Expected May 2028",
    coursework: [
      "Machine Learning",
      "Data Structures & Algorithms",
      "Linear Algebra",
      "Probability & Random Variables",
    ],
  },
} as const;

export const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutContent = {
  heading: "Engineering rigor across AI agents, backend systems, and edge hardware.",
  paragraphs: [
    "I'm a Computer Science and Statistics undergraduate at UNC Chapel Hill (May 2028) working year-round as an Applied AI and Modeling Intern at SAS. My work sits at the intersection of backend infrastructure, automated LLM security, and applied machine learning—building red-teaming harnesses in CI/CD pipelines and internal platforms that help teams ship AI agents safely.",
    "Previously, I spent a summer in Frankfurt at AATEK GmbH building offline natural-language orchestration and ROS/C++ vision pipelines for laboratory robotics, supported faculty and staff as an IT Technician at the UNC School of Medicine, and founded the Digital Empowerment Club to build production websites for local nonprofits. Outside of engineering, I compete in Men's Physique and build data tools around strength and hypertrophy analytics.",
  ],
};

export const experience: ExperienceItem[] = [
  {
    role: "Applied AI & Modeling Intern",
    organization: "SAS",
    location: "Cary, NC",
    period: "May 2026 – Present",
    summary:
      "Retained year-round to build enterprise LLM red-teaming infrastructure and own Astro, the team's internal AI agent onboarding platform.",
    highlights: [
      "Engineered an in-house CI/CD red-teaming framework testing OWASP Top 10 LLM risks across 10 reusable multi-turn and agent-to-agent attack strategies, uncovering 15 vulnerabilities across two production agents (including indirect prompt injection hidden in database metadata).",
      "Reduced new-agent security onboarding from ~5 hours of custom code to a single YAML config, returning 0–100 risk scores and redacted step-by-step repro reports in under 3 minutes per scan.",
      "Owned Astro (React, TypeScript, Node.js), remodeling its data schema and automating agent-card creation (~10 min to ~3 min), accelerating project onboarding by 50% and team data access by 30%.",
    ],
    stack: ["Python", "LiteLLM", "Docker", "CI/CD", "TypeScript", "React", "Node.js"],
  },
  {
    role: "IT Technician",
    organization: "UNC School of Medicine",
    location: "Chapel Hill, NC",
    period: "Aug 2025 – May 2026",
    summary:
      "Provided technical support and root-cause diagnostics across clinical and academic environments.",
    highlights: [
      "Delivered remote and on-site technical support to 200+ users per semester across hardware, networking, and enterprise software.",
      "Diagnosed 50+ complex system errors and authored structured error-tracing reports to accelerate resolution by senior engineering teams.",
    ],
    stack: ["Systems Diagnostics", "Networking", "Enterprise IT", "Documentation"],
  },
  {
    role: "Software Engineer Intern",
    organization: "AATEK GmbH",
    location: "Frankfurt, Germany",
    period: "May 2025 – Aug 2025",
    summary:
      "Built offline AI orchestration and computer vision pipelines for laboratory automation robotics.",
    highlights: [
      "Delivered an offline AI orchestration system enabling natural-language control of 15+ robotic lab functions; led live technical demos and architecture walkthroughs for 100+ industry professionals at Automatica 2025.",
      "Developed an autonomous C++/ROS multi-robot synchronization framework pairing a real-time CNN computer vision pipeline (92% inference accuracy) with agentic workflows.",
      "Designed low-latency edge-computing infrastructure using Whisper, Ollama, quantized LLMs, and Prometheus telemetry to monitor multi-agent state and system health.",
    ],
    stack: ["C++", "ROS", "Python", "PyTorch", "OpenCV", "Ollama", "Whisper", "Prometheus"],
  },
  {
    role: "Founder & President",
    organization: "Digital Empowerment Club",
    location: "Cary, NC",
    period: "Oct 2024 – May 2025",
    summary:
      "Founded a student engineering organization designing and shipping production web platforms for local nonprofits.",
    highlights: [
      "Served as client-facing lead for 4 nonprofit Next.js/React builds, shipping MVPs in under 14 days via Atomic Design and driving a 2.5x traffic increase through programmatic SEO.",
      "Led 6 hands-on workshops for 30+ student developers while enforcing code reviews, headless CMS integrations, and automated CI/CD standards across concurrent projects.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CI/CD", "Headless CMS"],
  },
];

export const projects: Project[] = [
  {
    slug: "sas-red-teaming-agent",
    domain: "AI Security",
    metrics: [
      { value: "15", label: "vulnerabilities caught" },
      { value: "<3 min", label: "per CI scan" },
      { value: "10", label: "attack strategies" },
    ],
    architecture: [
      { label: "YAML config", detail: "One declarative file per agent" },
      { label: "Red-team engine", detail: "Python, LiteLLM, Docker" },
      { label: "Attack strategies", detail: "Multi-turn and agent-to-agent", nodes: 10 },
      { label: "Target agents", detail: "Probed for OWASP LLM risks", nodes: 2 },
      { label: "Release gate", detail: "0–100 risk score, redacted trace" },
    ],
    title: "SAS Red-Teaming Agent",
    oneLiner:
      "Multi-subagent LLM red-teaming harness integrated into ML-Ops CI/CD pipelines to block unsafe agent releases.",
    date: "May 2026 – Present",
    status: "Internal",
    tags: ["AI/Agents"],
    highlight: "15 vulnerabilities caught • <3 min CI scans",
    problem:
      "Off-the-shelf open-source LLM scanners missed multi-agent and sub-agent failure modes, while writing custom adversarial evaluation scripts took ~5 hours per new enterprise agent—creating a security bottleneck before production deployments.",
    built: [
      "Designed a modular multi-subagent red-teaming engine in Python using LiteLLM and Docker that probes target agents against OWASP Top 10 LLM risks including indirect prompt injection and sensitive data leakage.",
      "Packaged 10 reusable adversarial strategies—covering multi-turn social engineering and agent-to-agent attack chains—driven entirely by a single declarative YAML configuration file.",
      "Integrated the harness directly into ML-Ops CI/CD pipelines as a release gate outputting a 0–100 risk score and secret-redacted reproduction traces.",
    ],
    impact: [
      "Uncovered 15 real security vulnerabilities across two internal production agents, including hidden prompt-injection instructions planted in database metadata that leaked a system prompt.",
      "Cut new-agent security onboarding from ~5 hours of bespoke test code to a single YAML config.",
      "Completed automated adversarial scans with reproducible fix evidence in under 3 minutes per pipeline run.",
    ],
    stack: ["Python", "LiteLLM", "Docker", "CI/CD", "YAML", "OWASP LLM Top 10"],
    links: {
      note: "Proprietary internal system built at SAS (architecture details available on request).",
    },
  },
  {
    slug: "jarvis",
    domain: "Agent Safety",
    metrics: [
      { value: "46", label: "tools behind one broker" },
      { value: "900", label: "automated tests" },
      { value: "163 µs", label: "audit write, from 21 ms" },
    ],
    architecture: [
      { label: "You", detail: "Voice, desktop, phone, or watch", nodes: 4 },
      { label: "Model router", detail: "Local or hosted, with failover" },
      { label: "Permission broker", detail: "Checks every call before it runs" },
      { label: "Your approval", detail: "Only when the policy says to ask" },
      { label: "Audit log", detail: "Hash-chained and tamper-evident" },
    ],
    title: "Jarvis",
    oneLiner:
      "A personal AI assistant that runs on my own machine, answers to its name, and asks before it touches anything.",
    date: "Aug 2026 – Present",
    status: "In Progress",
    tags: ["AI/Agents", "Web"],
    highlight: "46 tools behind one broker • Voice, phone and watch",
    problem:
      "An assistant that can really use your computer can also delete your files, leak your keys, or be talked into things by a web page it reads. Most agent tools trust the model and hope for the best.",
    built: [
      "Built one permission broker that every tool call must pass: a kill switch, self-protection, credential deny rules, folder containment, per-tool tiers, and a trust boundary for content it has read.",
      "Gave it real reach through 46 tools across files, apps, windows, the clipboard, the shell, scheduled tasks, external MCP servers, and early GUI control.",
      "Added a voice loop with a wake word, follow-up conversations, and speech in and out, plus a web app, a phone client, and iPhone and Apple Watch apps.",
      "Routes each request to a local Ollama model or to Claude, Gemini, Groq or OpenRouter, and falls back to the local model when a provider fails.",
    ],
    impact: [
      "Three autonomy modes widen what runs without asking, but never cover the shell, and never let text it has read trigger an action.",
      "Every action lands in a hash-chained audit log; a change to its caching cut write time from 21 ms to 163 µs on a 48 MB log.",
      "About 900 automated tests, with mutation testing used to prove the important ones can fail.",
    ],
    stack: ["Python", "Tauri", "Rust", "Swift", "JavaScript", "Ollama", "Whisper", "MCP"],
    links: {
      github: "https://github.com/Sivar673/Jarvis/tree/phase-2",
      note: "The newest work, including voice and the iPhone app, is on the phase-2 branch. Windows support and reliable GUI control are still in progress.",
    },
  },
  {
    slug: "omniguard",
    domain: "Computer Vision",
    metrics: [
      { value: "534 FPS", label: "peak detector throughput" },
      { value: "21.6 ms", label: "p95 detection latency" },
      { value: "36", label: "automated tests" },
    ],
    architecture: [
      { label: "Camera feeds", detail: "Concurrent RTSP streams", nodes: 4 },
      { label: "YOLOv8 detector", detail: "TensorRT-accelerated first pass" },
      { label: "Vision-language check", detail: "Verifies flagged clips only" },
      { label: "Nemotron", detail: "Correlates across frames" },
      { label: "Incident briefing", detail: "Timestamped summary" },
    ],
    title: "OmniGuard",
    oneLiner:
      "Two-stage warehouse video-safety agent combining TensorRT-accelerated YOLOv8 with NVIDIA vision-language and Nemotron reasoning models.",
    date: "Dec 2026",
    status: "Complete",
    tags: ["AI/Agents", "Robotics"],
    highlight: "534 FPS peak detection on an L40S • Event-driven VLM checks",
    problem:
      "Running heavyweight vision-language models directly on every frame of multi-camera industrial video streams is cost-prohibitive and too slow, while standard object detectors miss rare occlusion and low-light warehouse safety hazards.",
    built: [
      "Built a two-stage monitoring pipeline for 4 concurrent RTSP camera feeds, using batched YOLOv8, object tracking, and rules for missing PPE, blocked aisles, and people near forklifts.",
      "Routed only flagged event clips to an NVIDIA vision-language model through NIM for verification, then connected a Nemotron tool-calling loop that turns the evidence into timestamped incident briefings.",
      "Fine-tuned YOLOv8s on a public PPE dataset with low-light and occlusion augmentation, and exported it to TensorRT FP16 on a cloud NVIDIA L40S.",
    ],
    impact: [
      "Measured 534 FPS in total across 4 looped video files on an L40S, with 21.6 ms p95 latency and no dropped frames (detection stage only, at maximum throughput).",
      "Keeps vision-language inference event-driven, so the expensive model never runs on every frame.",
      "Covered by 36 automated tests that run in CI without a GPU or API key.",
    ],
    stack: [
      "Python",
      "YOLOv8",
      "TensorRT",
      "Nemotron",
      "NVIDIA NIM",
      "CUDA",
      "PyTorch",
      "Docker",
    ],
    links: {
      github: "https://github.com/Sivar673/Omniguard",
    },
  },
  {
    slug: "titan-metrics",
    domain: "Mobile Platform",
    metrics: [
      { value: "3", label: "poses per AI review" },
      { value: "5", label: "weekly metrics compared" },
      { value: "35", label: "API tests" },
    ],
    architecture: [
      { label: "Weekly inputs", detail: "Check-ins, workouts, pose photos", nodes: 3 },
      { label: "Expo app", detail: "Client and coach views" },
      { label: "FastAPI service", detail: "JWT auth and role checks" },
      { label: "Processing", detail: "Weekly analytics, Claude review", nodes: 2 },
      { label: "Reports and trends", detail: "Progress, flags, feedback" },
    ],
    title: "Titan Metrics",
    oneLiner:
      "Cross-platform coaching app for online Men's Physique athletes and coaches, with an AI physique review built on Claude.",
    date: "Dec 2025",
    status: "Live",
    tags: ["AI/Agents", "Data", "Web"],
    highlight: "AI physique review • Week-over-week coach reports",
    problem:
      "Online physique coaching typically relies on fragmented spreadsheets and manual weekly check-ins, making longitudinal body-composition trends, macro adherence, and training volume hard to track cleanly.",
    built: [
      "Built an Expo and React Native app in TypeScript with separate client and coach areas, covering weekly check-ins, workout logging, and progression charts.",
      "Designed a FastAPI backend with SQLAlchemy and Alembic migrations, bcrypt password hashing, JWT auth, and role checks that limit clients to their own records.",
      "Added an AI physique coach that sends front, side, and back photos to Claude and returns a schema-validated score, strengths, weaknesses, and training adjustments, with a daily limit per user to control cost.",
    ],
    impact: [
      "Turns each check-in into a week-over-week report on weight, macro adherence, training sessions, fatigue, and sleep, and flags problems such as rising fatigue for the coach.",
      "Charts bodyweight and estimated one-rep max trends directly from logged data.",
      "Backed by 35 API tests across auth, configuration, and AI evaluation, plus startup checks that reject development secrets and wildcard CORS in production.",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "FastAPI",
      "Claude API",
      "Python",
      "SQLAlchemy",
      "SQLite",
    ],
    links: {
      demo: "https://titan-metrics.vercel.app/",
      github: "https://github.com/Sivar673/TitanMetrics",
      note: "The backend has its own repository: Sivar673/TitanMetricsAPI.",
    },
  },
  {
    slug: "iron-insight-mcp",
    domain: "Agent Tooling",
    architecture: [
      { label: "LLM client", detail: "Natural-language questions" },
      { label: "FastMCP server", detail: "Typed analytical tools" },
      { label: "Pandas pipelines", detail: "1RM, volume, overload, fatigue", nodes: 4 },
      { label: "SQLite", detail: "Workout log database" },
    ],
    title: "Iron Insight MCP",
    oneLiner:
      "Local Model Context Protocol (MCP) server turning raw SQLite workout logs into natural-language hypertrophy and strength insights.",
    date: "Jul 2026",
    tags: ["AI/Agents", "Data"],
    highlight: "FastMCP tool server • Natural-language training analytics",
    problem:
      "Years of granular gym logs sitting in local databases are tedious to query manually when analyzing progressive overload, weak-point volume, or plateau patterns during competitive prep.",
    built: [
      "Architected a local FastMCP server exposing typed analytical tools so AI assistants can securely query and reason over SQLite workout databases in natural language.",
      "Built modular Pandas pipelines that compute estimated 1RMs, muscle-group volume trends, progressive overload rates, and fatigue indicators.",
    ],
    impact: [
      "Turned static multi-year Men's Physique training logs into an interactive sports-science copilot directly inside local LLM clients.",
    ],
    stack: ["Python", "FastMCP", "SQLite", "Pandas", "Pydantic"],
    links: {
      github: "https://github.com/Sivar673/IronInsight",
    },
  },
  {
    slug: "rad",
    domain: "Real-Time Data",
    metrics: [
      { value: "3", label: "live risk metrics" },
      { value: "5%", label: "default price-drop alert" },
    ],
    architecture: [
      { label: "Position files and prices", detail: "CSV or Excel, Alpaca or mock feed", nodes: 2 },
      { label: "FastAPI backend", detail: "Cleans and merges positions" },
      { label: "Snowflake", detail: "Positions, prices, and flags" },
      { label: "WebSocket stream", detail: "Pushes each update" },
      { label: "React dashboard", detail: "P&L, risk metrics, AI commentary" },
    ],
    title: "RAD (Real-Time Risk Analysis Dashboard)",
    oneLiner:
      "Real-time portfolio risk dashboard built at HackNC 2025 with FastAPI, WebSockets, and Snowflake. I led the backend.",
    date: "Oct 2025",
    tags: ["Data", "Web"],
    highlight: "Backend lead • Live P&L and risk over WebSockets",
    problem:
      "Portfolio positions often arrive as spreadsheets in different formats, so risk teams spend time cleaning files by hand and can miss sharp price moves during the day.",
    built: [
      "Led the Python FastAPI backend on a team project, streaming portfolio snapshots and price-drop flags to connected dashboards over WebSockets.",
      "Built a CSV and Excel upload pipeline that matches different column names to one format, cleans the data, and merges positions into Snowflake.",
      "Wrote an Alpaca market-data feed that updates prices from live trades and quotes, plus a mock price feed for demos.",
    ],
    impact: [
      "Gives portfolio managers and custodians one live view of portfolio value, P&L, and simplified VaR, Sharpe ratio, and drawdown estimates.",
      "Automatically flags any position that falls 5% or more below its start-of-day price, with a configurable threshold.",
      "Adds short GPT-4o commentary on portfolio risk and concentration.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "WebSockets",
      "Snowflake",
      "Pandas",
      "React",
      "TypeScript",
      "Alpaca API",
      "OpenAI API",
    ],
    links: {
      github: "https://github.com/Sivar673/rad",
    },
  },
];

/** Projects shown in the hero system module, in tab order. */
export const heroSystems = ["sas-red-teaming-agent", "jarvis", "omniguard"];

/** Personal cards in the About section. Add, remove or reorder freely. */
export const offTheClock = [
  {
    code: "TRN-01",
    title: "Men's Physique",
    teaser: "I compete, so I build for it.",
    detail:
      "Titan Metrics started as the coaching app I wanted, and Iron Insight lets an AI assistant answer questions about my own workout logs.",
  },
  {
    code: "SYS-02",
    title: "Building Jarvis",
    teaser: "My long-running side project.",
    detail:
      "A local assistant with a permission layer, a kill switch and a voice. Yes, it's named after the one you're thinking of.",
  },
  {
    code: "SEC-03",
    title: "Breaking AI for a living",
    teaser: "15 vulnerabilities found so far.",
    detail:
      "At SAS I attack our own agents before anyone else can. The strangest find: instructions hidden in database metadata that made an agent leak its system prompt.",
  },
  {
    code: "LOC-04",
    title: "A summer in Frankfurt",
    teaser: "Robots, and a live demo for 100+ people.",
    detail:
      "I built offline voice control for lab robots at AATEK, then walked industry visitors through it at Automatica 2025.",
  },
  {
    code: "OPS-05",
    title: "Started a club",
    teaser: "Websites for local nonprofits.",
    detail:
      "I founded the Digital Empowerment Club in Cary, NC, and led students shipping nonprofit sites in under two weeks each.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "C / C++",
      "SQL",
      "Go (learning)",
      "Java",
      "C#",
      "Bash",
      "YAML",
    ],
  },
  {
    category: "AI, Agents & Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "LiteLLM",
      "FastMCP",
      "YOLOv8",
      "OpenCV",
      "Vision-Language Models (VILA)",
      "Ollama",
      "Whisper",
      "Pydantic",
    ],
  },
  {
    category: "Robotics, Edge & GPU",
    items: [
      "ROS",
      "CUDA",
      "NVIDIA Metropolis",
      "NVIDIA Omniverse",
      "NVIDIA NIM",
      "Nemotron",
      "Edge Quantization",
    ],
  },
  {
    category: "Full-Stack & Data",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "SQLite",
      "Snowflake",
      "Pandas",
      "WebSockets",
      "REST APIs",
    ],
  },
  {
    category: "Infrastructure & DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "Microsoft Azure",
      "CI/CD",
      "Prometheus",
      "Git",
      "Vercel",
      "asyncio",
    ],
  },
];

export const contactContent = {
  heading: "Get in touch",
  description:
    "Open to SWE, Applied AI, and AI Security roles, research collaborations, or talking shop about agent infrastructure and systems design.",
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
};
