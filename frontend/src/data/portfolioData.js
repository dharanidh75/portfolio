// Centralized portfolio content and configuration
// Updated from portfolio/index.html and Dharanidharan_J_Resume_AIML.pdf

export const HERO_DATA = {
  name: "Dharanidharan J",
  roles: [
    "Backend Developer at Arcvex",
    "AI/ML Engineer",
  ],
  statusBadge: "Coimbatore, India · Open to AI or Backend Internships",
  seeking: "Open to AI or backend engineering internships in Coimbatore",
  bio: "I build the parts of an AI product that have to hold up: FastAPI services, retrieval over a person's own documents, and agent workflows that survive real input. Third-year AI and ML student in Coimbatore.",
  resumeUrl: "/Dharanidharan_J_Resume_AIML.pdf",
  githubUrl: "https://github.com/dharanidh75",
  linkedinUrl: "https://www.linkedin.com/in/dharanidharan-j-7757a9321",
  leetcodeUrl: "https://leetcode.com/u/Dharani75",
  email: "dharanidh777@gmail.com",
  skills: [
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", label: "Python" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", label: "FastAPI" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg", label: "PyTorch" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", label: "Docker" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", label: "PostgreSQL" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", label: "React.js" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", label: "Git" },
    { icon: null, label: "LangGraph", symbol: "⬡" },
  ],
};

export const ARCVEX_DATA = {
  brand: "ARCVEX",
  brandDot: ".",
  tagline: "we build digital futures",
  sectionLabel: "02 / Venture",
  role: "Backend Developer · 2026 to Present · Coimbatore",
  logoPath: "/logos/arcvex.png",
  ctaLabel: "Work with ARCVEX ->",
  ctaUrl: "https://arcvex.tech",
  websiteUrl: "https://arcvex.tech",
  copy: "Arcvex is a three-person AI freelancing agency. I own the backend architecture, the AI integration and the deployment for five live client websites and stores, including Lil Viaa (kidswear e-commerce) and Croonfit (sportswear). Every build runs on one Neon, Render and Cloudflare stack, so a new client project starts from a reusable template instead of a fresh setup. It is also where I build my own tools.",
  stack: ["FastAPI", "Neon", "Render", "Cloudflare", "PostgreSQL", "Razorpay"],
  clients: [
    {
      name: "AR Architects",
      approved: true,
      logo: "/logos/client-1.png",
      altText: "AR Architects - Architecture & Interior Design Studio",
      isMonochrome: true,
      url: null,
    },
    {
      name: "The Tusk & Trunk",
      approved: true,
      logo: "/logos/client-2.png",
      altText: "The Tusk & Trunk",
      isMonochrome: false,
      url: null,
    },
    {
      name: "Lil Viaa",
      approved: true,
      logo: "/logos/client-3.png",
      altText: "Lil Viaa",
      isMonochrome: false,
      url: null,
    },
    {
      name: "Aathi Astro",
      approved: true,
      logo: "/logos/client-4.png",
      altText: "Aathi Astro",
      isMonochrome: false,
      url: null,
    },
    {
      name: "Croonfit",
      approved: true,
      logo: "/logos/client-5.png",
      altText: "Croonfit Sportswear",
      isMonochrome: true,
      url: null,
    },
  ],
};

