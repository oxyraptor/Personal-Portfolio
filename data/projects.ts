export type Project = {
  slug: string;
  name: string;
  subtitle?: string;
  status?: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  resumeHighlights?: string[];
  contribution: string;
  challenges: string;
  outcome: string;
  githubUrl: string;
  liveDemoUrl: string;
  screenshots: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'fein',
    name: 'fein',
    subtitle: 'Terminal Music Player',
    problem:
      'Terminal-based music playback often separates audio controls, metadata, cover art, and visualization into unrelated tools.',
    solution:
      'Built a keyboard-driven Rust terminal music player that plays supported audio files from one file or a directly selected folder, with playlist navigation, playback controls, metadata, embedded artwork, and a bounded live spectrogram.',
    architecture:
      'Crossterm/Ratatui Event Loop -> UI Module -> Rodio Audio Thread -> mpsc Commands -> Arc Shared Samples + Atomic State -> 8192-Sample Circular Buffer -> Image/Lofty Metadata -> 64-Band Hann/Goertzel Spectrogram.',
    technologies: [
      'Rust 2024',
      'Ratatui',
      'Crossterm',
      'Rodio',
      'Lofty',
      'Ratatui-image',
      'Arc',
      'GitHub Actions',
      'Kitty graphics',
      'Sixel',
      'iTerm2 graphics',
    ],
    resumeHighlights: [
      'Built a Rust 2024 keyboard-driven terminal music player with Ratatui and Crossterm.',
      'Separated playback into a Rodio audio thread controlled through mpsc; shared bounded sample state with Arc and atomics.',
      'Extracted tags and embedded artwork with Lofty and rendered terminal images with a Unicode fallback.',
      'Computed a 64-band live spectrogram using a Hann window and Goertzel recurrence.',
    ],
    contribution:
      'Designed the event-driven TUI and separated UI, audio, and metadata concerns; implemented an mpsc-controlled audio thread, shared circular sample state, metadata and cover extraction, terminal image rendering, and a 64-band live spectrogram.',
    challenges:
      'Coordinating responsive terminal input with audio playback and bounded visualization state while keeping UI rendering independent from decoding and playback work.',
    outcome:
      'A cross-platform terminal music player with MP3, FLAC, WAV, OGG, M4A, and AAC playback, folder playlists, progress and metadata display, cover art fallbacks, and tagged release archives.',
    githubUrl: 'https://github.com/oxyraptor/fein',
    liveDemoUrl: '',
    screenshots: ['README.md', 'src/main.rs', 'Cargo.toml', '.github/workflows/release.yml'],
    featured: true,
  },
  {
    slug: 'http-server',
    name: 'http-server',
    subtitle: 'Educational HTTP Server',
    status: 'learning project',
    problem:
      'Understanding HTTP and TCP behavior is easier when the parser, serializer, routing, concurrency, and lifecycle are implemented directly instead of hidden behind a framework.',
    solution:
      'Built a small Rust learning server that parses a limited HTTP request model, serializes HTTP/1.1 responses, serves file-backed routes, and distributes connections across a fixed four-worker thread pool.',
    architecture:
      'TcpListener 127.0.0.1:7878 -> .take(2) Accept Loop -> TcpStream -> Request Line/Header Parser -> Method + Path Route Lookup -> Static/File Response Serialization -> 4-Worker Thread Pool.',
    technologies: [
      'Rust 2024',
      'std::net',
      'std::thread',
      'mpsc',
      'Arc',
      'Mutex',
    ],
    resumeHighlights: [
      'Implemented a limited Rust HTTP/1.1 server with custom request-line/header parsing and byte-based response serialization.',
      'Mapped supported methods and paths to file-backed routes and explicit 400/404/405/500 responses.',
      'Built a fixed four-worker thread pool using standard-library threads, channels, Arc, and Mutex.',
      'Handled worker joining on shutdown; documented the two-connection accept limit and lack of request-body parsing.',
    ],
    contribution:
      'Implemented the custom HttpRequest parser and HTTP/1.1 byte serialization, method-aware file routes, explicit 400/404/405/500 responses, and a fixed-size thread pool with worker joining in Drop.',
    challenges:
      'Handling malformed requests, file errors, connection failures, bounded accept-loop behavior, and worker shutdown without obscuring the intentionally limited scope.',
    outcome:
      'A conservative educational implementation of TCP, HTTP parsing, response writing, routing, threading, and shutdown; it currently limits the accept loop to two connections and does not parse request bodies.',
    githubUrl: 'https://github.com/oxyraptor/http-server',
    liveDemoUrl: '',
    screenshots: ['README.md', 'src/main.rs', 'index.html', '404.html'],
  },
  {
    slug: 'reck',
    name: 'reck',
    subtitle: 'Local Webhook / HTTP Traffic Inspector',
    status: 'early prototype',
    problem:
      'A local tool needs an HTTP listener and stable capture data model before it can forward traffic or display webhook exchanges.',
    solution:
      'Started an asynchronous Rust prototype with derived CLI configuration, a Tokio listener, Hyper HTTP/1 connection handling, and capture model types. The handler currently returns a fixed response and is not yet a functioning proxy or inspector.',
    architecture:
      'Clap CLI -> Host/Port Config -> Tokio TcpListener -> per-Connection Tasks -> TokioIo -> Hyper HTTP/1 Server -> Fixed Response; Capture Models Not Yet Wired.',
    technologies: [
      'Rust 2024',
      'Tokio',
      'Hyper',
      'Hyper-util',
      'http-body-util',
      'Clap',
    ],
    resumeHighlights: [
      'Built a Rust Tokio listener with configurable host/port options and per-connection Hyper HTTP/1 tasks.',
      'Defined request, response, and exchange capture models with lossy UTF-8 body conversion.',
      'Kept prototype status explicit: the handler returns a fixed response and does not forward or capture traffic.',
    ],
    contribution:
      'Implemented derived CLI options for host, port, and an unused forward target, an async accept/spawn loop, and request/response/exchange models with lossy UTF-8 body conversion.',
    challenges:
      'Separating the implemented asynchronous listener and data structures from not-yet-integrated forwarding and capture behavior so the prototype is described without overstating it.',
    outcome:
      'Early prototype foundation only: it serves a fixed "Hello from proxy!" response and does not forward upstream requests or capture and display exchanges.',
    githubUrl: 'https://github.com/oxyraptor/reck',
    liveDemoUrl: '',
    screenshots: ['README.md', 'src/main.rs'],
  },
  {
    slug: 'rust-development',
    name: 'Rust-Development',
    subtitle: 'Learning-Project Collection',
    status: 'learning collection',
    problem:
      'Independent Rust learning exercises need clear boundaries between small experiments rather than being presented as a single production application or configured workspace.',
    solution:
      'Maintained a collection of separate learning projects: snake, a Macroquad grid game, and termix, a rudimentary Rodio audio experiment. The repository does not contain a root Cargo workspace.',
    architecture:
      'snake/: Macroquad Frame Loop -> 30x30 Grid -> Vec Segments -> VecDeque Turns -> Apple/Score/Collision State. termix/: stdin Commands -> mpsc Playback Channel -> Rodio/Lofty Metadata.',
    technologies: [
      'Rust 2024',
      'Macroquad',
      'Rodio',
      'Lofty',
      'mpsc',
    ],
    resumeHighlights: [
      'Built a small Macroquad Snake learning game with grid movement, wraparound, queued turns, apples, score, and collision handling.',
      'Used Vec and VecDeque to represent snake segments and queued direction changes.',
      'Created Termix as a separate audio-player experiment with Lofty metadata extraction and Rodio playback.',
      'Controlled Termix playback through an mpsc command channel; kept it distinct from the fein TUI.',
    ],
    contribution:
      'Built snake movement, wraparound, queued turn input, random apple placement, score tracking, and collision handling; built termix metadata extraction and basic threaded playback commands.',
    challenges:
      'Keeping rapid directional input from reversing the snake immediately and accurately representing small learning experiments without claiming mature TUI or workspace features.',
    outcome:
      'Two small, separate Rust experiments that reinforce frame-loop game logic, ownership-friendly collections, audio decoding, metadata extraction, and channel-based playback control.',
    githubUrl: 'https://github.com/oxyraptor/Rust-Development',
    liveDemoUrl: '',
    screenshots: ['snake/src/main.rs', 'snake/Cargo.toml', 'termix/src/main.rs', 'termix/Cargo.toml'],
  },
  {
    slug: 'ai-text-summarization',
    name: 'AI Text Summarization System',
    subtitle: 'GenAI + NLP + Full Stack',
    problem:
      'Long-form articles, reports, and PDFs are time-consuming to digest without automated extractive and abstractive summarization tools that preserve factual accuracy and structure.',
    solution:
      'Built a full-stack AI application supporting extractive (TF-IDF + TextRank) and abstractive (DistilBART) summarization with a hybrid pipeline (extractive pre-processing → transformer generation) and long-document chunking.',
    architecture:
      'Document / PDF Input -> Chunking Strategy -> Extractive Pre-Processing (TF-IDF + TextRank) -> DistilBART Transformer Generation -> Evaluation Engine (ROUGE, Compression Ratio, Keywords) -> FastAPI REST APIs -> React UI.',
    technologies: [
      'FastAPI',
      'React',
      'Hugging Face',
      'DistilBART',
      'Scikit-learn',
      'NLTK',
      'Docker',
      'Python',
    ],
    contribution:
      'Designed scalable FastAPI backend with modular services and API endpoints for text and PDF summarization, integrated Hugging Face transformer models with chunking, implemented evaluation metrics, and containerized the system with Docker.',
    challenges:
      'Processing large PDF files within transformer context limits while maintaining high compression ratios and low latency.',
    outcome:
      'Delivered a containerized full-stack summarization platform with hybrid pipeline support, quantitative ROUGE evaluation, and automated keyword extraction.',
    githubUrl: 'https://github.com/oxyraptor',
    liveDemoUrl: '',
    screenshots: ['README.md', 'architecture.png', 'summarizer.png'],
    featured: true,
  },
  {
    slug: 'fastapi-microservices',
    name: 'FastAPI Microservices & Backend Systems',
    subtitle: 'Multi-Project System Design',
    problem:
      'Modern web backends require decoupled modular service layers, secure token-based authentication, structured schema validation, and real-time request tracking.',
    solution:
      'Built multiple backend systems including a social media platform with JWT authentication and file uploads, and an API analytics system with middleware-based request logging and performance tracking.',
    architecture:
      'Client Requests -> FastAPI Layered Architecture (Router -> Service -> Schema) -> SQLAlchemy ORM -> PostgreSQL / SQLite -> Middleware Logging & Telemetry -> React / Streamlit Frontends.',
    technologies: [
      'FastAPI',
      'SQLAlchemy',
      'JWT Auth',
      'PostgreSQL',
      'SQLite',
      'Pandas',
      'React',
      'Streamlit',
    ],
    contribution:
      'Designed layered router/service/schema architectures, implemented JWT authentication, database persistence, middleware tracking systems, and full-stack integrations.',
    challenges:
      'Ensuring middleware performance tracking did not introduce latency overhead on high-frequency API endpoints.',
    outcome:
      'Robust microservices foundation with user-based access control, file storage, and comprehensive API request analytics.',
    githubUrl: 'https://github.com/oxyraptor',
    liveDemoUrl: '',
    screenshots: ['README.md', 'microservices.png', 'analytics.png'],
    featured: true,
  },
  {
    slug: 'heat-sink-optimization',
    name: 'Heat Sink Optimization System',
    subtitle: 'ML + Engineering System',
    problem:
      'Thermal simulation and computational fluid dynamics (CFD) workflows are computationally expensive, slowing down iterative design exploration.',
    solution:
      'Built a full-stack optimization system combining machine learning and engineering simulation workflows, featuring ML models for thermal prediction and inverse optimization with closed-loop AI-CFD REST APIs.',
    architecture:
      'Thermal Geometry Parameters -> ML Thermal Prediction -> Inverse Optimization Loop -> Closed-Loop AI-CFD APIs (Django REST Framework) -> React + TypeScript Interactive Interface.',
    technologies: [
      'Django REST Framework',
      'React',
      'TypeScript',
      'Scikit-learn',
      'NumPy',
      'Python',
    ],
    contribution:
      'Implemented ML models for thermal prediction and inverse optimization, designed REST APIs for closed-loop AI-CFD workflows, and built scalable Django backend integrated with React + TypeScript frontend.',
    challenges:
      'Connecting numerical simulation constraints with machine learning inverse optimization models.',
    outcome:
      'Accelerated thermal design cycles with an interactive optimization loop combining AI prediction and simulation validation.',
    githubUrl: 'https://github.com/oxyraptor',
    liveDemoUrl: '',
    screenshots: ['README.md', 'optimization.png', 'thermal.png'],
    featured: true,
  },
  {
    slug: 'agentic-ai-system',
    name: 'Agentic AI System',
    subtitle: 'Multi-LLM + Autonomous Workflows',
    problem:
      'Static LLM prompts cannot handle complex multi-step reasoning, dynamic tool usage, or objective comparisons across different LLM providers.',
    solution:
      'Developed agentic AI workflows with multi-step reasoning and tool usage, a multi-LLM comparison system (Gemini, Groq, OpenAI-compatible APIs), and a personal AI agent with tool-calling capabilities.',
    architecture:
      'User Prompt -> LangGraph / LangChain Agentic Controller -> Multi-Step Tool Calling -> Multi-LLM Router (Gemini, Groq, OpenAI APIs) -> Gradio Web Interface.',
    technologies: [
      'Gemini API',
      'LangChain',
      'LangGraph',
      'Python',
      'Groq',
      'Gradio',
    ],
    contribution:
      'Developed agentic workflows with multi-step reasoning, built multi-LLM comparison framework, and implemented personal AI agent with tool calling for data capture and unknown query logging.',
    challenges:
      'Handling unstructured query fallback and maintaining reliable state across multi-turn agent graphs.',
    outcome:
      'Autonomous agent system with multi-model benchmarking and interactive Gradio interface.',
    githubUrl: 'https://github.com/oxyraptor',
    liveDemoUrl: '',
    screenshots: ['README.md', 'agent-graph.png', 'gradio.png'],
    featured: true,
  },
  {
    slug: 'data-science-foundations',
    name: 'Data Science & ML Foundations',
    subtitle: 'Statistical Modeling & EDA',
    problem:
      'Extracting reliable patterns from real-world datasets requires systematic exploratory data analysis, data cleaning, and sound statistical regression modeling.',
    solution:
      'Built regression models and performed extensive exploratory data analysis on real-world datasets, applying statistical modeling and interpreting model performance metrics.',
    architecture:
      'Raw Dataset -> Data Cleaning & Preprocessing -> Exploratory Data Analysis (Pandas) -> Regression Modeling (Statsmodels, Scikit-learn) -> Metric Interpretation.',
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'Statsmodels',
      'NumPy',
    ],
    contribution:
      'Built regression models, performed exploratory data analysis, applied statistical modeling, and interpreted key performance metrics.',
    challenges:
      'Diagnosing model assumptions and feature interactions on non-linear datasets.',
    outcome:
      'Structured statistical modeling pipeline with validated performance metrics and clear visual insights.',
    githubUrl: 'https://github.com/oxyraptor',
    liveDemoUrl: '',
    screenshots: ['README.md', 'eda.png', 'metrics.png'],
  },
];

export const featuredProject =
  projects.find((project) => project.featured) ?? projects[0];
