"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillTree } from "@/data/skills";
import { TerminalHeader } from "@/components/terminal/TerminalHeader";
import { TerminalBackground } from "@/components/terminal/TerminalBackground";
import { TerminalPrompt } from "@/components/terminal/TerminalPrompt";
import { TerminalInput, type TerminalInputHandle } from "@/components/terminal/TerminalInput";
import { AboutView } from "@/components/views/AboutView";
import { ProjectsView } from "@/components/views/ProjectsView";
import { ProjectDetailView } from "@/components/views/ProjectDetailView";
import { SkillsView } from "@/components/views/SkillsView";
import { ExperienceView } from "@/components/views/ExperienceView";
import { EducationView } from "@/components/views/EducationView";
import { ContactView } from "@/components/views/ContactView";
import { useAudioPlayer } from "@/lib/audio/AudioContext";

/* ─── Types ─────────────────────────────────────────────────────────── */

export type HistoryItem =
  | { kind: "boot"; id: string; text: string }
  | {
      kind: "execution";
      id: string;
      cwd: string;
      command: string;
      output?: string | null;
      pageView?:
        | "about"
        | "projects"
        | "skills"
        | "experience"
        | "education"
        | "contact"
        | `projects/${string}`
        | null;
      customPrompt?: string | null;
    };

type WindowState = "open" | "minimized" | "closed";

/* ─── Virtual File System ───────────────────────────────────────────── */

const VALID_SECTIONS = [
  "about",
  "projects",
  "skills",
  "experience",
  "education",
  "contact",
];

const bootMessages = [
  "Initializing portfolio...",
  "Loading profile...",
  "Loading projects...",
  "Loading skills...",
  "Say my name...you god damn right!!!",
  "Yo, Mr. White...",
  "Guess who's back, bitch.",
];

const helpText = `Navigation:
  cd <dir>          Change directory (e.g. cd skills, cd projects, cd ..)
  cd ~ / cd /       Go to root home
  ls [path]         List directory contents
  ls -la            List with permissions and details
  pwd               Print current working directory
  open <section>    Open a portfolio section or project

Portfolio Pages (Direct Navigation):
  about             Open About page
  projects          Open Projects directory
  skills            Open Skills page
  experience        Open Experience timeline
  education         Open Education details
  contact           Open Contact cards

Interactive AI REPL:
  ai / morty        Launch Morty portfolio AI agent

File Reading:
  cat <file>        Read file (e.g. cat skills.md, cat README.md)
  less <file>       Same as cat
  head <file>       Show first few lines of a file
  grep <pattern>    Search content
  find . -name      Search file tree

Identity & System:
  whoami            Display identity and roles
  id                Show UID/GID/groups
  finger            Show full developer profile
  uname -a          System architecture info
  hostname          Show hostname
  uptime            Session uptime
  neofetch          Portfolio system info with ASCII art

Utilities:
  clear / reset     Clear terminal history
  history           Show command history
  alias             Show shell aliases
  env               Show environment variables
  echo <text>       Print text
  date              Current date & time
  cal               Calendar view
  tree              Display directory tree
  resume            Download / view resume
  ps aux            Running processes
  top               System monitor
  help / man        Show this help manual

Music Player:
  music / np        Show now playing track info & progress
  play              Start / resume audio playback
  pause / stop      Pause audio playback
  next / prev       Skip to next / previous track
  volume [0-100]    Adjust or view audio volume
  mute / unmute     Toggle mute state`;

/* ─── Filesystem Helpers ────────────────────────────────────────────── */

function normalizePath(raw: string): string {
  if (!raw || raw === "/" || raw === "~" || raw === "/home/mandar") {
    return "/";
  }
  const clean = raw.replace(/^\/home\/mandar/, "").replace(/^~/, "");
  const trimmed = clean.startsWith("/") ? clean : `/${clean}`;
  return trimmed.replace(/\/+$/, "") || "/";
}

function promptPathFromNormalized(normPath: string): string {
  return normPath === "/" ? "~" : `~${normPath}`;
}

function getSemanticTopic(raw: string): string {
  const q = raw.toLowerCase().trim();
  if (
    q.includes("mandar") ||
    q.includes("who are you") ||
    q.includes("about you") ||
    q.includes("who is") ||
    q.includes("bio") ||
    q.includes("intro")
  ) {
    return "who_is_mandar";
  }
  if (
    q.includes("skill") ||
    q.includes("technolog") ||
    q.includes("stack") ||
    q.includes("good at") ||
    q.includes("python") ||
    q.includes("backend") ||
    q.includes("fastapi") ||
    q.includes("django") ||
    q.includes("tools")
  ) {
    return "skills";
  }
  if (
    q.includes("deepfake") ||
    q.includes("audio detection") ||
    q.includes("convnext") ||
    q.includes("grad-cam") ||
    q.includes("spectrogram")
  ) {
    return "deepfake";
  }
  if (q.includes("summariz") || q.includes("distilbart")) {
    return "summarization";
  }
  if (q.includes("microservice") || q.includes("analytics") || q.includes("jwt")) {
    return "microservices";
  }
  if (q.includes("heat sink") || q.includes("thermal") || q.includes("cfd")) {
    return "heatsink";
  }
  if (q.includes("agentic") || q.includes("langgraph") || q.includes("multi-llm")) {
    return "agentic";
  }
  if (q.includes("kumbh") || q.includes("crowd")) {
    return "kumbh";
  }
  if (q.includes("project") || q.includes("portfolio") || q.includes("built")) {
    return "projects";
  }
  if (
    q.includes("experience") ||
    q.includes("job") ||
    q.includes("internship") ||
    q.includes("work") ||
    q.includes("nerdtech")
  ) {
    return "experience";
  }
  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("degree") ||
    q.includes("gpa") ||
    q.includes("grade") ||
    q.includes("sppu")
  ) {
    return "education";
  }
  if (q.includes("resume") || q.includes("cv")) {
    return "resume";
  }
  if (
    q.includes("why hire") ||
    q.includes("why should i hire") ||
    q.includes("suitable") ||
    q.includes("why mandar") ||
    q.includes("hire")
  ) {
    return "why_hire";
  }
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return "contact";
  }
  if (q.includes("batman") || q.includes("bruce wayne") || q.includes("dark knight")) {
    return "batman";
  }
  if (q.includes("rick") || q.includes("morty")) {
    return "rick_morty";
  }
  if (q.includes("breaking bad") || q.includes("walter white") || q.includes("heisenberg")) {
    return "breaking_bad";
  }
  if (q.includes("interstellar")) {
    return "interstellar";
  }
  if (q.includes("matrix") || q.includes("neo") || q.includes("morpheus")) {
    return "matrix";
  }
  if (q.includes("inception")) {
    return "inception";
  }
  if (
    q.includes("mcu") ||
    q.includes("marvel") ||
    q.includes("avengers") ||
    q.includes("iron man") ||
    q.includes("spider-man") ||
    q.includes("thanos")
  ) {
    return "marvel";
  }
  if (q.includes("star wars") || q.includes("darth vader") || q.includes("jedi")) {
    return "star_wars";
  }
  if (
    q.includes("anime") ||
    q.includes("goku") ||
    q.includes("naruto") ||
    q.includes("titan") ||
    q.includes("one piece")
  ) {
    return "anime";
  }
  return q.replace(/[^a-z0-9]/g, "");
}

function shellPathFromNormalized(normPath: string): string {
  return normPath === "/" ? "/home/mandar" : `/home/mandar${normPath}`;
}

function resolvePath(currentNormPath: string, targetPath: string): string {
  const t = targetPath.trim();
  if (!t || t === "~" || t === "/home/mandar" || t === "/") return "/";
  if (t.startsWith("/home/mandar")) return normalizePath(t);
  if (t.startsWith("~")) return normalizePath(t);
  if (t.startsWith("/")) return normalizePath(t);

  const parts = t.split("/").filter(Boolean);
  const currentParts = currentNormPath.split("/").filter(Boolean);

  for (const part of parts) {
    if (part === ".") continue;
    if (part === "..") {
      currentParts.pop();
    } else {
      currentParts.push(part);
    }
  }

  return currentParts.length === 0 ? "/" : `/${currentParts.join("/")}`;
}