export const FEATURED_PROJECTS = [
  {
    num: "01",
    year: "2026",
    title: "ResHub",
    subtitle: "Multi-Agent AI Research Workspace",
    badge: "Personal project",
    desc: "A workspace where users organise PDF, DOCX and TXT files, tasks and notes in folders, and query them through a LangGraph assistant that answers over their own documents.",
    highlights: [
      "FastAPI, PostgreSQL and a ChromaDB vector store with JWT auth and per-user data isolation; React front end on Vercel, API on Render.",
      "Retrieval is scoped per project folder, so an answer only draws on the documents that folder owns.",
      "Cut the Docker image from ~8.5 GB to ~2 GB by removing unused CUDA dependencies.",
    ],
    tags: ["LangGraph", "FastAPI", "ChromaDB", "PostgreSQL", "JWT", "React", "Docker"],
    repoUrl: "https://github.com/dharanidh75/RESHUB",
    liveUrl: null,
    blogUrl: null,
    role: null,
  },
  {
    num: "02",
    year: "2026",
    title: "MedCode Assist",
    subtitle: "AI Medical Coding Assistant, ICD-10 and RxNorm",
    badge: "Team Nexora",
    hackathonChip: "Tech for Good 2026, GDG Coimbatore",
    desc: "Turns clinical discharge summaries into ICD-10 and RxNorm code suggestions, so medical coders spend their time reviewing instead of looking codes up. Built in 48 hours at the Tech for Good buildathon, GDG Coimbatore.",
    highlights: [
      "Hybrid FAISS and BM25 retrieval feeding Llama-3 over unstructured clinical notes.",
      "Retrieval runs in a separate local model service, so patient text never leaves the machine it was uploaded on.",
      "React and Vite front end, FastAPI and Supabase backend.",
    ],
    privacyNote: "Retrieval runs in a separate local model service so patient text never leaves the machine it was uploaded on.",
    tags: ["FAISS", "BM25", "Llama-3", "FastAPI", "Supabase", "React"],
    repoUrl: "https://github.com/dharanidh75/medcode_agent",
    liveUrl: null,
    blogUrl: null,
    role: null,
  },
  {
    num: "03",
    year: "2025",
    title: "FileRAG",
    subtitle: "Plain-Text Memory for AI Agents",
    badge: "Personal project",
    desc: "A memory layer that distils each conversation into a human-readable .txt file and retrieves from it with hybrid BM25 and semantic search, so an agent keeps context across sessions without replaying chat history. It started as the memory for Jarvix, a local-first voice assistant on Pop!_OS.",
    highlights: [
      "Topic-drift distillation and deduplication keep the file clean; a SIGINT or SIGTERM handler writes a final distillation so nothing is lost.",
      "In my own benchmark against dict, Redis and a vector database up to 1,000 turns: 100% retrieval accuracy, against 67% for the vector database and 0% for dict and Redis once restarted, with 18.6 KB of stored memory at 1,000 turns.",
      "Documented trade-offs: slower writes than dict or Redis, and not built for thousands of concurrent users.",
    ],
    tags: ["Python", "BM25", "ChromaDB", "SentenceTransformers", "Groq", "Pop!_OS"],
    repoUrl: "https://github.com/dharanidh75/filerag-memory",
    liveUrl: null,
    get blogUrl() {
      return BLOG_POSTS?.[0]?.url || null;
    },
    role: null,
  },
  {
    num: "04",
    year: null,
    title: "Crowd Density Estimation",
    subtitle: "Computer Vision System",
    badge: "Personal project · Computer vision",
    desc: "Estimates crowd density from ZED 2i stereo camera images with a CSRNet model and shows it on a live analytics dashboard, deployed on a Jetson Orin Nano in Docker.",
    highlights: [
      "Computes the covered floor area from image pixels and classifies density levels, replacing eyeball estimates at venue entrances.",
    ],
    tags: ["CSRNet", "ZED 2i", "Jetson Orin Nano", "PyTorch", "Docker"],
    repoUrl: null,
    liveUrl: null,
    blogUrl: null,
    role: null,
  },
];

export const EARLIER_PROJECTS = [];

