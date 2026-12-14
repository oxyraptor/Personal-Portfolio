# purely Vibe coded

This entire portfolio project was created through vibe coding; no code in this repository was written by a human.

## ⚡ Mandar Jadhav — Interactive Terminal Portfolio

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13.1-black?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Framework-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)

**An interactive, terminal-inspired personal portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.**

[Live Demo](https://mandar-portfolio-zeta.vercel.app/) • [Source Code](https://github.com/oxyraptor/Personal-Portfolio) • [Explore Projects](#-featured-projects) • [Terminal Commands](#-terminal-command-manual) • [Contact](#-contact--connect)

</div>

---

## 📖 Overview

This portfolio re-imagines developer portfolios with a **browser-based interactive terminal shell**. Built as the primary application shell inside the Next.js 14 App Router, it provides a command-driven experience alongside route-based pages for exploring Rust and Python projects, AI systems, backend services, skills, and work history.

```text
┌──(mandar㉿portfolio)-[~]
└─$ neofetch
       /\_/\          OS: PortfolioOS v1.0 (Next.js 14 / React 18)
      ( o.o )         Host: Mandar Jadhav (@oxyraptor)
       > ^ <          Role: Python & Rust Developer | Backend Engineer | AI/ML
                      Shell: bash (custom interactive terminal)
                      Kernel: TypeScript 5.8 / Tailwind CSS / Framer Motion
                      Uptime: Active & open for high-impact roles
```

---

## ✨ Key Highlights & Features

### 🖥️ 1. Interactive Terminal Shell

- **Terminal-style command interface**: Supports commands like `cd`, `ls`, `cat`, `grep`, `pwd`, `tree`, `history`, `clear`, `neofetch`, and `whoami`.
- **Command History & Autocompletion**: Navigate past commands with `ArrowUp` / `ArrowDown` and explore directories dynamically.
- **Direct Route Navigation**: Typing section names (`about`, `projects`, `skills`, `experience`, `education`, `contact`) navigates to route views while maintaining shell context.
- **Window Management**: Functional macOS-style traffic lights:
  - 🔴 **Red**: Closes the terminal session with a reopen toggle.
  - 🟡 **Yellow**: Minimizes / restores the shell.
  - 🟢 **Green**: Navigates back to the root (`/`) workspace.

### 🤖 2. Integrated AI Assistant ("Morty" REPL)

- Built-in interactive AI agent accessible via the `ai` or `morty` command.
- Understands natural language queries about Mandar's technical background, projects, skill proficiencies, and contact information.

### 🎵 3. Terminal Audio / Music Player

- Embedded audio engine with commands: `music`, `np` (now playing), `play`, `pause`, `next`, `prev`, and `volume [0-100]`.
- Displays real-time audio playback status, elapsed track timelines, and smooth audio transitions.

### 💼 4. In-Depth Project Case Studies

- Dedicated routing for projects with structured technical details: **Problem**, **Solution**, **Architecture**, **Implementation**, **Challenges**, and **Outcome**.

---

## 🚀 Featured Projects

| Project                                                                                  | Domain / Tech Stack                                | Key Highlights                                                                                                                       |
| :--------------------------------------------------------------------------------------- | :------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| **[AI Text Summarization System](#1-ai-text-summarization-system)**                      | GenAI, NLP, Transformers, FastAPI, React, Docker   | Hybrid extractive (TF-IDF + TextRank) & abstractive (DistilBART) summarizer with long-doc chunking & ROUGE evaluation.               |
| **[FastAPI Microservices & Backend Systems](#2-fastapi-microservices--backend-systems)** | FastAPI, SQLAlchemy, PostgreSQL, JWT               | Layered backend services with JWT authentication, file uploads, and middleware-based request tracking.                              |
| **[Heat Sink Optimization System](#3-heat-sink-optimization-system)**                    | ML, CFD Simulation, Django REST, React, TypeScript | Closed-loop AI-CFD engineering optimization system utilizing ML for thermal prediction and inverse geometric design.                 |
| **[Agentic AI System](#4-agentic-ai-system)**                                            | LangGraph, LangChain, Gemini API, Groq, Gradio     | Multi-agent autonomous workflow with multi-step reasoning, tool invocation, and multi-LLM benchmark routing.                         |
| **[Data Science & ML Foundations](#5-data-science--ml-foundations)**                     | Python, Scikit-learn, Statsmodels, Pandas, NumPy   | Statistical modeling, exploratory data analysis, feature interaction diagnosis, and regression inference pipelines.                  |
| **[fein](#6-fein--terminal-music-player)**                                                | Rust, Ratatui, Crossterm, Rodio, Lofty             | Keyboard-driven audio player with metadata, album art, playback controls, and a Goertzel-based live spectrogram.                     |
| **[http-server](#7-http-server--educational-http-server)**                               | Rust standard library, TCP, threads, mpsc          | Learning server with custom request parsing, HTTP/1.1 response serialization, file routes, and a four-worker pool.                   |
| **[reck](#8-reck--early-prototype)**                                                     | Rust, Tokio, Hyper, Clap                           | Early HTTP inspector prototype; request forwarding and traffic capture are not implemented yet.                                      |
| **[Rust-Development](#9-rust-development--learning-project-collection)**                | Rust, Macroquad, Rodio, Lofty                      | Separate Snake game and rudimentary audio-player learning experiments; not a configured root Cargo workspace.                       |

---

### 1. AI Text Summarization System

> **GenAI + NLP + Full Stack Engineering**

- **Problem**: Long-form documents and dense PDF reports require automated processing that retains factual precision without exceeding transformer token limits.
- **Solution**: Developed a hybrid pipeline combining extractive pre-processing (TF-IDF & TextRank) with abstractive generation (DistilBART), powered by document chunking.
- **Architecture**:
  ```text
  [Document / PDF Input]
            │
            ▼
    [Chunking Strategy] ──► [Extractive Filter (TF-IDF + TextRank)]
                                       │
                                       ▼
                         [DistilBART Transformer]
                                       │
                                       ▼
                       [Evaluation Engine (ROUGE Score)]
                                       │
                                       ▼
                          [FastAPI REST APIs] ──► [React UI]
  ```
- **Tech Stack**: `FastAPI`, `React`, `Hugging Face`, `DistilBART`, `Scikit-learn`, `NLTK`, `Docker`, `Python`.

---

### 2. FastAPI Microservices & Backend Systems

> **Modular System Design & API Analytics**

- **Problem**: Backend ecosystems require strict service isolation, authenticated data access, and real-time observability without sacrificing endpoint throughput.
- **Solution**: Built backend systems featuring layered architecture (Router → Service → Schema), JWT-secured user sessions, and middleware request tracking.
- **Architecture**:
  ```text
  [Client Requests] ──► [FastAPI Middleware Logging & Telemetry]
                                       │
                                       ▼
                       [Layered Routers & Schemas]
                                       │
                                       ▼
                       [SQLAlchemy ORM Data Access]
                                       │
                                       ▼
                           [PostgreSQL / SQLite]
  ```
- **Tech Stack**: `FastAPI`, `SQLAlchemy`, `PostgreSQL`, `SQLite`, `JWT Auth`, `Pandas`, `React`, `Streamlit`.

---

### 3. Heat Sink Optimization System

> **Machine Learning + Engineering Physics**

- **Problem**: Traditional Computational Fluid Dynamics (CFD) simulations are computationally intensive, causing bottlenecks in iterative thermal design.
- **Solution**: Implemented ML surrogate models for real-time thermal prediction coupled with an inverse optimization feedback loop via REST APIs.
- **Architecture**:
  ```text
  [Thermal Geometry Params] ──► [ML Thermal Predictor]
                                       │
                                       ▼
                           [Inverse Optimization Loop]
                                       │
                                       ▼
                    [Closed-Loop AI-CFD Django REST APIs]
                                       │
                                       ▼
                        [React + TypeScript Interface]
  ```
- **Tech Stack**: `Django REST Framework`, `React`, `TypeScript`, `Scikit-learn`, `NumPy`, `Python`.

---

### 4. Agentic AI System

> **Autonomous Multi-LLM Workflows & Tool Execution**

- **Problem**: Single-turn prompts fail at multi-step tasks requiring external data ingestion, verification, and dynamic tool orchestration.
- **Solution**: Engineered LangGraph/LangChain agentic workflows capable of stateful multi-step reasoning, dynamic tool calls, and cross-model evaluation (Gemini, Groq, OpenAI).
- **Tech Stack**: `Gemini API`, `LangChain`, `LangGraph`, `Groq`, `Gradio`, `Python`.

---

### 5. Data Science & ML Foundations

> **Statistical Modeling & Quantitative EDA**

- **Problem**: Extracting actionable signals from noisy real-world data requires robust data cleaning, validation of model assumptions, and rigorous metric interpretation.
- **Solution**: Built reproducible statistical workflows for exploratory analysis, feature relationship inspection, and regression modeling.
- **Tech Stack**: `Python`, `Scikit-learn`, `Pandas`, `Statsmodels`, `NumPy`.

---

### 6. fein — Terminal Music Player

> **Rust 2024 • Keyboard-driven TUI**

- **Implementation**: Separates the Ratatui/Crossterm interface, Rodio playback, and Lofty metadata; a dedicated audio thread receives commands over `mpsc`.
- **Audio visualization**: Shares samples through `Arc` and atomic state in an 8,192-sample circular buffer. The live spectrogram uses a Hann window, Goertzel recurrence, 64 logarithmic bands, and bounded 512-frame history; it is not FFT-based.
- **Features**: Supports MP3, FLAC, WAV, OGG, M4A, and AAC; folder playlists list supported files directly in the selected folder. Displays playback progress, tags, and embedded artwork using Kitty, Sixel, or iTerm2 graphics protocols when supported, with a Unicode half-block fallback.
- **Release tooling**: Tagged GitHub Actions releases target Linux x86_64, Windows x86_64 MSVC, Apple Silicon macOS, and Intel macOS, with a Debian package build.
- **Repository**: [oxyraptor/fein](https://github.com/oxyraptor/fein)

---

### 7. http-server — Educational HTTP Server

> **Rust 2024 • Standard library only • Learning project**

- Parses HTTP request lines and headers into a custom request type and serializes HTTP/1.1 status, headers, content length, and response bodies.
- Maps method/path pairs to local HTML routes and includes 400, 404, 405, and 500 response paths.
- Distributes connection handlers through a fixed four-worker thread pool and joins workers during shutdown.
- **Current limits**: Accept loop handles at most two connections, request bodies are not parsed, and routing is limited to the project’s local files and `/sleep`; this is not a production-ready or standards-complete server.
- **Repository**: [oxyraptor/http-server](https://github.com/oxyraptor/http-server)

---

### 8. reck — Early Prototype

> **Rust 2024 • Intended purpose: local webhook / HTTP traffic inspector**

- Implements CLI options for bind host, port, and a forward target, plus a Tokio listener that spawns per-connection Hyper HTTP/1 tasks.
- Defines request, response, and exchange capture models with lossy UTF-8 body conversion; these models are not wired into the handler.
- **Prototype status**: The handler currently returns a fixed `Hello from proxy!` response. It does not forward upstream traffic, capture or display exchanges, or measure latency.
- **Repository**: [oxyraptor/reck](https://github.com/oxyraptor/reck)

---

### 9. Rust-Development — Learning-Project Collection

> **Rust 2024 • Separate experiments, not a unified application**

- **snake**: A small Macroquad 30×30 grid game with arrow-key movement, wraparound, queued turns, random apples, score tracking, and self-collision handling.
- **termix**: A rudimentary music-player experiment with Lofty metadata extraction and Rodio playback commands sent over an `mpsc` channel. It is not the finished `fein` application.
- **Repository structure**: The two projects have separate manifests; there is no root `Cargo.toml` configuring a workspace.
- **Repository**: [oxyraptor/Rust-Development](https://github.com/oxyraptor/Rust-Development)

---

## ⌨️ Terminal Command Manual

The shell features an extensive set of built-in commands:

### 🧭 Navigation & Section Exploration

| Command       | Description                                                       |
| :------------ | :---------------------------------------------------------------- |
| `about`       | Open the About / Bio overview                                     |
| `projects`    | Open the Projects catalog                                         |
| `open <slug>` | Open specific project details (e.g. `open ai-text-summarization`) |
| `skills`      | View technical proficiency breakdown                              |
| `experience`  | Inspect professional experience timeline                          |
| `education`   | View academic background and credentials                          |
| `contact`     | Open contact info and communication channels                      |
| `cd <dir>`    | Change directory (`cd ..`, `cd ~`, `cd projects`)                 |
| `pwd`         | Print working directory                                           |
| `ls [-la]`    | List directory contents and permissions                           |

### 🛠️ Utilities & System Information

| Command           | Description                                         |
| :---------------- | :-------------------------------------------------- |
| `neofetch`        | Display ASCII banner and portfolio environment info |
| `whoami` / `id`   | Display current user persona and roles              |
| `finger`          | View full developer dossier                         |
| `cat <file>`      | Display content of a file (e.g., `cat skills.md`)   |
| `tree`            | Render visual directory tree structure              |
| `history`         | List command history                                |
| `resume`          | Print the generated resume and offer it for download |
| `top` / `ps aux`  | View mock active background processes               |
| `clear` / `reset` | Clear the terminal viewport                         |

### 🤖 AI REPL & 🎵 Music Player

| Command           | Description                               |
| :---------------- | :---------------------------------------- |
| `ai` / `morty`    | Start the interactive AI assistant REPL   |
| `music` / `np`    | Show now-playing audio track and progress |
| `play` / `pause`  | Resume or pause background playback       |
| `next` / `prev`   | Skip to next or previous audio track      |
| `volume <0-100>`  | Adjust or inspect playback volume level   |
| `mute` / `unmute` | Toggle audio mute                         |

---

## 🛠️ Tech Stack & Architecture

```
                               ┌────────────────────────────────┐
                               │       Next.js 14 App Shell     │
                               └───────────────┬────────────────┘
                                               │
                         ┌─────────────────────┴─────────────────────┐
                         ▼                                           ▼
             ┌───────────────────────┐                   ┌───────────────────────┐
             │  Interactive Terminal │                   │ Dynamic Route Views   │
             │   (InteractiveShell)  │                   │ (/about, /projects)   │
             └───────────┬───────────┘                   └───────────┬───────────┘
                         │                                           │
         ┌───────────────┼───────────────┐           ┌───────────────┼───────────────┐
         ▼               ▼               ▼           ▼               ▼               ▼
    [Command Engine] [Audio Player] [Morty AI]  [Project Detail] [Experience]   [Skills Tree]
```

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server & Client Components)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom Terminal Themes
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Audio**: Custom React Audio Context API
- **SEO & Metadata**: Dynamic `sitemap.ts`, `robots.ts`, OpenGraph metadata

---

## 📂 Project Structure

```text
├── app/
│   ├── layout.tsx              # Root layout hosting interactive terminal shell
│   ├── page.tsx                # Home entry route
│   ├── globals.css             # Terminal styling, scanlines, and glow utilities
│   ├── icon.svg                # Terminal favicon
│   ├── robots.ts & sitemap.ts  # SEO and indexing configuration
│   ├── about/                  # About page route
│   ├── projects/               # Projects directory & [slug] dynamic case study routes
│   ├── skills/                 # Skills matrix route
│   ├── experience/             # Work experience route
│   ├── education/              # Education route
│   └── contact/                # Contact route
├── components/
│   ├── terminal/               # Interactive shell, header, prompt, input, background
│   ├── views/                  # Embedded visual components for each section
│   ├── music/                  # Audio player status and controls
│   ├── projects/               # Project cards and detail components
│   ├── skills/                 # Skill category badges
│   └── experience/             # Timeline components
├── data/
│   ├── profile.ts              # Bio, titles, contact data, prompts
│   ├── projects.ts             # Comprehensive project case study definitions
│   ├── skills.ts               # Categorized technical skill tree
│   ├── experience.ts           # Professional career history
│   ├── education.ts            # Academic qualifications
│   └── routes.ts               # Application routes mapping
├── lib/
│   └── audio/                  # AudioContext provider and player hooks
├── public/                     # Static media and assets
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.17+ or higher
- **npm** / **yarn** / **pnpm**
- Set `NEXT_PUBLIC_SITE_URL` to the deployed site origin to enable canonical metadata and sitemap URLs.

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/oxyraptor/Personal-Portfolio.git
   cd Personal-Portfolio
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) (or `http://localhost:3001` if port 3000 is occupied) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

---

## 📬 Contact & Connect

**Mandar Jadhav** — Python & Rust Developer • Backend Engineer • AI/ML

- 📧 **Email**: [mandarjadhav1334@gmail.com](mailto:mandarjadhav1334@gmail.com)
- 💼 **LinkedIn**: [linkedin.com/in/mandar-jadhav](https://www.linkedin.com/in/jadhavmandarnitin/)
- 🐙 **GitHub**: [github.com/mandarjadhav](https://github.com/oxyraptor)
- 📍 **Location**: Nashik, MH, India

---

<div align="center">
  <sub>Engineered with precision using Next.js, TypeScript, and Tailwind CSS. © 2026 Mandar Jadhav.</sub>
</div>
