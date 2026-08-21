export type Project = {
  slug: string;
  name: string;
  subtitle?: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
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
    githubUrl: 'https://github.com/mandarjadhav',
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
    githubUrl: 'https://github.com/mandarjadhav',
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
    githubUrl: 'https://github.com/mandarjadhav',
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
    githubUrl: 'https://github.com/mandarjadhav',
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
    githubUrl: 'https://github.com/mandarjadhav',
    liveDemoUrl: '',
    screenshots: ['README.md', 'eda.png', 'metrics.png'],
  },
];

export const featuredProject =
  projects.find((project) => project.featured) ?? projects[0];