export const BLOG_POSTS = [
  {
    id: "filerag-soul-file",
    title: "The .txt File as the Soul of a Personal AI - FileRAG Memory Architecture",
    platform: "DEV.TO",
    tags: ["rag", "ai", "llm", "python"],
    url: "https://dev.to/dharanidh75/the-txt-file-as-the-soul-of-a-personal-ai-filerag-memory-architecture-k71",
    date: "May 2026",
    summary: "Why a plain text file can act as an agent's memory: conversations distilled into a readable file, retrieved with hybrid BM25 and semantic search, benchmarked against dict, Redis and a vector database up to 1,000 turns, with a limitations section I did not enjoy writing.",
    relatedRepoUrl: "https://github.com/dharanidh75/filerag-memory",
    ctaLabel: "Read on DEV.to",
    repoLabel: "View the repo",

    idea: "Most memory systems store messages. FileRAG stores a relationship: every conversation is distilled into a plain, human-readable .txt 'soul file', and a hybrid BM25 + semantic retrieval injects the most relevant chunks as context on each new query.",

    howItWorks: [
      { step: "01", text: "Topic-drift check" },
      { step: "02", text: "Hybrid retrieval (BM25 + ChromaDB)" },
      { step: "03", text: "LLM responds with the injected context" },
      { step: "04", text: "Buffer the turns, distill every 5 turns" },
      { step: "05", text: "Append to the soul file and update the index" },
    ],

    keyIdeas: [
      {
        title: "Topic-drift distillation",
        desc: "When similarity between the buffer and the new message drops below 0.25, the buffer is distilled immediately.",
      },
      {
        title: "Deduplication",
        desc: "A new chunk more than 92% similar to an existing one is skipped.",
      },
      {
        title: "Emergency exit handler",
        desc: "SIGINT/SIGTERM trigger a final distillation so nothing is lost.",
      },
      {
        title: "Hybrid retrieval",
        desc: "BM25 catches exact keywords, semantic search catches meaning.",
      },
    ],

    benchmark: {
      label: "my own benchmark: Pop!_OS, NVIDIA GPU, all-MiniLM-L6-v2",
      columns: ["Metric", "Dict", "Redis", "Vector DB", "FileRAG"],
      rows: [
        {
          metric: "500 turns - Accuracy",
          dict: "0%",
          redis: "0%",
          vectorDb: "67%",
          fileRag: "100%",
          isAccuracy: true,
        },
        {
          metric: "500 turns - Storage (KB)",
          dict: "34.75",
          redis: "33.77",
          vectorDb: "1,604.16",
          fileRag: "653.47",
          isAccuracy: false,
        },
        {
          metric: "1,000 turns - Accuracy",
          dict: "0%",
          redis: "0%",
          vectorDb: "67%",
          fileRag: "100%",
          isAccuracy: true,
        },
        {
          metric: "1,000 turns - Storage (KB)",
          dict: "69.47",
          redis: "67.51",
          vectorDb: "4,338.36",
          fileRag: "938.74",
          isAccuracy: false,
        },
      ],
      caption: "The soul file itself is only 18.58 KB at 1,000 turns. At small scale (20 turns), Dict and Redis are faster; FileRAG matches them on accuracy.",
    },

    limitations: [
      "Write speed is slower than Dict/Redis because of embedding cost.",
      "Not suited to 10k+ concurrent users since file I/O does not scale horizontally.",
      "Distillation quality depends on the LLM used.",
    ],

    stack: "Groq (llama3-70b-8192) | sentence-transformers all-MiniLM-L6-v2 | ChromaDB | Hybrid BM25 + cosine | {user_id}.txt soul file",

    finalNote: "This is the memory layer being built into Jarvix, a local-first voice AI assistant for Pop!_OS.",
  },
];

