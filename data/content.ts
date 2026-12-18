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
  status?: "In Progress" | "Live" | "Internal";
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
      { value: "163 µs", label: "audit write, from 21 ms" },
      { value: "473", label: "automated tests" },
      { value: "66/69", label: "mutations killed" },
    ],
    architecture: [
      { label: "Tool call", detail: "Requested by the local agent" },
      { label: "Permission broker", detail: "Checks every call before it runs" },
      { label: "Policy checks", detail: "Containment, trust, kill switch", nodes: 3 },
      { label: "Human approval", detail: "Desktop overlay or voice", nodes: 2 },
      { label: "Audit log", detail: "Hash-chained and tamper-evident" },
    ],
    title: "Jarvis",
    oneLiner:
      "Permission-brokered personal AI agent with desktop/voice approval gates and a high-throughput hash-chained audit log.",
    date: "Aug 2026 – Present",
    status: "In Progress",
    tags: ["AI/Agents", "Web"],
    highlight: "21 ms → 163 µs audit log • 473 tests",
    problem:
      "Autonomous local AI agents with filesystem and OS tool access pose severe safety risks when tool execution lacks strict trust boundaries, human-in-the-loop confirmation, and tamper-evident logging.",
    built: [
      "Architected a central permission broker enforcing path containment, scoped trust boundaries, and an instant hardware/software kill switch before any tool call executes.",
      "Built a native Tauri desktop approval overlay synchronized with a voice-confirmation gate so sensitive actions can be reviewed and approved hands-free or on screen.",
      "Implemented a cryptographic hash-chained audit log with file-size-validated caching optimizations and a rigorous mutation-tested verification suite.",
    ],
    impact: [
      "Reduced audit-log write latency from 21 ms down to 163 µs (>125x speedup) without weakening chain integrity.",
      "Validated core security invariants with 473 automated tests and 66 of 69 mutations killed.",
    ],
    stack: ["Python", "Tauri", "TypeScript", "SQLite", "Cryptography"],
    links: {
      github: "https://github.com/Sivar673",
      note: "Repository currently being prepared for public release.",
    },
  },
  {
    slug: "omniguard",
    domain: "Computer Vision",
    metrics: [
      { value: "4", label: "concurrent RTSP streams" },
      { value: "~20 FPS", label: "detector throughput" },
      { value: "+12%", label: "rare-hazard recall" },
    ],
    architecture: [
      { label: "Camera feeds", detail: "Concurrent RTSP streams", nodes: 4 },
      { label: "YOLOv8 detector", detail: "CUDA-accelerated first pass" },
      { label: "NVIDIA VILA", detail: "Verifies flagged clips only" },
      { label: "Nemotron", detail: "Correlates across frames" },
      { label: "Incident briefing", detail: "Timestamped summary" },
    ],
    title: "OmniGuard",
    oneLiner:
      "Two-stage warehouse video-safety vision agent combining CUDA-accelerated YOLOv8 with VILA and Nemotron reasoning.",
    date: "Dec 2026",
    status: "In Progress",
    tags: ["AI/Agents", "Robotics"],
    highlight: "4 RTSP streams @ ~20 FPS • +12% rare-hazard recall",
    problem:
      "Running heavyweight vision-language models directly on every frame of multi-camera industrial video streams is cost-prohibitive and too slow, while standard object detectors miss rare occlusion and low-light warehouse safety hazards.",
    built: [
      "Built a two-stage monitoring pipeline on a cloud NVIDIA L40S GPU using NVIDIA Metropolis and CUDA-accelerated YOLOv8 to scan 4 concurrent RTSP camera feeds at ~20 FPS.",
      "Routed only flagged event clips to NVIDIA VILA (via NIM) for fine-grained vision-language verification of PPE compliance and aisle hazards.",
      "Generated synthetic occlusion and low-light warehouse scenes in NVIDIA Omniverse to fine-tune the detector, and connected a Nemotron reasoning loop to correlate multi-frame detections into timestamped incident briefings.",
    ],
    impact: [
      "Improved rare-hazard detection recall by 12% over the baseline YOLOv8 detector through Omniverse synthetic data augmentation.",
      "Maintained ~20 FPS across 4 concurrent RTSP streams while keeping VLM inference strictly event-driven.",
    ],
    stack: [
      "Python",
      "YOLOv8",
      "NVIDIA VILA",
      "Nemotron",
      "NVIDIA Metropolis",
      "Omniverse",
      "CUDA",
    ],
    links: {
      github: "https://github.com/Sivar673/Omniguard",
    },
  },
  {
    slug: "titan-metrics",
    domain: "Full-Stack Platform",
    metrics: [
      { value: "10+", label: "active client profiles" },
      { value: "Weekly", label: "automated pipelines" },
    ],
    architecture: [
      { label: "Client check-ins", detail: "Weigh-ins, training, nutrition", nodes: 3 },
      { label: "Next.js frontend", detail: "Structured logging" },
      { label: "FastAPI service", detail: "Python backend" },
      { label: "SQLite", detail: "Persistence layer" },
      { label: "Progression views", detail: "Weekly rollups for coaches" },
    ],
    title: "Titan Metrics",
    oneLiner:
      "Full-stack coaching and progression analytics platform built for online Men's Physique athletes and coaches.",
    date: "Dec 2025",
    status: "Live",
    tags: ["Web", "Data"],
    highlight: "10+ active client profiles • Automated weekly pipelines",
    problem:
      "Online physique coaching typically relies on fragmented spreadsheets and manual weekly check-ins, making longitudinal body-composition trends, macro adjustments, and training volume hard to track cleanly.",
    built: [
      "Built a responsive Next.js frontend backed by a Python FastAPI service and SQLite persistence layer for structured client check-ins and workout/nutrition logging.",
      "Engineered automated weekly data pipelines that aggregate weigh-ins, training loads, and adherence metrics into standardized progression views for coaches.",
    ],
    impact: [
      "Actively manages 10+ online Men's Physique client profiles in production.",
      "Eliminated manual spreadsheet reconciliation across weekly athlete check-ins.",
    ],
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "SQLite"],
    links: {
      demo: "https://titan-metrics.vercel.app/",
      github: "https://github.com/Sivar673",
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
      { value: "15 sec", label: "evaluation, from 30 min" },
      { value: "10,000+", label: "simulated positions" },
    ],
    architecture: [
      { label: "Snowflake", detail: "Position data" },
      { label: "Feature ingestion", detail: "Automated" },
      { label: "Risk models", detail: "LightGBM and XGBoost", nodes: 2 },
      { label: "FastAPI backend", detail: "WebSocket streaming" },
      { label: "Dashboard", detail: "Live risk metrics" },
    ],
    title: "RAD (Real-Time Risk Analysis Dashboard)",
    oneLiner:
      "Streaming portfolio risk engine evaluating 10,000+ simulated financial positions with FastAPI, WebSockets, and Snowflake.",
    date: "Oct 2025",
    tags: ["Data", "Web"],
    highlight: "30 min → 15 sec evaluation • 10,000+ positions",
    problem:
      "Manual analyst reviews of large multi-asset portfolios take ~30 minutes per cycle, leaving risk teams blind to rapid intraday volatility shifts.",
    built: [
      "Designed a real-time Python FastAPI and WebSocket backend connected to Snowflake to ingest and stream risk metrics across 10,000+ simulated positions.",
      "Automated feature ingestion and optimized gradient-boosted ML risk models (LightGBM/XGBoost) to score portfolio exposure on the fly.",
    ],
    impact: [
      "Replaced a ~30-minute manual analyst review workflow with a 15-second automated ML risk evaluation.",
      "Showcased live with real-time WebSocket updates at HackNC 2025.",
    ],
    stack: ["Python", "FastAPI", "WebSockets", "Snowflake", "Pandas", "LightGBM"],
    links: {
      github: "https://github.com/Sivar673",
    },
  },
  {
    slug: "ai-disease-predictor",
    domain: "Machine Learning",
    architecture: [
      { label: "Symptom input", detail: "Structured combinations", nodes: 4 },
      { label: "Classifiers", detail: "Cross-validated, multi-class" },
      { label: "Calibration", detail: "Probability calibration" },
      { label: "Ranked conditions", detail: "With contributing symptoms", nodes: 3 },
    ],
    title: "AI Disease Predictor",
    oneLiner:
      "Multi-class machine learning symptom triage classifier delivering interpretable probability rankings via a fast web interface.",
    date: "2025",
    tags: ["Data", "AI/Agents"],
    highlight: "Multi-class ML pipeline • Interpretable risk scores",
    problem:
      "Non-technical users searching raw symptom combinations online encounter noisy, unranked results without clear signal on which symptoms most strongly drive a prediction.",
    built: [
      "Trained and cross-validated supervised classification models on structured symptom-disease datasets with class-imbalance handling and probability calibration.",
      "Wrapped the inference pipeline in a clean Python API and lightweight frontend displaying top candidate conditions alongside contributing symptom weights.",
    ],
    impact: [
      "Delivered sub-second multi-class predictions with transparent probability calibration for educational and exploratory triage.",
    ],
    stack: ["Python", "PyTorch", "Scikit-learn", "Pandas", "FastAPI"],
    links: {
      github: "https://github.com/Sivar673",
    },
  },
  {
    slug: "travel-journal-api",
    domain: "Backend API",
    architecture: [
      { label: "Clients", detail: "Web or mobile", nodes: 2 },
      { label: "JWT auth", detail: "Role-scoped access" },
      { label: "Schema validation", detail: "Request and response" },
      { label: "CRUD endpoints", detail: "Cursor-based pagination" },
      { label: "PostgreSQL", detail: "Normalized schema" },
    ],
    title: "Travel Journal API",
    oneLiner:
      "RESTful backend service for geolocated trip logs, itineraries, and media metadata with JWT auth and PostgreSQL.",
    date: "2025",
    tags: ["Web"],
    highlight: "RESTful API • Auth, pagination & schema validation",
    problem:
      "Building reliable personal travel apps requires a clean, well-documented backend handling multi-stop itineraries, location indexing, and secure user ownership without tightly coupling to a single frontend.",
    built: [
      "Engineered a modular REST API with strict request/response schema validation, JWT authentication, role-scoped CRUD endpoints, and cursor-based pagination.",
      "Modeled normalized PostgreSQL schemas for trips, journal entries, tags, and geographic coordinates with automated integration tests.",
    ],
    impact: [
      "Provided a clean, containerized backend blueprint ready to power web or mobile travel clients.",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "REST API"],
    links: {
      github: "https://github.com/Sivar673",
    },
  },
];

/** Projects shown in the hero system module, in tab order. */
export const heroSystems = ["sas-red-teaming-agent", "jarvis", "omniguard"];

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