function getDirectoryContents(normPath: string): { dirs: string[]; files: string[] } {
  if (normPath === "/") {
    return {
      dirs: ["about", "projects", "skills", "experience", "education", "contact"],
      files: [
        "about.md",
        "projects.md",
        "skills.md",
        "experience.md",
        "education.md",
        "contact.md",
        "resume.md",
        "README.md",
      ],
    };
  }

  if (normPath === "/skills") {
    return {
      dirs: ["languages", "backend", "frontend", "databases", "ai_ml", "tools"],
      files: ["README.md", "skills.md"],
    };
  }

  if (normPath.startsWith("/skills/")) {
    const category = normPath.replace(/^\/skills\//, "");
    const group = skillTree.find(
      (g) => g.name.toLowerCase() === category.toLowerCase() || g.name.toLowerCase().replace(/_/g, "-") === category.toLowerCase(),
    );
    const files = group ? group.items.map((it) => `${it.toLowerCase().replace(/[^a-z0-9]/g, "-")}.txt`) : [];
    return { dirs: [], files: ["README.md", ...files] };
  }

  if (normPath === "/projects") {
    return {
      dirs: projects.map((p) => p.slug),
      files: ["README.md", "projects.md"],
    };
  }

  if (normPath.startsWith("/projects/")) {
    const slug = normPath.replace(/^\/projects\//, "");
    const exists = projects.some((p) => p.slug === slug);
    if (exists) {
      return {
        dirs: [],
        files: [
          "problem.md",
          "solution.md",
          "architecture.txt",
          "stack.txt",
          "challenges.md",
          "outcome.md",
          "README.md",
        ],
      };
    }
  }

  if (normPath === "/experience") {
    return {
      dirs: [],
      files: [
        "nerdtech-llc.md",
        "next-in-soft.md",
        "nmscdcl-smart-city.md",
        "README.md",
        "experience.md",
      ],
    };
  }

  if (normPath === "/education") {
    return {
      dirs: [],
      files: ["degree.md", "coursework.md", "grades.md", "README.md", "education.md"],
    };
  }

  if (normPath === "/about") {
    return {
      dirs: [],
      files: ["bio.md", "profile.md", "README.md", "about.md"],
    };
  }

  if (normPath === "/contact") {
    return {
      dirs: [],
      files: ["email.txt", "phone.txt", "github.url", "linkedin.url", "README.md", "contact.md"],
    };
  }

  return { dirs: [], files: [] };
}

function getFileContent(normPath: string, fileName: string): string | null {
  const cleanName = fileName.replace(/^\.\//, "");
  const effectivePath = resolvePath(normPath, cleanName);

  // Root level files
  if (cleanName === "about.md" || cleanName === "about") {
    return [
      `# ${profile.name}`,
      profile.role.join(" · "),
      "",
      profile.intro,
      "",
      `Location : ${profile.location}`,
      `GitHub   : ${profile.github}`,
      `Email    : ${profile.email}`,
    ].join("\n");
  }

  if (cleanName === "skills.md" || cleanName === "skills") {
    return skillTree
      .map((g) => `${g.name.padEnd(14)} ${g.items.join(" · ")}`)
      .join("\n");
  }

  if (cleanName === "projects.md" || cleanName === "projects") {
    return projects
      .map(
        (p, i) =>
          `${String(i + 1).padStart(2)}. ${p.name}\n    Tech : ${p.technologies.join(", ")}\n    Desc : ${p.problem}`,
      )
      .join("\n\n");
  }

  if (cleanName === "experience.md" || cleanName === "experience") {
    return experience
      .map((e) =>
        [`[${e.year}] ${e.title} @ ${e.company}`, ...e.notes.map((n) => `       · ${n}`)].join("\n"),
      )
      .join("\n\n");
  }

  if (cleanName === "education.md" || cleanName === "education") {
    return [
      `Degree     : ${education.degree}`,
      `University : ${education.university}`,
      `Location   : ${education.location}`,
      `Graduation : ${education.graduationDate}`,
      `Grades     : ${education.grades}`,
      `Coursework : ${education.coursework.join(", ")}`,
    ].join("\n");
  }

  if (cleanName === "contact.md" || cleanName === "contact") {
    return [
      `Email    : ${profile.email}`,
      `Phone    : ${profile.phone}`,
      `GitHub   : ${profile.github}`,
      `LinkedIn : ${profile.linkedin}`,
      `Location : ${profile.location}`,
    ].join("\n");
  }

  if (cleanName === "resume.md" || cleanName === "resume") {
    return [
      `=== RESUME : ${profile.name} ===`,
      `Roles    : ${profile.role.join(" · ")}`,
      `Location : ${profile.location}`,
      `Contact  : ${profile.email} | ${profile.phone}`,
      "",
      "--- SUMMARY ---",
      profile.summary,
      "",
      "--- EXPERIENCE ---",
      ...experience.map((e) => `* [${e.year}] ${e.title} @ ${e.company} (${e.location || ""})\n${e.notes.map((n) => `    - ${n}`).join("\n")}`),
      "",
      "--- EDUCATION ---",
      `* ${education.degree}, ${education.university} (Graduation: ${education.graduationDate})`,
      `  Grades: ${education.grades}`,
      "",
      "--- SKILLS ---",
      ...skillTree.map((s) => `* ${s.name.toUpperCase()}: ${s.items.join(", ")}`),
      "",
      "--- PROJECTS ---",
      ...projects.flatMap((project) =>
        project.resumeHighlights?.length
          ? [
              `* ${project.name}`,
              ...project.resumeHighlights.map((highlight) => `  - ${highlight}`),
            ]
          : [],
      ),
    ].join("\n");
  }

  if (cleanName === "README.md") {
    if (normPath === "/") {
      return `Mandar Jadhav — Developer Portfolio\nType 'help' to see all commands, or type 'skills', 'projects', 'about' to navigate.`;
    }
    if (normPath === "/skills") {
      return `Skills and technologies categorized by domain:\n${skillTree.map((g) => `* ${g.name}: ${g.items.join(", ")}`).join("\n")}`;
    }
    if (normPath === "/projects") {
      return `Portfolio Projects:\n${projects.map((p) => `* ${p.name} (${p.slug}) - ${p.technologies.slice(0, 3).join(", ")}`).join("\n")}`;
    }
    if (normPath.startsWith("/projects/")) {
      const slug = normPath.replace(/^\/projects\//, "");
      const p = projects.find((x) => x.slug === slug);
      if (p) {
        return `# ${p.name}\n\nProblem:\n${p.problem}\n\nSolution:\n${p.solution}\n\nStack:\n${p.technologies.join(", ")}`;
      }
    }
    if (normPath === "/about") {
      return `${profile.name} - ${profile.role.join(" · ")}\n${profile.summary}`;
    }
    if (normPath === "/contact") {
      return `Get in touch:\nEmail: ${profile.email}\nGitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`;
    }
    if (normPath === "/experience") {
      return experience.map((e) => `${e.year}: ${e.title} @ ${e.company}`).join("\n");
    }
    if (normPath === "/education") {
      return `${education.degree} - ${education.university}`;
    }
  }

  // Inside /skills
  if (normPath === "/skills" || normPath.startsWith("/skills/")) {
    const group = skillTree.find(
      (g) => g.name.toLowerCase() === cleanName.replace(/\.txt$/, "").toLowerCase(),
    );
    if (group) {
      return `${group.name.toUpperCase()}:\n${group.items.map((it) => `  · ${it}`).join("\n")}`;
    }
  }

  // Inside /projects/[slug]
  if (normPath.startsWith("/projects/")) {
    const slug = normPath.replace(/^\/projects\//, "");
    const project = projects.find((p) => p.slug === slug);
    if (project) {
      if (cleanName === "problem.md") return project.problem;
      if (cleanName === "solution.md") return project.solution;
      if (cleanName === "architecture.txt") return project.architecture;
      if (cleanName === "stack.txt") return project.technologies.join("\n");
      if (cleanName === "challenges.md") return project.challenges;
      if (cleanName === "outcome.md") return project.outcome;
    }
  }

  // Inside /education
  if (normPath === "/education") {
    if (cleanName === "degree.md") return `${education.degree}\n${education.university}\nGraduation: ${education.graduationDate}`;
    if (cleanName === "coursework.md") return `Relevant Coursework:\n${education.coursework.map((c) => `  * ${c}`).join("\n")}`;
    if (cleanName === "grades.md") return `Academic Performance:\n${education.grades}`;
  }

  // Inside /experience
  if (normPath === "/experience") {
    const exp = experience.find((e) =>
      e.company.toLowerCase().replace(/[^a-z0-9]/g, "-").includes(cleanName.replace(/\.md$/, "")),
    );
    if (exp) {
      return `[${exp.year}] ${exp.title} @ ${exp.company} (${exp.location || ""})\n${exp.notes.map((n) => `  * ${n}`).join("\n")}`;
    }
  }

  // Inside /contact
  if (normPath === "/contact") {
    if (cleanName === "email.txt") return profile.email;
    if (cleanName === "phone.txt") return profile.phone;
    if (cleanName === "github.url") return profile.github;
    if (cleanName === "linkedin.url") return profile.linkedin;
  }

  // Direct project file from root or elsewhere
  const matchedProject = projects.find((p) => p.slug === cleanName);
  if (matchedProject) {
    return `# ${matchedProject.name}\n\nStack: ${matchedProject.technologies.join(", ")}\n\n${matchedProject.problem}`;
  }

  return null;
}

function parseCommand(raw: string) {
  const parts = raw.trim().split(/\s+/);
  const base = parts[0] ?? "";
  const args = parts.slice(1);
  const flags = args.filter((a) => a.startsWith("-"));
  const target = args.filter((a) => !a.startsWith("-")).join(" ");
  return { base, args, flags, target };
}

function getNeofetch(normPath: string): string {
  const art = [
    `                        \\`,
    `      '.                 \\.`,
    `       '.                "\\`,
    `       ::                  \\\\`,
    `       " .                 ".\\`,
    `        ""    ;.   ,        " .`,
    `        ".~   ."-  .^  .     \\ \\`,
    `     -.._" \\   \\ \\  \\\\  \\    "  \\`,
    `       "."\\ \\._ ) \\ ) \\.)\\-\\..\\  :`,
    `         ""\\ ",\\"_.);-.).) )) "~~).`,
    ` ~"~~.._    '  -"         ""~.)    "~,`,
    `  ""~.  ""~~)". "-,           ",.""""" "~.`,
    `      " ..~"," '-'"~~...___.~""  "~.     ~.`,
    `       ."  ."      _.~~"""".,       "~.   "~~~.~.  _..._`,
    `     ."    |       '. (  () )";>       ""~.      "(.___.)..`,
    `    /      "       ..""~~~~""_.~  ....._.  "~.             ""~.`,
    `   "     ___\\~-      """"""""    "       ""~~."""":==>..        "~.`,
    ` ."          \\_~               .              "~((####)) ..       ".`,
    `.|       _.-"", /          ..~"                  ""~~~"    ""~~~~~  :>`,
    `              /".                       .~"~~..___............~;>~""`,
    `           .~"  "~.         "-~~....--""__________,,....~~~~"""`,
    `                   "--""~~..._____,..~~"`,
    `                  ."`,
    `                  |`,
  ];

  const info = [
    "mandar@portfolio",
    "─────────────────",
    "OS:        ChadOS",
    "HOST:      ModiGigaChad",
    "RUNTIME:   67hrs",
    "SHELL:     bash 6.7",
    "WM:        Diddy Machine ",
    "",
    "MANDAR JADHAV",
    "python · backend · ai/ml· 3D",
    "",
    "BACKEND:   FastAPI / Django",
    "AI / ML:   LangGraph / PyTorch",
    "DATABASE:  PostgreSQL / SQLite",
    "APIs:      REST / Microservices",
    "",
    `PATH:      ${shellPathFromNormalized(normPath)}`,
    "USER:      Mandar",
    "STATUS:    ● ONLINE",
  ];

  const maxLines = Math.max(art.length, info.length);
  const lines: string[] = [];
  for (let i = 0; i < maxLines; i++) {
    const artLine = (art[i] ?? "").padEnd(74);
    const infoLine = info[i] ?? "";
    lines.push(infoLine ? `${artLine}${infoLine}` : (art[i] ?? ""));
  }
  return lines.join("\n");
}

function getMobileNeofetch(normPath: string): string {
  return [
    "┌──────────────────────────────────────┐",
    "│  MJ // PORTFOLIO OS (v6.7)           │",
    "│  Mandar Jadhav · Backend & AI/ML     │",
    "└──────────────────────────────────────┘",
    "OS:        ChadOS (Linux 5.15)",
    "HOST:      ModiGigaChad",
    "RUNTIME:   67hrs",
    "SHELL:     bash 6.7",
    "WM:        Diddy Machine",
    "",
    "MANDAR JADHAV",
    "python · backend · ai/ml · 3D",
    "",
    "BACKEND:   FastAPI / Django",
    "AI / ML:   LangGraph / PyTorch",
    "DATABASE:  PostgreSQL / SQLite",
    "APIs:      REST / Microservices",
    "",
    `PATH:      ${shellPathFromNormalized(normPath)}`,
    "USER:      Mandar",
    "STATUS:    ● ONLINE",
  ].join("\n");
}

/* ─── Page View Renderer ────────────────────────────────────────────── */

function renderPageView(
  pageView: string,
  onNavigate: (path: string) => void,
): ReactNode {
  if (pageView === "about") return <AboutView onNavigate={onNavigate} />;
  if (pageView === "projects") return <ProjectsView onNavigate={onNavigate} />;
  if (pageView === "skills") return <SkillsView onNavigate={onNavigate} />;
  if (pageView === "experience") return <ExperienceView onNavigate={onNavigate} />;
  if (pageView === "education") return <EducationView onNavigate={onNavigate} />;
  if (pageView === "contact") return <ContactView onNavigate={onNavigate} />;
  if (pageView.startsWith("projects/")) {
    const slug = pageView.replace(/^projects\//, "");
    return <ProjectDetailView slug={slug} onNavigate={onNavigate} />;
  }
  return null;
}

/* ─── Main Component ────────────────────────────────────────────────── */

export function InteractiveShell({ children }: { children?: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const audioPlayer = useAudioPlayer();
  const initialPathRef = useRef(pathname || "/");

  const [currentPath, setCurrentPath] = useState<string>(normalizePath(pathname || "/"));
  const [windowState, setWindowState] = useState<WindowState>("open");
  const [bootComplete, setBootComplete] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [command, setCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [pendingAction, setPendingAction] = useState<"resume_download" | null>(null);

  /* ── Morty AI REPL State ─────────────────────────────────────────── */
  const [isAiMode, setIsAiMode] = useState(false);
  const [aiSessionHistory, setAiSessionHistory] = useState<
    Array<{ role: "user" | "morty"; content: string }>
  >([]);
  const [aiRepetitions, setAiRepetitions] = useState<Record<string, number>>({});
  const [isAiLoading, setIsAiLoading] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const activeRequestIdRef = useRef<string | null>(null);
  const currentActiveTurnIdRef = useRef<string | null>(null);

  const inputRef = useRef<TerminalInputHandle | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const locationLabel = useMemo(
    () => promptPathFromNormalized(currentPath),
    [currentPath],
  );

  /* ── Sync with browser URL changes (e.g. Back/Forward) ───────────────── */
  useEffect(() => {
    const norm = normalizePath(pathname || "/");
    setCurrentPath(norm);
  }, [pathname]);

  /* ── Navigation helper used by shell and child views ───────────────── */
  const handleNavigate = (dest: string) => {
    const clean = dest.startsWith("/") ? dest : `/${dest}`;
    const norm = normalizePath(clean);
    const promptPath = locationLabel;

    // Determine what page view to render
    let pageKey:
      | "about"
      | "projects"
      | "skills"
      | "experience"
      | "education"
      | "contact"
      | `projects/${string}`
      | null = null;

    if (norm === "/about") pageKey = "about";
    else if (norm === "/projects") pageKey = "projects";
    else if (norm === "/skills") pageKey = "skills";
    else if (norm === "/experience") pageKey = "experience";
    else if (norm === "/education") pageKey = "education";
    else if (norm === "/contact") pageKey = "contact";
    else if (norm.startsWith("/projects/")) {
      pageKey = norm.replace(/^\//, "") as `projects/${string}`;
    }

    const commandText = norm.startsWith("/projects/")
      ? `open ${norm.replace(/^\//, "")}`
      : norm.replace(/^\//, "") || "cd ~";

    setHistory((prev) => [
      ...prev,
      {
        kind: "execution",
        id: `nav-${Date.now()}-${Math.random()}`,
        cwd: promptPath,
        command: commandText,
        pageView: pageKey,
      },
    ]);

    setCommandHistory((prev) => [...prev, commandText]);
    setCurrentPath(norm);

    if (typeof window !== "undefined") {
      window.history.pushState(null, "", norm);
    }
  };

  /* ── Boot Sequence ───────────────────────────────────────────────── */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const initialNorm = normalizePath(initialPathRef.current);

    const initialEntries: HistoryItem[] = [];

    if (initialNorm === "/") {
      initialEntries.push({
        kind: "execution",
        id: "init-neofetch",
        cwd: "~",
        command: "neofetch",
        output: getNeofetch("/"),
      });
    } else {
      let pageKey:
        | "about"
        | "projects"
        | "skills"
        | "experience"
        | "education"
        | "contact"
        | `projects/${string}`
        | null = null;

      if (initialNorm === "/about") pageKey = "about";
      else if (initialNorm === "/projects") pageKey = "projects";
      else if (initialNorm === "/skills") pageKey = "skills";
      else if (initialNorm === "/experience") pageKey = "experience";
      else if (initialNorm === "/education") pageKey = "education";
      else if (initialNorm === "/contact") pageKey = "contact";
      else if (initialNorm.startsWith("/projects/")) {
        pageKey = initialNorm.replace(/^\//, "") as `projects/${string}`;
      }

      initialEntries.push(
        {
          kind: "execution",
          id: "init-neofetch",
          cwd: "~",
          command: "neofetch",
          output: getNeofetch(initialNorm),
        },
        {
          kind: "execution",
          id: "init-page",
          cwd: "~",
          command: initialNorm.replace(/^\//, ""),
          pageView: pageKey,
        },
      );
    }

    if (reduced) {
      setHistory([
        ...bootMessages.map((text, i): HistoryItem => ({
          kind: "boot",
          id: `boot-${i}`,
          text,
        })),
        ...initialEntries,
      ]);
      setBootComplete(true);
      return;
    }

    setBootComplete(false);
    setHistory([]);

    let index = 0;
    const timer = window.setInterval(() => {
      const msg = bootMessages[index];
      if (!msg) {
        clearInterval(timer);
        setHistory((prev) => [...prev, ...initialEntries]);
        setBootComplete(true);
        return;
      }
      setHistory((prev) => [
        ...prev,
        { kind: "boot", id: `boot-${index}`, text: msg },
      ]);
      index += 1;
    }, 180);

    return () => {
      clearInterval(timer);
    };
  }, []);

  /* ── Auto-scroll to bottom on interaction ────────────────────────── */
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [history, bootComplete]);

  /* ── Auto-focus input ────────────────────────────────────────────── */
  /* ── Auto-focus input when ready ────────────────────────────────── */
  useEffect(() => {
    if (bootComplete && !isAiLoading && windowState === "open") {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [bootComplete, currentPath, windowState, isAiLoading, isAiMode]);

  /* ── AI Request Cancellation & Exit Handlers ─────────────────────── */
  const handleCancelAiRequest = useCallback(() => {
    if (activeRequestIdRef.current) {
      abortControllerRef.current?.abort();
      const turnId = currentActiveTurnIdRef.current;
      activeRequestIdRef.current = null;
      currentActiveTurnIdRef.current = null;
      if (turnId) {
        setHistory((prev) =>
          prev.map((item) =>
            item.id === turnId
              ? { ...item, output: "Morty:\nRequest cancelled." }
              : item
          )
        );
      }
      setIsAiLoading(false);
      setCommand("");
    }
  }, []);

  const handleExitAiMode = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    activeRequestIdRef.current = null;
    currentActiveTurnIdRef.current = null;
    setIsAiLoading(false);
    setIsAiMode(false);
    setCommand("");
    setHistory((prev) => [
      ...prev,
      {
        kind: "execution",
        id: `ctrlx-${Date.now()}`,
        cwd: "",
        customPrompt: ">>",
        command: "^X",
        output: "Leaving Morty mode...",
      },
    ]);
  }, []);

  /* ── Global Key Listener during AI Generation (Ctrl+C / Ctrl+X) ─── */
  useEffect(() => {
    if (!isAiLoading) return;

    const handleWindowKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.ctrlKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        handleCancelAiRequest();
        return;
      }
      if (e.ctrlKey && (e.key === "x" || e.key === "X")) {
        e.preventDefault();
        handleExitAiMode();
        return;
      }
      // Block Enter or other inputs from submitting
      if (e.key === "Enter") {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleWindowKeyDown);
    return () => window.removeEventListener("keydown", handleWindowKeyDown);
  }, [isAiLoading, handleCancelAiRequest, handleExitAiMode]);

  /* ── Window actions ──────────────────────────────────────────────── */
  const openHome = () => {
    if (isAiLoading) {
      handleCancelAiRequest();
    }
    setIsAiMode(false);
    setCurrentPath("/");
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", "/");
    }
    setWindowState("open");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  /* ── Command Execution Engine ────────────────────────────────────── */
  const runCommand = async (rawInput: string) => {
    // Strictly prevent concurrent or duplicate AI requests
    if (isAiLoading || activeRequestIdRef.current) return;

    const value = rawInput.trim();
    if (!value) return;

    /* ── Inside Morty AI REPL Mode ───────────────────────────────── */
    if (isAiMode) {
      setCommandHistory((prev) => [...prev, value]);
      setHistoryIndex(null);

      const lower = value.toLowerCase();

      if (lower === "exit") {
        setHistory((prev) => [
          ...prev,
          {
            kind: "execution",
            id: `ai-exit-${Date.now()}`,
            cwd: "",
            customPrompt: ">>",
            command: "exit",
            output: "Leaving Morty mode...",
          },
        ]);
        setIsAiMode(false);
        return;
      }

      if (lower === "clear" || lower === "reset") {
        setHistory([
          {
            kind: "execution",
            id: `ai-clear-${Date.now()}`,
            cwd: "",
            customPrompt: ">>",
            command: "clear",
            output: "Morty v1.0\nReady.\nType 'exit' or press Ctrl+X to leave.",
          },
        ]);
        return;
      }

      if (lower === "help") {
        setHistory((prev) => [
          ...prev,
          {
            kind: "execution",
            id: `ai-help-${Date.now()}`,
            cwd: "",
            customPrompt: ">>",
            command: "help",
            output: "Morty commands:\n\nexit      Leave Morty mode\nclear     Clear conversation output\nhelp      Show available commands",
          },
        ]);
        return;
      }

      // User asked a question in AI mode
      const topic = getSemanticTopic(value);
      const currentRep = aiRepetitions[topic] || 0;
      setAiRepetitions((prev) => ({ ...prev, [topic]: currentRep + 1 }));

      const execId = `ai-turn-${Date.now()}-${Math.random()}`;
      const reqId = `req-${Date.now()}-${Math.random()}`;
      activeRequestIdRef.current = reqId;
      currentActiveTurnIdRef.current = execId;

      setHistory((prev) => [
        ...prev,
        {
          kind: "execution",
          id: execId,
          cwd: "",
          customPrompt: ">>",
          command: value,
          output: "Morty:\nThinking...",
        },
      ]);

      setIsAiLoading(true);
      const controller = new AbortController();
      abortControllerRef.current = controller;

      // 25-second timeout safeguard
      const timeoutId = setTimeout(() => {
        if (activeRequestIdRef.current === reqId) {
          controller.abort();
          activeRequestIdRef.current = null;
          currentActiveTurnIdRef.current = null;
          setHistory((prev) =>
            prev.map((item) =>
              item.id === execId
                ? {
                    ...item,
                    output: "Morty:\nUhh... this is taking way too long.\n\nRequest timed out.",
                  }
                : item
            )
          );
          setIsAiLoading(false);
        }
      }, 25000);

      try {
        const res = await fetch("/api/morty", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: value,
            history: aiSessionHistory,
            repetitionCount: currentRep,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        // Discard if request was cancelled or replaced
        if (activeRequestIdRef.current !== reqId) {
          return;
        }

        const data = await res.json();
        const answer = data?.response || "Uhh... I didn't get that. Try asking again!";

        setHistory((prev) =>
          prev.map((item) =>
            item.id === execId
              ? { ...item, output: `Morty:\n${answer}` }
              : item
          )
        );

        setAiSessionHistory((prev) => [
          ...prev,
          { role: "user", content: value },
          { role: "morty", content: answer },
        ]);
      } catch (err: any) {
        clearTimeout(timeoutId);
        if (activeRequestIdRef.current === reqId && err.name !== "AbortError") {
          setHistory((prev) =>
            prev.map((item) =>
              item.id === execId
                ? {
                    ...item,
                    output: "Morty:\nUhh... something broke while I was trying to think.\n\nError:\nConnection failed. Try asking again!",
                  }
                : item
            )
          );
        }
      } finally {
        if (activeRequestIdRef.current === reqId) {
          activeRequestIdRef.current = null;
          currentActiveTurnIdRef.current = null;
          setIsAiLoading(false);
          abortControllerRef.current = null;
        }
      }
      return;
    }

    const { base, args, flags, target } = parseCommand(value);
    const activePromptPath = locationLabel;
    const executionId = `exec-${Date.now()}-${Math.random()}`;

    setCommandHistory((prev) => [...prev, value]);
    setHistoryIndex(null);

    /* ── Helper to append execution ───────────────────────────────── */
    const record = (
      output?: string | null,
      pageView?:
        | "about"
        | "projects"
        | "skills"
        | "experience"
        | "education"
        | "contact"
        | `projects/${string}`
        | null,
      newPath?: string,
      customPrompt?: string | null,
    ) => {
      setHistory((prev) => [
        ...prev,
        {
          kind: "execution",
          id: executionId,
          cwd: activePromptPath,
          command: value,
          output: output || null,
          pageView: pageView || null,
          customPrompt: customPrompt || null,
        },
      ]);

      if (newPath !== undefined) {
        setCurrentPath(newPath);
        if (typeof window !== "undefined") {
          window.history.pushState(null, "", newPath);
        }
      }
    };

    if (pendingAction === "resume_download") {
      setPendingAction(null);
      const isYes = value.toLowerCase() === "y" || value.toLowerCase() === "yes";
      
      if (isYes) {
        // Trigger download
        const resumeContent = getFileContent("/", "resume.md") || "";
        const blob = new Blob([resumeContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Mandar_Jadhav_Resume.md';
        a.click();
        URL.revokeObjectURL(url);
        
        record("Downloading resume...", null, undefined, "Download resume? (y/n):");
      } else {
        record("Download cancelled.", null, undefined, "Download resume? (y/n):");
      }
      return;
    }

    switch (base) {
      /* ── Help / Manual ────────────────────────────────────────── */
      case "help":
      case "man":
        if (base === "man" && target) {
          record(`No manual entry for ${target}. Try: help`);
        } else {
          record(helpText);
        }
        return;

      /* ── Identity ─────────────────────────────────────────────── */
      case "whoami":
        record([profile.name, ...profile.role].join("\n"));
        return;

      case "id":
        record(
          "uid=1000(mandar) gid=1000(mandar) groups=1000(mandar),27(sudo),1001(python),1002(fastapi),1003(django),1004(aiml)",
        );
        return;

      case "finger":
        record(
          [
            `Login: mandar                    Name: ${profile.name}`,
            `Directory: /home/mandar          Shell: /bin/bash`,
            `Location: ${profile.location}`,
            `Phone: ${profile.phone}`,
            `Roles: ${profile.role.join(", ")}`,
            `GitHub: ${profile.github}`,
            `LinkedIn: ${profile.linkedin}`,
            `Email: ${profile.email}`,
          ].join("\n"),
        );
        return;

      /* ── pwd ──────────────────────────────────────────────────── */
      case "pwd":
        record(shellPathFromNormalized(currentPath));
        return;

      /* ── ls ───────────────────────────────────────────────────── */
      case "ls": {
        const isLong =
          flags.includes("-l") ||
          flags.includes("-la") ||
          flags.includes("-al") ||
          flags.includes("-lh");
        const targetPath = target
          ? resolvePath(currentPath, target)
          : currentPath;
        const contents = getDirectoryContents(targetPath);

        if (!contents.dirs.length && !contents.files.length) {
          record(`ls: cannot access '${target}': No such file or directory`);
          return;
        }

        if (isLong) {
          const now = new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
          });
          const dirRows = contents.dirs.map(
            (d) => `drwxr-xr-x  2 mandar mandar  4096 ${now} ${d}/`,
          );
          const fileRows = contents.files.map(
            (f) => `-rw-r--r--  1 mandar mandar  1024 ${now} ${f}`,
          );
          const allRows = [...dirRows, ...fileRows];
          record(`total ${allRows.length * 4}\n${allRows.join("\n")}`);
        } else {
          const dirsFormatted = contents.dirs.map((d) => `${d}/`);
          const all = [...dirsFormatted, ...contents.files];
          record(all.join("  "));
        }
        return;
      }

      /* ── cd (Changes Working Directory ONLY, NO Webpage Dump) ─── */
      case "cd": {
        const dest = target || args[0] || "";
        if (!dest || dest === "~" || dest === "/home/mandar" || dest === "/") {
          record(null, null, "/");
          return;
        }

        const resolved = resolvePath(currentPath, dest);
        const contents = getDirectoryContents(resolved);

        if (contents.dirs.length || contents.files.length || resolved === "/") {
          record(null, null, resolved);
        } else {
          record(`bash: cd: ${dest}: No such file or directory`);
        }
        return;
      }

      /* ── open / direct navigation aliases ─────────────────────── */
      case "open": {
        const dest = target || args[0] || "";
        if (!dest || dest === "~" || dest === "/" || dest === "home") {
          record(null, null, "/");
          return;
        }

        const resolved = resolvePath(currentPath, dest);
        const section = resolved.replace(/^\//, "");

        if (VALID_SECTIONS.includes(section)) {
          record(null, section as any, resolved);
          return;
        }

        if (section.startsWith("projects/")) {
          record(null, section as any, resolved);
          return;
        }

        // Try reading if it's a file
        const fileData = getFileContent(currentPath, dest);
        if (fileData) {
          record(fileData);
          return;
        }

        record(`open: cannot open '${dest}': No such file or directory`);
        return;
      }

      /* ── Direct Page Commands (renders actual portfolio page) ─── */
      case "about":
      case "projects":
      case "skills":
      case "experience":
      case "education":
      case "contact": {
        record(null, base, `/${base}`);
        return;
      }

      /* ── cat / less / head / more ─────────────────────────────── */
      case "cat":
      case "less":
      case "more": {
        if (!target) {
          record(`${base}: missing operand. Try: cat README.md`);
          return;
        }

        const content = getFileContent(currentPath, target);
        if (content) {
          record(content);
        } else {
          const contents = getDirectoryContents(currentPath);
          record(
            [
              `cat: ${target}: No such file or directory`,
              "",
              "Files in current directory:",
              `  ${contents.files.join("  ") || "(none)"}`,
            ].join("\n"),
          );
        }
        return;
      }

      case "head": {
        if (!target) {
          record("head: missing operand");
          return;
        }
        const content = getFileContent(currentPath, target);
        if (content) {
          record(content.split("\n").slice(0, 10).join("\n"));
        } else {
          record(`head: ${target}: No such file or directory`);
        }
        return;
      }

      /* ── find ─────────────────────────────────────────────────── */
      case "find": {
        const lines: string[] = ["."];
        VALID_SECTIONS.forEach((sec) => {
          lines.push(`./${sec}`);
          const c = getDirectoryContents(`/${sec}`);
          c.dirs.forEach((d) => lines.push(`./${sec}/${d}`));
          c.files.forEach((f) => lines.push(`./${sec}/${f}`));
        });
        record(lines.join("\n"));
        return;
      }

      /* ── grep ─────────────────────────────────────────────────── */
      case "grep": {
        if (!target) {
          record("Usage: grep <pattern> [file]");
          return;
        }
        const pattern = args[0] ?? "";
        const file = args[1] ?? "";
        const content = file
          ? getFileContent(currentPath, file) ?? ""
          : [profile.name, ...profile.role, profile.intro, profile.summary].join("\n");
        const regex = new RegExp(pattern, "gi");
        const matches = content.split("\n").filter((line) => regex.test(line));
        record(matches.length ? matches.join("\n") : "");
        return;
      }

      /* ── history ──────────────────────────────────────────────── */
      case "history": {
        if (!commandHistory.length) {
          record("(no commands in history)");
          return;
        }
        record(
          commandHistory
            .map((item, i) => `${String(i + 1).padStart(4)}  ${item}`)
            .join("\n"),
        );
        return;
      }

      /* ── clear / reset ────────────────────────────────────────── */
      case "clear":
      case "reset":
        setHistory([
          {
            kind: "execution",
            id: `clear-neofetch-${Date.now()}`,
            cwd: activePromptPath,
            command: "neofetch",
            output: getNeofetch(currentPath),
          },
        ]);
        return;

      /* ── refresh / reload ─────────────────────────────────────── */
      case "refresh":
      case "reload":
        record("Refreshing terminal...");
        if (typeof window !== "undefined") {
          window.location.reload();
        }
        return;

      /* ── echo / printf ────────────────────────────────────────── */
      case "echo":
        record(args.join(" ").replace(/^["']|["']$/g, ""));
        return;

      case "printf":
        record(args.join(" ").replace(/\\n/g, "\n").replace(/^["']|["']$/g, ""));
        return;

      /* ── date / cal ───────────────────────────────────────────── */
      case "date":
        record(new Date().toUTCString());
        return;

      case "cal": {
        const d = new Date();
        const month = d.toLocaleString("default", { month: "long" });
        const year = d.getFullYear();
        record(
          [
            `    ${month} ${year}`,
            "Su Mo Tu We Th Fr Sa",
            "       1  2  3  4  5",
            " 6  7  8  9 10 11 12",
            "13 14 15 16 17 18 19",
            "20 21 22 23 24 25 26",
            "27 28 29 30 31",
          ].join("\n"),
        );
        return;
      }

      /* ── uname / hostname / uptime ────────────────────────────── */
      case "uname":
        record("Linux portfolio 5.15.0-generic #1 SMP x86_64 GNU/Linux");
        return;

      case "hostname":
        record("portfolio.mandar.dev");
        return;

      case "uptime":
        record("up 4 hours, 2 users, load average: 0.12, 0.08, 0.05");
        return;

      /* ── alias ────────────────────────────────────────────────── */
      case "alias":
        record(
          [
            "alias ll='ls -la'",
            "alias projects='cd ~/projects'",
            "alias skills='cd ~/skills'",
            "alias about='cd ~/about'",
            "alias contact='cd ~/contact'",
          ].join("\n"),
        );
        return;

      /* ── env / printenv / export ──────────────────────────────── */
      case "env":
      case "printenv":
      case "export":
        record(
          [
            "USER=mandar",
            "HOME=/home/mandar",
            `SHELL=/bin/bash`,
            `PWD=${shellPathFromNormalized(currentPath)}`,
            "ROLE=Backend_Developer:AIML_Developer:3D_Artist",
            "NODE_ENV=production",
            "TERM=xterm-256color",
          ].join("\n"),
        );
        return;

      /* ── which / type ─────────────────────────────────────────── */
      case "which":
      case "type":
        if (!target) {
          record(`${base}: missing argument`);
          return;
        }
        record(`/usr/bin/${target}`);
        return;

      /* ── neofetch ─────────────────────────────────────────────── */
      case "neofetch":
        record(getNeofetch(currentPath));
        return;

      /* ── ps / top ─────────────────────────────────────────────── */
      case "ps":
        record(
          [
            "PID TTY          TIME CMD",
            "  1 ?        00:00:01 systemd",
            "  2 ?        00:00:00 next-server",
            "100 pts/0    00:00:00 bash",
            "142 pts/0    00:00:00 ps",
          ].join("\n"),
        );
        return;

      case "top":
      case "htop":
        record(
          [
            "Tasks: 4 total, 1 running, 3 sleeping, 0 stopped",
            "%Cpu(s):  1.2 us,  0.5 sy,  0.0 ni, 98.3 id",
            "MiB Mem : 16384.0 total, 12450.2 free,  2104.5 used",
            "",
            "  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND",
            "    2 mandar    20   0  352410  94120  34100 S   0.8   0.6   0:02.14 next-server",
            "  100 mandar    20   0   14280   4210   3100 S   0.0   0.0   0:00.08 bash",
          ].join("\n"),
        );
        return;

      /* ── tree ─────────────────────────────────────────────────── */
      case "tree":
        record(
          [
            ".",
            "├── about",
            "│   ├── bio.md",
            "│   └── profile.md",
            "├── projects",
            "│   ├── deepfake-audio",
            "│   ├── student-guide-ai",
            "│   ├── crowd-analysis",
            "│   ├── smart-kumbh",
            "│   └── inventory-management",
            "├── skills",
            "│   ├── languages",
            "│   ├── backend",
            "│   ├── frontend",
            "│   ├── databases",
            "│   ├── ai_ml",
            "│   └── tools",
            "├── experience",
            "├── education",
            "└── contact",
            "",
            "6 directories, 18 files",
          ].join("\n"),
        );
        return;

      /* ── resume ───────────────────────────────────────────────── */
      case "resume":
        record(getFileContent("/", "resume.md"));
        setPendingAction("resume_download");
        return;

      /* ── sudo ─────────────────────────────────────────────────── */
      case "sudo": {
        const sub = args[0]?.toLowerCase();
        if (sub === "ai" || sub === "morty") {
          setIsAiMode(true);
          record(
            "Morty:\nOh, great.\n\nNow I'm running as root.\n\nThis is probably a terrible idea.\n\nMorty v1.0 [ROOT]\nType 'exit' or press Ctrl+X to leave."
          );
          return;
        }
        if (sub === "music" || sub === "player" || sub === "now-playing") {
          record(
            "Morty:\nUhh... you're giving me root access to the music player?\n\nOkay.\n\nThat's probably fine."
          );
          return;
        }
        record(
          "mandar is not in the sudoers file. This incident will be reported.",
        );
        return;
      }

      /* ── music / now-playing / player ─────────────────────────── */
      case "music":
      case "now-playing":
      case "np":
      case "player": {
        const track = audioPlayer.currentTrack;
        const statusStr = audioPlayer.isPlaying ? "▶ Playing" : "❚❚ Paused";
        const curMins = Math.floor(audioPlayer.currentTime / 60);
        const curSecs = Math.floor(audioPlayer.currentTime % 60)
          .toString()
          .padStart(2, "0");
        const durMins = Math.floor((audioPlayer.duration || 0) / 60);
        const durSecs = Math.floor((audioPlayer.duration || 0) % 60)
          .toString()
          .padStart(2, "0");
        const volPercent = Math.round(audioPlayer.volume * 100);
        const volStr = audioPlayer.isMuted
          ? `${volPercent}% (Muted)`
          : `${volPercent}%`;

        record(
          [
            "Now Playing:",
            `  Track:    ${track.title}`,
            `  Artist:   ${track.artist}`,
            track.album ? `  Album:    ${track.album}` : null,
            `  Status:   ${statusStr}`,
            `  Progress: ${curMins}:${curSecs} / ${durMins}:${durSecs}`,
            `  Volume:   ${volStr}`,
          ]
            .filter(Boolean)
            .join("\n"),
        );
        return;
      }

      /* ── play ─────────────────────────────────────────────────── */
      case "play": {
        audioPlayer.play();
        record(
          `Playing: ${audioPlayer.currentTrack.title} — ${audioPlayer.currentTrack.artist}`,
        );
        return;
      }

      /* ── pause / stop ─────────────────────────────────────────── */
      case "pause":
      case "stop": {
        audioPlayer.pause();
        record("Audio playback paused.");
        return;
      }

      /* ── next ─────────────────────────────────────────────────── */
      case "next": {
        audioPlayer.nextTrack();
        record("Skipping to next track...");
        return;
      }

      /* ── prev / previous ──────────────────────────────────────── */
      case "prev":
      case "previous": {
        audioPlayer.prevTrack();
        record("Going to previous track...");
        return;
      }

      /* ── volume / vol ─────────────────────────────────────────── */
      case "volume":
      case "vol": {
        const arg = args[0];
        if (arg !== undefined && !isNaN(Number(arg))) {
          const v = Math.max(0, Math.min(100, Number(arg)));
          audioPlayer.setVolume(v / 100);
          record(`Volume set to ${v}%`);
        } else {
          record(
            `Current volume: ${Math.round(audioPlayer.volume * 100)}%${
              audioPlayer.isMuted ? " (Muted)" : ""
            }`,
          );
        }
        return;
      }

      /* ── mute ─────────────────────────────────────────────────── */
      case "mute": {
        if (!audioPlayer.isMuted) audioPlayer.toggleMute();
        record("Audio muted.");
        return;
      }

      /* ── unmute ───────────────────────────────────────────────── */
      case "unmute": {
        if (audioPlayer.isMuted) audioPlayer.toggleMute();
        record("Audio unmuted.");
        return;
      }

      /* ── ssh ──────────────────────────────────────────────────── */
      case "ssh":
        record("ssh: connect to host portfolio.mandar.dev port 22: Connection refused");
        return;

      /* ── curl ─────────────────────────────────────────────────── */
      case "curl":
        if (target.includes("resume")) {
          record(getFileContent("/", "resume.md"));
        } else {
          record(`curl: (6) Could not resolve host: ${target || "unknown"}`);
        }
        return;

      /* ── git ──────────────────────────────────────────────────── */
      case "git":
        if (args.includes("log")) {
          record(
            [
              "commit 9df6e0b (HEAD -> main)",
              "Author: Mandar Jadhav <mandar@portfolio.dev>",
              "Date:   Wed Aug 19 2026",
              "",
              "    feat: refine terminal stream architecture & Apple-grade motion",
              "",
              "commit 8ca3102",
              "Author: Mandar Jadhav <mandar@portfolio.dev>",
              "Date:   Mon Aug 17 2026",
              "",
              "    feat: initial personal terminal portfolio with Next.js 14",
            ].join("\n"),
          );
        } else if (args.includes("status")) {
          record("On branch main\nYour branch is up to date with 'origin/main'.\nnothing to commit, working tree clean");
        } else {
          record("git: see 'git --help' for available subcommands");
        }
        return;

      /* ── Blocked filesystem modifications ─────────────────────── */
      case "touch":
      case "mkdir":
      case "rm":
      case "rmdir":
      case "cp":
      case "mv":
      case "chmod":
      case "chown":
        record(`${base}: Read-only file system`);
        return;

      case "vim":
      case "vi":
      case "nano":
      case "emacs":
        record(`${base}: Terminal is in read-only presentation mode.`);
        return;

      /* ── ai / morty (Launches Morty AI REPL) ─────────────────── */
      case "ai":
      case "morty": {
        setIsAiMode(true);
        record(
          "\nInitializing Morty...\n\nLoading portfolio memory...\nLoading pop-culture database...\nEstablishing neural link...\n\nMorty v1.0\nReady.\nType 'exit' or press Ctrl+X to leave.",
        );
        return;
      }

      case "exit":
      case "logout":
        record("Session closed.");
        setTimeout(() => setWindowState("closed"), 400);
        return;

      /* ── Sub-project navigation directly ──────────────────────── */
      default: {
        // Direct project slug (e.g. `deepfake-audio`)
        const matchedProject = projects.find((p) => p.slug === base);
        if (matchedProject) {
          record(null, `projects/${matchedProject.slug}` as any, `/projects/${matchedProject.slug}`);
          return;
        }

        // Check if user typed a relative file name
        const fileContent = getFileContent(currentPath, base);
        if (fileContent) {
          record(fileContent);
          return;
        }

        record(`bash: ${base}: command not found\nType 'help' to see available commands.`);
      }
    }
  };

  /* ── Form Submit ─────────────────────────────────────────────────── */
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(command);
    setCommand("");
  };

  /* ── Keyboard: History + Tab Autocompletion + Shortcuts ─────────── */
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // If AI is busy generating, intercept and lock
    if (isAiLoading) {
      if (e.ctrlKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        handleCancelAiRequest();
        return;
      }
      if (e.ctrlKey && (e.key === "x" || e.key === "X")) {
        e.preventDefault();
        handleExitAiMode();
        return;
      }
      e.preventDefault();
      return;
    }

    // Ctrl+X: Exit Morty mode immediately
    if (e.ctrlKey && (e.key === "x" || e.key === "X")) {
      e.preventDefault();
      if (isAiMode) {
        handleExitAiMode();
      }
      return;
    }

    // Ctrl+C: Cancel active query / clear line
    if (e.ctrlKey && (e.key === "c" || e.key === "C")) {
      e.preventDefault();
      if (isAiMode) {
        setHistory((prev) => [
          ...prev,
          {
            kind: "execution",
            id: `ctrlc-${Date.now()}`,
            cwd: "",
            customPrompt: ">>",
            command: `${command}^C`,
            output: null,
          },
        ]);
        setCommand("");
      } else {
        setHistory((prev) => [
          ...prev,
          {
            kind: "execution",
            id: `ctrlc-${Date.now()}`,
            cwd: locationLabel,
            command: `${command}^C`,
            output: null,
          },
        ]);
        setCommand("");
      }
      return;
    }

    // Arrow History
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!commandHistory.length) return;
      setHistoryIndex((cur) => {
        const next =
          cur === null ? commandHistory.length - 1 : Math.max(0, cur - 1);
        setCommand(commandHistory[next] ?? "");
        return next;
      });
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!commandHistory.length) return;
      setHistoryIndex((cur) => {
        if (cur === null) return null;
        const next = cur + 1;
        if (next >= commandHistory.length) {
          setCommand("");
          return null;
        }
        setCommand(commandHistory[next] ?? "");
        return next;
      });
      return;
    }

    // Tab Autocompletion
    if (e.key === "Tab") {
      e.preventDefault();
      const trimmed = command.trimStart();
      if (!trimmed) return;

      const candidates = [
        ...VALID_SECTIONS,
        "ai",
        "morty",
        "cd",
        "ls",
        "pwd",
        "cat",
        "help",
        "whoami",
        "clear",
        "history",
        "neofetch",
        "resume",
        "tree",
        "music",
        "play",
        "pause",
        "next",
        "prev",
        "volume",
        "mute",
        "unmute",
        ...projects.map((p) => p.slug),
        ...getDirectoryContents(currentPath).dirs,
        ...getDirectoryContents(currentPath).files,
      ];

      const matches = candidates.filter((c) => c.startsWith(trimmed));
      if (matches.length === 1 && matches[0]) {
        setCommand(matches[0]);
      } else if (matches.length > 1) {
        // Show inline hints in history
        setHistory((prev) => [
          ...prev,
          {
            kind: "execution",
            id: `tab-${Date.now()}`,
            cwd: locationLabel,
            command: command,
            output: matches.join("  "),
          },
        ]);
      }
    }
  };

  /* ── Closed Window State ─────────────────────────────────────────── */
  if (windowState === "closed") {
    return (
      <div className="fixed inset-0 flex h-screen h-[100dvh] w-full max-w-[100vw] items-center justify-center bg-bg/95 p-4 z-20">
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", bounce: 0.1, duration: 0.3 }}
          className="relative w-full max-w-md overflow-hidden rounded-xl border border-line bg-panel/95 shadow-frame backdrop-blur-2xl"
        >
          <TerminalBackground />
          <div className="relative z-10">
            <TerminalHeader
              path={locationLabel}
              onClose={() => setWindowState("closed")}
              onMinimize={() => setWindowState("minimized")}
              onHome={openHome}
            />
            <div className="flex flex-col items-center gap-5 px-5 py-10 sm:px-6 sm:py-12 text-xs sm:text-sm text-muted">
              <p>Terminal session closed.</p>
              <button
                type="button"
                onClick={() => {
                  setWindowState("open");
                  requestAnimationFrame(() => inputRef.current?.focus());
                }}
                className="rounded border border-line bg-bg px-5 py-2 text-text transition-transform duration-150 ease-out-ui active:scale-[0.97] hover:border-cyan hover:text-cyan cursor-pointer text-xs sm:text-sm"
              >
                Reopen Terminal
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ── Minimized Window State ──────────────────────────────────────── */
  if (windowState === "minimized") {
    return (
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-[calc(100vw-1.5rem)] max-w-lg z-20 px-2 sm:px-4">
        <motion.div
          layout
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.08, duration: 0.28 }}
          role="button"
          tabIndex={0}
          onClick={() => {
            setWindowState("open");
            requestAnimationFrame(() => inputRef.current?.focus());
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setWindowState("open");
            }
          }}
          className="relative overflow-hidden rounded-xl border border-line bg-panel/95 shadow-frame backdrop-blur-2xl transition-colors hover:border-cyan/40 focus-visible:outline-none focus-visible:border-cyan cursor-pointer"
        >
          <TerminalBackground />
          <div className="relative z-10">
            <TerminalHeader
              path={locationLabel}
              onClose={() => setWindowState("closed")}
              onMinimize={() => setWindowState("minimized")}
              onHome={openHome}
            />
            <p className="px-4 pb-2.5 pt-1.5 sm:px-5 sm:pb-3 sm:pt-2 text-xs sm:text-sm text-muted truncate">
              Terminal minimized — click to restore full window
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ── Open Full-Screen Terminal Window ────────────────────────────── */
  return (
    <div
      className="fixed inset-0 flex h-screen h-[100dvh] w-full max-w-[100vw] flex-col overflow-hidden bg-bg z-10"
      onClick={() => inputRef.current?.focus()}
    >
      <motion.div
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: "spring", bounce: 0.1, duration: 0.35 }}
        className="relative flex flex-1 h-full w-full flex-col overflow-hidden bg-panel/90 shadow-none backdrop-blur-2xl"
        aria-label="interactive terminal"
      >
        {/* Atmospheric Terminal Background Layer (z-0) */}
        <TerminalBackground />

        {/* Window Chrome Header (z-20) */}
        <div className="relative z-20">
          <TerminalHeader
            path={locationLabel}
            onClose={() => setWindowState("closed")}
            onMinimize={() => setWindowState("minimized")}
            onHome={openHome}
          />
        </div>

        {/* Scrollable Full-Screen Terminal Stream (z-10) */}
        <div
          className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden px-3.5 py-3 sm:px-6 sm:py-5 md:px-8 text-xs leading-5 sm:text-sm sm:leading-6 md:text-base md:leading-7"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {/* Continuous Chronological History */}
          {history.map((item) => {
            if (item.kind === "boot") {
              return (
                <pre
                  key={item.id}
                  className="my-0.5 whitespace-pre-wrap break-words font-mono text-text/80 text-xs sm:text-sm"
                >
                  {item.text}
                </pre>
              );
            }

            return (
              <div key={item.id} className="my-1 sm:my-1.5 flex flex-col font-mono max-w-full">
                {/* 1. Prompt + Command */}
                <div className="flex flex-wrap items-baseline">
                  {item.customPrompt ? (
                    <span
                      className={`${
                        item.customPrompt.startsWith(">>") ? "text-green" : "text-cyan"
                      } font-bold mr-2 select-none`}
                    >
                      {item.customPrompt}
                    </span>
                  ) : (
                    <TerminalPrompt path={item.cwd} />
                  )}
                  <span className="ml-1.5 sm:ml-2 whitespace-pre-wrap break-all text-text">{item.command}</span>
                </div>

                {/* 2. Text output immediately following the command */}
                {item.output ? (
                  item.command.trim().startsWith("neofetch") ? (
                    <div className="my-1 font-mono text-text/80 max-w-full">
                      <pre className="hidden sm:block whitespace-pre overflow-x-auto max-w-full text-xs sm:text-sm">
                        {item.output}
                      </pre>
                      <pre className="sm:hidden whitespace-pre-wrap text-xs">
                        {getMobileNeofetch(item.cwd === "~" ? "/" : item.cwd.replace(/^~/, ""))}
                      </pre>
                    </div>
                  ) : (
                    <pre className="my-1 whitespace-pre-wrap break-words font-mono text-text/80 overflow-x-auto max-w-full text-xs sm:text-sm md:text-base leading-5 sm:leading-6">
                      {item.output}
                    </pre>
                  )
                ) : null}

                {/* 3. Page content if this was a navigation command */}
                {item.pageView ? (
                  <div className="my-3 sm:my-4 border-t border-line/60 pt-3 sm:pt-4 motion-safe:animate-fadeIn max-w-full">
                    {renderPageView(item.pageView, handleNavigate)}
                  </div>
                ) : null}
              </div>
            );
          })}

          {/* Boot cursor before boot completes */}
          {!bootComplete && (
            <div className="mt-1 flex items-baseline font-mono text-xs sm:text-sm">
              <TerminalPrompt path={locationLabel} />
              <span
                className="ml-1.5 sm:ml-2 inline-block h-[1em] w-[0.6ch] translate-y-[1px] bg-green motion-safe:animate-[blink_1s_steps(1,end)_infinite]"
                aria-hidden
              />
            </div>
          )}

          {/* Live Command Line inline at the end of the chronological stream (hidden while AI is generating) */}
          {bootComplete && !isAiLoading && (
            <form
              onSubmit={onSubmit}
              className="mt-2 flex shrink-0 items-center flex-wrap sm:flex-nowrap gap-y-1 font-mono text-xs sm:text-sm md:text-base max-w-full"
            >
              {isAiMode ? (
                <span className="text-green font-bold mr-1.5 sm:mr-2 select-none">&gt;&gt;</span>
              ) : pendingAction === "resume_download" ? (
                <span className="text-cyan font-bold mr-1.5 sm:mr-2">Download resume? (y/n):</span>
              ) : (
                <TerminalPrompt path={locationLabel} />
              )}
              <TerminalInput
                ref={inputRef}
                id={isAiMode ? "morty-input" : "shell-command"}
                value={command}
                onChange={setCommand}
                onKeyDown={onKeyDown}
                ariaLabel={isAiMode ? "morty ai query input" : "terminal command input"}
                className="ml-1 sm:ml-2"
                autoFocus={true}
              />
            </form>
          )}

          <div ref={endRef} />
        </div>
      </motion.div>
    </div>
  );
}