export const ABOUT_DATA = {
  sectionCounter: "04 /",
  sectionTitle: "About",
  bio: [
    "I'm Dharanidharan J, a third-year B.Tech Artificial Intelligence and Machine Learning student at Sri Shakthi Institute of Engineering and Technology in Coimbatore. Most of what I know came from four projects that each broke in a different place: retrieval quality in FileRAG, deployment cost in ResHub, privacy boundaries in MedCode Assist, and hardware limits in the crowd-density system.",
    "Day to day that is Python, PyTorch, LangGraph and FastAPI. I like the backend half of AI work, the part where a model has to answer to a real user with real data and a budget. I'm looking for an AI or backend engineering internship in Coimbatore where I can keep doing that.",
  ],
  education: {
    degree: "B.Tech, Artificial Intelligence and Machine Learning",
    period: "2024 - 2028",
    institution: "Sri Shakthi Institute of Engineering and Technology",
    location: "Coimbatore",
    cgpa: "7.8 / 10.0",
  },
  credentials: [
    {
      icon: "📜",
      title: "Fundamentals of Agents",
      text: "Hugging Face Agents Course · October 2026",
    },
    {
      icon: "🏆",
      title: "Tech for Good 2026, Build with AI",
      text: "GDG Coimbatore · 48-hour buildathon · Team Nexora · August 2026 (MedCode Assist)",
    },
  ],
  techExperience: {
    intro: "Day to day I work across Python, PyTorch, LangGraph and FastAPI, building hybrid BM25 + vector retrieval pipelines, edge computer vision systems on Jetson Orin Nano, and production backends on Neon, Render and Cloudflare.",
    skillGroups: [
      {
        label: "Languages",
        tags: ["Python (primary)", "JavaScript", "TypeScript", "SQL"],
      },
      {
        label: "AI & ML",
        tags: ["PyTorch", "Hugging Face Transformers", "SentenceTransformers", "Llama-3 (Groq)", "Gemini", "OpenAI", "LangGraph", "LangChain", "Agentic Workflows"],
      },
      {
        label: "Retrieval & RAG",
        tags: ["Hybrid BM25 + Semantic Search", "ChromaDB", "FAISS", "all-MiniLM-L6-v2", "PDF / DOCX / TXT Parsing", "Evaluation"],
      },
      {
        label: "Computer Vision",
        tags: ["CSRNet", "ZED 2i Stereo Input", "PyTorch Edge Inference", "Jetson Orin Nano", "Docker"],
      },
      {
        label: "Backend & Tooling",
        tags: ["FastAPI", "REST APIs", "JWT Auth", "PostgreSQL", "Supabase", "Redis", "React.js", "Docker", "Git", "Render", "Vercel", "Cloudflare", "Neon"],
      },
    ],
    unverifiedSkills: [],
  },
  aboutArcvex: {
    title: "ARCVEX",
    titleDot: ".",
    badge: "Backend Developer · 2026–Present",
    text: "Arcvex is a three-person AI freelancing agency in Coimbatore. I own the backend architecture, AI integration and deployment for five live client websites and stores, including Lil Viaa (kidswear e-commerce) and Croonfit (sportswear). Every build runs on one Neon, Render and Cloudflare stack so new client projects start from a reusable template.",
    ctaLabel: "See the ARCVEX section ->",
    ctaTargetId: "arcvex",
  },
};

export const CONTACT_DATA = {
  headline: "Open to AI or backend engineering internships.",
  subtext: "Open to AI or backend engineering internships in Coimbatore. The fastest way to reach me is email — I answer within a day.",
  status: "Open to AI / Backend Internships",
  location: "Coimbatore, India",
  educationBadge: "B.Tech AI & ML · Expected 2028",

  quickFacts: [
    { label: "Status", value: "Open to AI / Backend internships", isAccent: true },
    { label: "Location", value: "Coimbatore, India", isAccent: false },
    { label: "Education", value: "B.Tech AI & ML, 2024–2028 (CGPA 7.8)", isAccent: false },
    { label: "Focus", value: "RAG pipelines, LangGraph agents & FastAPI", isAccent: false },
  ],

  resume: {
    label: "Resume",
    sublabel: "PDF Download",
    fileName: "Dharanidharan_J_Resume_AIML.pdf",
    url: "/Dharanidharan_J_Resume_AIML.pdf",
    actionLabel: "Download Resume ↗",
  },

  arcvexCard: {
    label: "Arcvex",
    dot: ".",
    sublabel: "Backend Developer · 5 Live Client Sites",
    badge: "AI Agency",
    actionLabel: "Visit ARCVEX ↗",
    url: "https://arcvex.in",
  },

  links: [
    {
      href: "mailto:dharanidh777@gmail.com",
      label: "Email",
      value: "dharanidh777@gmail.com",
      type: "email",
    },
    {
      href: "https://github.com/dharanidh75",
      label: "GitHub",
      value: "github.com/dharanidh75",
      type: "github",
    },
    {
      href: "https://www.linkedin.com/in/dharanidharan-j-7757a9321",
      label: "LinkedIn",
      value: "Dharanidharan J",
      type: "linkedin",
    },
    {
      href: "https://leetcode.com/u/Dharani75",
      label: "LeetCode",
      value: "leetcode.com/u/Dharani75",
      type: "leetcode",
    },
  ],
};
