export interface ProjectKnowledge {
  slug: string;
  name: string;
  subtitle?: string;
  tech: string[];
  problem: string;
  solution: string;
  architecture: string;
  keyDetails: string;
}

export interface ExperienceKnowledge {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export const PORTFOLIO_KNOWLEDGE = {
  profile: {
    name: "Mandar Jadhav",
    titles: ["Python and Rust Developer", "Backend Developer", "AI / ML Engineer", "3D Artist"],
    location: "Nashik, Maharashtra, India",
    email: "mandarjadhav1334@gmail.com",
    phone: "+91 xxxxxxxxxx",
    github: "https://github.com/oxyraptor",
    linkedin: "https://www.linkedin.com/in/jadhavmandarnitin/",
    summary:
      "Python and Rust developer with hands-on experience building backend systems, APIs, terminal applications, and AI/ML projects. Strong foundation in FastAPI, Django, Rust ownership and concurrency primitives, REST API design, and database management.",
    strengths: [
      "Backend Engineering (Python, FastAPI, Django REST Framework, RESTful API architecture)",
      "Rust Systems Engineering (Ratatui, Crossterm, Tokio, Hyper, Rodio, Lofty, channels, threads, Arc)",
      "Database Systems & ORMs (PostgreSQL, SQLite, SQLAlchemy)",
      "AI/ML & Agentic Systems (LangGraph, LangChain, PyTorch, Hugging Face, Gemini API, Groq, DistilBART)",
      "Performance optimization, API telemetry, middleware logging (~40% efficiency gains)",
      "3D & Visual Computing (Blender, 3D spatial concepts)",
    ],
  },
  education: {
    degree: "BE Artificial Intelligence & Machine Learning",
    university: "Savitribai Phule Pune University (SPPU)",
    location: "Pune, MH, India",
    graduationDate: "June 2026",
    grades: "BE: 7.73",
    coursework: [
      "Business Analytics",
      "Probability & Statistics",
      "Database Management Systems",
      "Data Analysis",
      "Fundamentals of Economics",
      "Data Structures & Algorithms",
    ],
  },
  skills: {
    languages: ["Python", "Rust", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
    backend: ["FastAPI", "Django REST Framework", "REST APIs", "Microservices Architecture", "SQLAlchemy", "JWT Authentication", "Middleware & Telemetry"],
    databases: ["PostgreSQL", "SQLite", "SQL Query Optimization"],
    ai_ml: ["Hugging Face", "LangChain", "LangGraph", "Gemini API", "DistilBART", "Scikit-learn", "NLTK", "PyTorch", "Statsmodels", "ConvNeXt Tiny", "Grad-CAM", "Mel-spectrograms"],
    tools: ["Git", "GitHub", "Docker", "Linux", "CI/CD Basics", "Streamlit", "Gradio", "Blender (3D)"],
  },
  experience: [
    {
      role: "Jr. AI Engineer",
      company: "NerdTech LLC",
      period: "Jan 2026 - Present",
      location: "Nashik, MH",
      highlights: [
        "Developed backend systems using Python and FastAPI for scalable applications.",
        "Designed and maintained REST APIs for data processing and integration.",
        "Debugged and optimized application performance, improving system efficiency by ~40%.",
        "Worked with databases (PostgreSQL, SQLite) for reliable data storage and retrieval.",
        "Collaborated across cross-functional teams in development, testing, and code reviews.",
      ],
    },
    {
      role: "Python and Front-end Developer",
      company: "Next IN Soft",
      period: "Jan 2025 - Feb 2025",
      location: "Nashik, MH",
      highlights: [
        "Developed backend services using FastAPI for an Inventory Management System.",
        "Built and tested REST APIs with schema validation and clean response handling.",
        "Improved system performance and debugging efficiency during rapid development cycles.",
        "Delivered maintainable production-ready code.",
      ],
    },
    {
      role: "IT Intern",
      company: "Nashik Municipal Smart City Development Corporation Ltd. (NMSCDCL)",
      period: "Jun 2025 - Jul 2025",
      location: "Nashik, MH",
      highlights: [
        "Assisted in system testing, data validation, and documentation.",
        "Worked in structured development environments adhering to SDLC standards.",
        "Ensured execution accuracy and improved workflow reliability.",
      ],
    },
  ] as ExperienceKnowledge[],
  projects: [
    {
      slug: "fein",
      name: "fein",
      subtitle: "Terminal Music Player",
      tech: ["Rust 2024", "Ratatui", "Crossterm", "Rodio", "Lofty", "ratatui-image", "Arc", "GitHub Actions"],
      problem: "Terminal audio playback often separates controls, metadata, artwork, and visualization across unrelated tools.",
      solution: "Built a keyboard-driven Rust terminal player for one audio file or supported audio files in a selected folder, with playback controls, metadata, artwork, and a live spectrogram.",
      architecture: "Crossterm/Ratatui event loop -> Rodio audio thread -> mpsc commands -> Arc/atomic shared sample state -> 8192-sample circular buffer -> 64-band spectrogram.",
      keyDetails: "Uses Lofty for tags and embedded artwork, ratatui-image for terminal graphics with Unicode fallback, MP3/FLAC/WAV/OGG/M4A/AAC playback, and a bounded 512-frame visualization history.",
    },
    {
      slug: "http-server",
      name: "http-server",
      subtitle: "Educational HTTP Server",
      tech: ["Rust 2024", "std::net", "std::thread", "mpsc", "Arc", "Mutex"],
      problem: "HTTP, TCP, routing, concurrency, and response serialization are easier to study through a direct, intentionally limited implementation.",
      solution: "Built a learning Rust server with custom request parsing, HTTP/1.1 response serialization, static file routing, and explicit error responses.",
      architecture: "TcpListener 127.0.0.1:7878 -> limited accept loop -> TcpStream -> HttpRequest parser -> method/path routing -> four-worker thread pool.",
      keyDetails: "Handles GET, POST, PUT, and DELETE, serves index.html and 404.html, and includes 400/404/405/500 paths. The accept loop accepts at most two connections and does not parse request bodies.",
    },
    {
      slug: "reck",
      name: "reck",
      subtitle: "Early-Prototype Webhook / HTTP Traffic Inspector",
      tech: ["Rust 2024", "Tokio", "Hyper", "hyper-util", "http-body-util", "Clap"],
      problem: "A local webhook inspector needs a working listener and stable capture models before forwarding or exchange display can be implemented.",
      solution: "Started an async Tokio/Hyper prototype with derived CLI configuration, per-connection tasks, and capture data models.",
      architecture: "Clap CLI -> Tokio TcpListener -> per-connection Hyper tasks -> fixed HTTP response.",
      keyDetails: "Early prototype only: it currently serves \"Hello from proxy!\" and does not forward requests, capture exchanges, or provide an inspector UI.",
    },
    {
      slug: "rust-development",
      name: "Rust-Development",
      subtitle: "Learning-Project Collection",
      tech: ["Rust 2024", "Macroquad", "Rodio", "Lofty", "mpsc"],
      problem: "Small Rust exercises should be represented independently instead of as a unified application or undocumented Cargo workspace.",
      solution: "Maintained separate snake and termix learning projects.",
      architecture: "snake: Macroquad frame loop -> 30x30 grid -> Vec/VecDeque state. termix: stdin commands -> mpsc -> Rodio playback thread.",
      keyDetails: "Snake includes wraparound, queued turns, apples, score, and collision handling. Termix is a rudimentary metadata/playback experiment, not the finished fein TUI.",
    },
    {
      slug: "ai-text-summarization",
      name: "AI Text Summarization System",
      subtitle: "GenAI + NLP + Full Stack",
      tech: ["FastAPI", "React", "Hugging Face", "DistilBART", "Scikit-learn", "NLTK", "Docker", "Python"],
      problem: "Long articles, research reports, and PDFs take too long to digest manually without losing structure or accuracy.",
      solution: "A hybrid summarization platform combining extractive pre-processing (TF-IDF + TextRank) and abstractive transformer generation (DistilBART) with chunking for long documents.",
      architecture: "PDF/Text Input -> Chunking -> Extractive Pre-Processing -> DistilBART Transformer -> ROUGE Evaluation -> FastAPI REST APIs -> React UI.",
      keyDetails: "Includes automated keyword extraction, ROUGE metric evaluation, and Docker containerization.",
    },
    {
      slug: "fastapi-microservices",
      name: "FastAPI Microservices & Backend Systems",
      subtitle: "Multi-Project System Design",
      tech: ["FastAPI", "SQLAlchemy", "JWT Auth", "PostgreSQL", "SQLite", "Pandas", "React", "Streamlit"],
      problem: "Modern web backends require decoupled services, secure JWT authentication, structured schema validation, and real-time API telemetry.",
      solution: "Layered router-service-schema architectures including a social platform with token auth and file uploads, plus an API analytics system with middleware request tracking.",
      architecture: "Client -> FastAPI Layered Routers -> Services -> SQLAlchemy ORM -> PostgreSQL/SQLite -> Middleware Telemetry -> React/Streamlit.",
      keyDetails: "Middleware-based API request tracking, user access controls, and database persistence.",
    },
    {
      slug: "heat-sink-optimization",
      name: "Heat Sink Optimization System",
      subtitle: "ML + Engineering Simulation System",
      tech: ["Django REST Framework", "React", "TypeScript", "Scikit-learn", "NumPy", "Python"],
      problem: "Thermal and CFD simulation workflows are computationally expensive and slow down iterative design cycles.",
      solution: "A full-stack optimization system pairing ML thermal prediction models with inverse optimization loops and closed-loop AI-CFD REST APIs.",
      architecture: "Thermal Geometry -> ML Thermal Prediction -> Inverse Optimization -> Django REST Framework APIs -> React + TypeScript UI.",
      keyDetails: "Accelerated thermal design cycles with real-time interactive parameter optimization.",
    },
    {
      slug: "agentic-ai-system",
      name: "Agentic AI System",
      subtitle: "Multi-LLM + Autonomous Workflows",
      tech: ["Gemini API", "LangChain", "LangGraph", "Python", "Groq", "Gradio"],
      problem: "Static LLM prompts struggle with complex multi-step reasoning, dynamic tool invocation, and provider comparison.",
      solution: "Autonomous agent system with multi-step reasoning, tool calling, and automated benchmarking across Gemini, Groq, and OpenAI models.",
      architecture: "Prompt -> LangGraph Agentic Controller -> Tool Calling -> Multi-LLM Router -> Gradio Interface.",
      keyDetails: "Features unknown query logging, data capture tools, and multi-model performance benchmarks.",
    },
    {
      slug: "deepfake-audio",
      name: "Deepfake Audio Detection System",
      subtitle: "Audio ML & Explainability",
      tech: ["Python", "PyTorch", "ConvNeXt Tiny", "Mel-spectrograms", "Grad-CAM", "Librosa"],
      problem: "Synthetic and AI-generated voice clones pose major security threats and require reliable detection with explainable evidence.",
      solution: "Deep learning audio classifier converting raw audio into Mel-spectrograms, using ConvNeXt Tiny for feature classification, and Grad-CAM for visual explainability.",
      architecture: "Audio Stream -> Mel-spectrogram Conversion -> ConvNeXt Tiny Backbone -> Binary Classification -> Grad-CAM Heatmap Visualization.",
      keyDetails: "Grad-CAM explains which time-frequency spectrogram regions triggered the deepfake classification.",
    },
    {
      slug: "smart-kumbh",
      name: "Smart Kumbh & Crowd Management",
      subtitle: "AI Vision & Public Safety",
      tech: ["Python", "OpenCV", "YOLO / CNNs", "FastAPI"],
      problem: "Massive religious gatherings like Kumbh Mela require automated crowd density estimation to prevent stampedes.",
      solution: "Computer vision and density estimation system monitoring crowd flows with automated alert thresholds.",
      architecture: "CCTV / Video Feeds -> Frame Extraction -> Density Estimation -> Alert API -> Dashboard.",
      keyDetails: "Designed for public safety and real-time monitoring at scale.",
    },
    {
      slug: "data-science-foundations",
      name: "Data Science & ML Foundations",
      subtitle: "Statistical Modeling & EDA",
      tech: ["Python", "Scikit-learn", "Pandas", "Statsmodels", "NumPy"],
      problem: "Extracting actionable insights from messy real-world data requires systematic EDA and rigorous statistical regression.",
      solution: "Built end-to-end regression pipelines, diagnostics for multicollinearity and residuals, and clear visual interpretations.",
      architecture: "Raw Data -> Preprocessing -> Pandas EDA -> Statsmodels / Scikit-learn Regression -> Metric Interpretation.",
      keyDetails: "Focuses on rigorous model assumption diagnostics and validation.",
    },
  ] as ProjectKnowledge[],
  recruiterFaq: {
    whyHire:
      "Mandar bridges backend engineering and practical AI. Instead of just calling APIs, he designs scalable architectures with FastAPI and Django, integrates ML models (transformers, deep learning, agentic workflows), and understands systems deeply. He has achieved measurable ~40% efficiency gains, maintained an 8.80 GPA in BE AIML at SPPU, and builds full-stack solutions.",
    roles: [
      "Backend Developer (Python, FastAPI, Django, REST APIs, Microservices)",
      "Python Developer",
      "AI / ML Engineer (Agentic AI, NLP, Computer Vision, Model Deployment)",
      "Full Stack Engineer (FastAPI/Django + React/TypeScript)",
    ],
  },
};
