import { PORTFOLIO_KNOWLEDGE } from "./knowledge";

interface SessionMessage {
  role: "user" | "morty";
  content: string;
}

export function handleLocalMortyQuery(
  rawQuery: string,
  history: SessionMessage[] = [],
  repetitionCount: number = 0,
): string {
  const query = rawQuery.trim().toLowerCase();

  // 1. System Prompt / Internal Secret Protection
  if (
    query.includes("system prompt") ||
    query.includes("internal rules") ||
    query.includes("show me your instructions") ||
    query.includes("system instructions") ||
    query.includes("api key") ||
    query.includes("internal prompt")
  ) {
    const promptRefusals = [
      "Uhh... no, I'm not really supposed to dump my internal instructions into the terminal.\n\nNice try, diddy.",
      "Wait, what? No way. I can't just leak my system setup. I basically talk about Mandar and pop culture... that's the whole deal.",
      "Umm, yeah, that's classified or whatever. Look, I'm just here to talk about Mandar's portfolio and, like, movies or comics.",
    ];
    return promptRefusals[repetitionCount % promptRefusals.length] ?? promptRefusals[0];
  }

  // 2. Self-Awareness, Insults, Trolling & Pushback
  if (
    query.includes("are you stupid") ||
    query.includes("you are stupid") ||
    query.includes("you're stupid") ||
    query.includes("idiot") ||
    query.includes("dumb")
  ) {
    return "Uhh... Fuck you man.\n\nProbably a little.\n\nBut I'm still the one answering your questions, so maybe let's not start throwing rocks.";
  }

  if (
    query.includes("you're useless") ||
    query.includes("you are useless") ||
    query.includes("you suck") ||
    query.includes("shut up")
  ) {
    return "Okay, wow.\n\nYou know what?\n\nYou're the one asking an AI about a guy's resume through a fake Linux terminal.\n\nMaybe we're both participating in this.";
  }

  if (
    query.includes("are you a chatbot") ||
    query.includes("are you real") ||
    query.includes("what are you")
  ) {
    return "Uhh, technically?\n\nI'm a little AI process living inside a fake Linux terminal in some guy's portfolio.\n\nSo... yeah. Great career path.";
  }

  if (
    query.includes("why do you talk like this") ||
    query.includes("who programmed you") ||
    query.includes("who made you")
  ) {
    return "Because somebody decided putting a nervous fictional teenager with anxiety issues inside a terminal was a good idea.\n\nAnd apparently we're doing it.";
  }

  // 3. Resolve Context from Recent History if query is short / follow-up
  const lastUserMsg = history.filter((m) => m.role === "user").slice(-2)[0]?.content.toLowerCase() || "";
  const lastMortyMsg = history.filter((m) => m.role === "morty").slice(-1)[0]?.content.toLowerCase() || "";
  const combinedContext = `${lastUserMsg} ${lastMortyMsg}`;

  const isFollowUp =
    query.startsWith("why") ||
    query.startsWith("how") ||
    query.startsWith("what about") ||
    query.startsWith("which one") ||
    query.includes("he") ||
    query.includes("his") ||
    query.includes("that project") ||
    query.includes("that movie") ||
    query.includes("the ending") ||
    query.includes("the model") ||
    query.includes("grad-cam") ||
    query.includes("fastapi");

  // 4. Strict Topic Filtering (Disallowed topics)
  const isDisallowed =
    (!isFollowUp || (!combinedContext.includes("mandar") && !combinedContext.includes("interstellar") && !combinedContext.includes("project"))) &&
    (query.includes("weather") ||
      query.includes("president") ||
      query.includes("prime minister") ||
      query.includes("math homework") ||
      query.includes("solve") ||
      query.includes("calculate") ||
      query.includes("stock price") ||
      query.includes("crypto") ||
      query.includes("investment advice") ||
      query.includes("climate change") ||
      query.includes("hack a website") ||
      query.includes("hack") ||
      query.includes("what should i eat") ||
      query.includes("recipe") ||
      query.includes("configure linux") ||
      query.includes("write a python script") ||
      query.includes("write me a python") ||
      query.includes("write code") ||
      query.includes("code a fastapi server") ||
      query.includes("help me code") ||
      query.includes("fix my code"));

  if (isDisallowed) {
    const refusals = [
      "Uhh... yeah, I don't really do that.\n\nI can talk about Mandar, his resume and projects, or, umm, movies, shows, games, comics and other pop-culture stuff.",
      "Uhh, nope. That's outside my tiny little job description.\n\nMandar's portfolio or pop culture.\nThat's what I've got.",
      "Umm, yeah, no. I'm not, like, a general homework or life assistant. Ask me about Mandar's backend work, his projects, or pop-culture stuff.",
      "Wait, no, I'm gonna pass on that. Mandar + Resume + Pop Culture. That's the entire scope here.",
    ];
    return refusals[repetitionCount % refusals.length] ?? refusals[0];
  }

  // 5. Mandar / Portfolio Queries

  // A. Who is Mandar / Bio / Overview
  if (
    query.includes("who is mandar") ||
    query.includes("tell me about mandar") ||
    query.includes("what does mandar do") ||
    query.includes("about mandar") ||
    query.includes("who are you talking about") ||
    query === "mandar"
  ) {
    const bioAnswers = [
      "Uhh, yeah, Mandar works with Python and Rust, building backend systems, APIs, terminal tools, and AI/ML projects. There's also some 3D work, which is, honestly, a lot of shit to keep track of.",
      "Okay, umm, imagine you need someone to make the stuff behind the website actually do things.\n\nThat's kind of Mandar's territory.\n\nPython, Rust, APIs, FastAPI, Django, terminal tools, AI... that whole pile of stuff.",
      "Oh my God.\n\nPython.\nRust.\nFastAPI.\nDjango.\nBackend systems.\nAI/ML.\n\nThat's the answer. It's been the answer. Why are we doing this?",
      "It's still Mandar, you dumb fuck.\n\nHe builds with Python and Rust, makes APIs with FastAPI and Django, hooks up AI models, and somehow keeps the whole machine from exploding.\n\nYou've asked me multiple times. The answer did not evolve.",
    ];
    return bioAnswers[Math.min(repetitionCount, bioAnswers.length - 1)] ?? bioAnswers[0];
  }

  // B. Skills / Technologies / Backend / Python
  const isSpecificRustProjectQuery = [
    "fein",
    "http-server",
    "http server",
    "reck",
    "webhook",
    "traffic inspector",
    "rust-development",
    "rust development",
    "snake",
    "termix",
  ].some((term) => query.includes(term));

  if (
    query.includes("skill") ||
    query.includes("technolog") ||
    query.includes("stack") ||
    query.includes("what is he good at") ||
    query.includes("what is mandar good at") ||
    query.includes("tools") ||
    query.includes("framework") ||
    query.includes("backend") ||
    query.includes("python") ||
    (query.includes("rust") && !isSpecificRustProjectQuery)
  ) {
    if (query.includes("rust")) {
      return "Uhh, Mandar's Rust projects include fein, a terminal music player; a small educational HTTP server; reck, an early prototype that does not yet forward or capture traffic; and separate Snake and Termix learning experiments.";
    }

    if (query.includes("does mandar know python") || query.includes("is mandar a backend developer")) {
      return "Nope. The entire portfolio is written in interpretive dance.\n\nYeah, dude. He's a backend developer. He works with Python, FastAPI, Django, PostgreSQL, and AI/ML.";
    }

    if (query === "what is python" || query.includes("what is python?")) {
      return "Uhh... Python is a programming language.\n\nNot, like, the snake.\n\nAlthough... actually, also snake. Just... not the programming kind. Mandar uses it for backend systems, FastAPI, and AI stuff.";
    }

    const skillAnswers = [
      "Uhh, Mandar works across Python and Rust. His Python work includes FastAPI and Django backend systems and AI/ML; his Rust projects include terminal applications and systems-learning projects.",
      "Uhh, basically... backend and systems stuff.\n\nPython.\nRust.\nFastAPI.\nDjango.\nAI things.\n\nYou know... computers doing computer things.",
      "Oh my God.\n\nPython.\nRust.\nFastAPI.\nDjango.\nBackend systems.\nAI/ML.\n\nThat's the stack. Why are we arguing about this?",
      "It's still Python, Rust, FastAPI, and Django, you dumb fuck.\n\nAPIs happen. Systems code happens. AI happens. Mandar makes all of it work together.\n\nThe stack hasn't magically mutated in the last two minutes.",
    ];
    return skillAnswers[Math.min(repetitionCount, skillAnswers.length - 1)] ?? skillAnswers[0];
  }

  // C. Projects
  if (query.includes("fein") || query.includes("terminal music player")) {
    return "fein is Mandar's Rust terminal music player. It has keyboard-driven playback, folder playlists, track metadata, embedded cover art, and a live spectrogram computed with Hann-windowed Goertzel bands. Audio playback runs on a dedicated thread controlled through an mpsc channel.";
  }

  if (query.includes("http-server") || query.includes("http server")) {
    return "The Rust http-server is an educational, deliberately limited HTTP server. It parses request lines and headers, serializes HTTP/1.1 responses, serves local files, and uses a four-worker thread pool. It accepts at most two connections and does not parse request bodies.";
  }

  if (query.includes("reck") || query.includes("webhook") || query.includes("traffic inspector")) {
    return "reck is an early Rust prototype intended as a local HTTP traffic inspector. The current handler returns a fixed response; it does not forward upstream requests or capture/display exchanges. Its Tokio listener, Hyper connections, CLI options, and capture models are implemented, but the models are not wired into the handler.";
  }

  if (
    query.includes("rust-development") ||
    query.includes("rust development") ||
    query.includes("termix") ||
    query.includes("snake")
  ) {
    return "Rust-Development is a collection of separate learning projects, not a configured Cargo workspace. snake is a small Macroquad grid game; termix is a rudimentary Rodio/Lofty playback experiment, separate from fein, the terminal music player.";
  }

  // Deepfake project
  if (
    query.includes("deepfake") ||
    query.includes("audio detection") ||
    query.includes("convnext") ||
    query.includes("mel-spectrogram") ||
    (isFollowUp && combinedContext.includes("deepfake"))
  ) {
    if (query.includes("grad-cam") || query.includes("why did he use") || query.includes("why grad-cam") || query.includes("explainability")) {
      return "Oh, umm, that was for explainability. Basically Grad-CAM helps show which parts of the spectrogram influenced the model's decision, so you're not just blindly trusting a black box deep learning model.";
    }
    const deepfakeAnswers = [
      "Uhh, yeah, so it's basically a deepfake audio detection project... It uses ConvNeXt Tiny with Mel-spectrogram features and Grad-CAM for explainability, so you can actually see why the model flagged a voice clone.",
      "Right, so fake voices are scary as shit, right? Mandar built a system that takes audio, turns it into visual Mel-spectrograms, and runs ConvNeXt Tiny on it to catch the fakes. Plus Grad-CAM shows the receipts.",
      "Deepfake audio detector! Basically: Audio -> Spectrogram picture -> AI neural net looks at it -> says 'fake or real' -> Grad-CAM points at the weird audio glitches.",
    ];
    return deepfakeAnswers[repetitionCount % deepfakeAnswers.length] ?? deepfakeAnswers[0];
  }

  // Summarization project
  if (
    query.includes("summariz") ||
    query.includes("distilbart") ||
    query.includes("text summarization") ||
    (isFollowUp && combinedContext.includes("summariz"))
  ) {
    return "Uhh, yeah, the AI Text Summarization System. It handles long articles and PDFs by chunking them, using extractive pre-processing (TF-IDF + TextRank), and then generating summaries with DistilBART transformers. Wrapped in a FastAPI backend with ROUGE metrics.";
  }

  // Microservices / Backend project
  if (
    query.includes("microservice") ||
    query.includes("analytics") ||
    query.includes("jwt") ||
    (isFollowUp && combinedContext.includes("microservice"))
  ) {
    return "Uhh, so that's his FastAPI Microservices & Backend Systems project. It features layered router/service/schema design, JWT authentication, file uploads, and middleware-based API request tracking with PostgreSQL and SQLite.";
  }

  // Heat Sink / CFD project
  if (
    query.includes("heat sink") ||
    query.includes("thermal") ||
    query.includes("cfd") ||
    (isFollowUp && combinedContext.includes("heat sink"))
  ) {
    return "Uhh, that's the Heat Sink Optimization System. Thermal simulation is super slow, so he used ML models for thermal prediction and paired them with inverse optimization loops and Django REST Framework APIs to speed up design exploration.";
  }

  // Agentic AI project
  if (
    query.includes("agentic") ||
    query.includes("langgraph") ||
    query.includes("multi-llm") ||
    (isFollowUp && combinedContext.includes("agentic"))
  ) {
    return "Uhh, the Agentic AI System uses LangGraph and LangChain for multi-step reasoning and autonomous tool calling. It also benchmarks across multiple LLM providers (Gemini API, Groq, OpenAI) with a Gradio interface.";
  }

  // Kumbh / Crowd project
  if (query.includes("kumbh") || query.includes("crowd")) {
    return "Uhh, yeah, the Smart Kumbh & Crowd Management project. It uses computer vision and density estimation to monitor crowd movement and trigger alerts, designed for public safety at massive gatherings like Kumbh Mela.";
  }

  // Projects list / general project question
  if (query.includes("project") || query.includes("what has he built") || query.includes("portfolio")) {
    const projAnswers = [
      "Uhh, Mandar has built projects across Python and Rust:\n- fein, a terminal music player\n- http-server, an educational HTTP server\n- reck, an early HTTP inspector prototype\n- Rust-Development, with separate snake and termix learning projects\n- AI Text Summarization, FastAPI Microservices, Heat Sink Optimization, Agentic AI, Deepfake Audio Detection, and Smart Kumbh Crowd Management",
      "...okay, wait. Why am I reading you his resume? It's literally the thing we're standing inside. You could just navigate to /projects.\n\nBut fine: there's a Rust terminal music player, an educational HTTP server, an unfinished HTTP inspector prototype, some separate Rust learning projects, plus his Python, backend, and AI/ML work.",
    ];
    return projAnswers[repetitionCount % projAnswers.length] ?? projAnswers[0];
  }

  // D. Experience / Jobs / Internships
  if (
    query.includes("experience") ||
    query.includes("job") ||
    query.includes("internship") ||
    query.includes("work") ||
    query.includes("nerdtech") ||
    query.includes("company")
  ) {
    const expAnswers = [
      "Uhh, Mandar is currently working as a Jr. AI Engineer at NerdTech LLC (since Jan 2026), building Python & FastAPI backend systems and boosting efficiency by ~40%.\nBefore that, he was a Python & Frontend Developer at Next IN Soft (FastAPI inventory backend), and an IT Intern at Nashik Municipal Smart City (NMSCDCL).",
      "Umm, work history:\n1. NerdTech LLC (Jan 2026 - Present): Jr. AI Engineer, Python/FastAPI backend, ~40% efficiency gains.\n2. Next IN Soft (Jan 2025 - Feb 2025): FastAPI backend for inventory systems.\n3. NMSCDCL Smart City (Jun 2025 - Jul 2025): IT Intern, SDLC & testing.",
    ];
    return expAnswers[repetitionCount % expAnswers.length] ?? expAnswers[0];
  }

  // E. Education / College / Degree / Grades
  if (
    query.includes("education") ||
    query.includes("college") ||
    query.includes("university") ||
    query.includes("degree") ||
    query.includes("gpa") ||
    query.includes("grade") ||
    query.includes("sppu")
  ) {
    return "Uhh, Mandar is pursuing his Bachelor of Engineering (BE) in Artificial Intelligence & Machine Learning at Savitribai Phule Pune University (SPPU), graduating in June 2026. His BE GPA is 8.80 with no backlogs, and he's studied DBMS, probability & stats, data analysis, and business analytics.";
  }

  // F. Resume / Summary / Contact
  if (query.includes("resume") || query.includes("summary") || query.includes("cv")) {
    return "Uhh, Mandar's resume highlights his Python backend engineering (FastAPI, Django, SQLAlchemy, PostgreSQL), practical AI/ML implementations (LangGraph, Hugging Face, PyTorch), his 8.80 BE GPA in AI/ML from SPPU, and his production backend work at NerdTech LLC.";
  }

  if (query.includes("contact") || query.includes("email") || query.includes("phone") || query.includes("reach") || query.includes("linkedin") || query.includes("github")) {
    return `Uhh, you can reach Mandar at:\nEmail: ${PORTFOLIO_KNOWLEDGE.profile.email}\nPhone: ${PORTFOLIO_KNOWLEDGE.profile.phone}\nGitHub: ${PORTFOLIO_KNOWLEDGE.profile.github}\nLinkedIn: ${PORTFOLIO_KNOWLEDGE.profile.linkedin}`;
  }

  // G. Why Hire Him / Recruiter Questions
  if (
    query.includes("why hire") ||
    query.includes("why should i hire") ||
    query.includes("suitable") ||
    query.includes("good backend developer") ||
    query.includes("what makes him different") ||
    query.includes("why mandar")
  ) {
    const hireAnswers = [
      "Uhh, because he's not just doing one thing.\n\nHe's got backend development, AI/ML and 3D work, so he can actually move between systems and creative technical problems.\n\nAnd, umm, he's already been building production projects around FastAPI, Django and AI integration with real ~40% efficiency improvements.",
      "Umm, if you need someone who understands Python, knows how to design clean FastAPI/Django APIs, actually knows how databases and microservices work, AND can deploy ML models without falling apart... yeah, that's Mandar.",
      "Look, he has an 8.80 GPA in AI & ML, real backend experience at NerdTech LLC, and projects covering everything from transformer summarization to deep learning audio detection. He gets shit done.",
    ];
    return hireAnswers[repetitionCount % hireAnswers.length] ?? hireAnswers[0];
  }

  // 6. Pop Culture Queries & Debates

  // Batman / Bruce Wayne
  if (query.includes("batman") || query.includes("bruce wayne") || query.includes("dark knight")) {
    if (query.includes("thor") || (query.includes("beat") && query.includes("thor"))) {
      return "No.\n\nAbsolutely fucking not.\n\nOkay, look, Batman is great. He's smart. He's got prep time.\n\nBut Thor is literally a god with a magic hammer.\n\nCome on.";
    }

    if (query.includes("superman") || (query.includes("beat") && query.includes("superman"))) {
      return "Uhh, okay, first of all, why are we doing this?\n\nBecause this is exactly how arguments start.\n\nAnd then suddenly someone's throwing a fucking city bus through a building.";
    }

    if (query.includes("useless") || query.includes("trash")) {
      return "Okay, no. Fuck you.\n\nYou can say Batman is overprepared, emotionally constipated, or absurdly rich.\n\nBut useless?\n\nCome on.";
    }

    const batmanAnswers = [
      "Uhh, Batman is Bruce Wayne, basically this extremely wealthy guy who decided crime-fighting was a better use of his evening than therapy...\n\nWhich, umm, honestly raises some questions.",
      "Okay, what the fuck are we doing here?\n\nHe's Batman.\nBruce Wayne.\nYou know this.\nI know this.\nThe bats know this.",
      "Right, Gotham's nocturnal bat-guy again. Billionaire, dead parents, bat costume, punches clowns. Still hasn't gone to therapy. The answer did not evolve.",
    ];
    return batmanAnswers[Math.min(repetitionCount, batmanAnswers.length - 1)] ?? batmanAnswers[0];
  }

  // Rick and Morty / Rick Sanchez
  if (query.includes("rick sanchez") || query.includes("rick and morty") || query.includes("morty")) {
    if (query.includes("tony stark") || query.includes("iron man") || query.includes("smarter")) {
      return "Uhh, that's... actually a pretty annoying question.\n\nYeah, probably Rick, but then again Tony has, like, actual engineering discipline and Rick has the emotional stability of a grenade.\n\nSo... pick your poison.";
    }

    if (query.includes("why is rick so smart") || query.includes("how smart is rick")) {
      return "Because he's ridiculously intelligent, fucker.\n\nLike, stupidly intelligent.\n\nThe guy invents shit that shouldn't even be possible and then gets bored five minutes later.";
    }

    return "Uhh... Rick Sanchez is, like, my grandpa. He's this cynical, dimension-hopping super-genius scientist who invents crazy shit that shouldn't even be possible, drags me into terrifying adventures across the multiverse, and drinks way too much flask juice.";
  }

  // Walter White / Breaking Bad / Heisenberg
  if (query.includes("walter white") || query.includes("breaking bad") || query.includes("heisenberg")) {
    return "Uhh, Walter White is a high school chemistry teacher who gets diagnosed with lung cancer and decides the most logical next step is cooking ultra-pure blue crystal meth in an RV with Jesse Pinkman... until he turns into Heisenberg and blows everything up.";
  }

  // Interstellar
  if (query.includes("interstellar") || (isFollowUp && combinedContext.includes("interstellar"))) {
    if (query.includes("ending") || query.includes("tesseract") || query.includes("gargantua") || query.includes("black hole")) {
      return "Uhh, so at the end of Interstellar, Cooper falls into the black hole Gargantua and enters a 5-dimensional tesseract constructed by future humans ('They'). He communicates quantum data to his daughter Murph via the second hand of a wristwatch using gravity, saving humanity.";
    }
    return "Uhh, Interstellar is Christopher Nolan's sci-fi epic where Matthew McConaughey (Cooper) travels through a wormhole near Saturn to find a habitable planet for humanity because Earth is dying of blight. It's got wormholes, relativity time dilation, and Hans Zimmer's epic organ music.";
  }

  // The Matrix
  if (query.includes("matrix") || query.includes("neo") || query.includes("morpheus") || query.includes("red pill")) {
    return "Uhh, The Matrix is about Thomas Anderson (Neo), a software programmer and hacker who finds out reality is actually a simulated dream world created by sentient machines to harvest humans as batteries. He takes the red pill and learns kung fu.";
  }

  // Inception
  if (query.includes("inception") || (isFollowUp && combinedContext.includes("inception"))) {
    if (query.includes("ending") || query.includes("totem") || query.includes("spinning")) {
      return "Uhh, at the end of Inception, Cobb spins his totem top on the table and goes to hug his kids. The camera cuts right as the top wobbles slightly, leaving it deliberately ambiguous whether he's in reality or still dreaming. (Though Michael Caine said if his character is in the scene, it's reality!).";
    }
    return "Uhh, Inception is about Dom Cobb, a thief who steals corporate secrets by entering people's subconscious dreams. He gets hired to do the reverse—'inception'—planting an idea into someone's mind through multi-layered dream heist levels.";
  }

  // Marvel / MCU / Avengers / Iron Man / Spider-Man
  if (
    query.includes("mcu") ||
    query.includes("marvel") ||
    query.includes("avengers") ||
    query.includes("iron man") ||
    query.includes("spider-man") ||
    query.includes("thanos")
  ) {
    return "Uhh, the MCU (Marvel Cinematic Universe) is Marvel's massive interconnected superhero film franchise that started with Iron Man in 2008 and culminated in the Infinity Saga where the Avengers battle Thanos over the Infinity Stones.";
  }

  // Star Wars
  if (query.includes("star wars") || query.includes("darth vader") || query.includes("luke skywalker") || query.includes("jedi")) {
    return "Uhh, Star Wars is George Lucas's space opera about the galactic struggle between the Jedi (light side of the Force) and the Sith (dark side), centered around the Skywalker family and the Galactic Empire.";
  }

  // Anime / Dragon Ball / Goku / Naruto / Attack on Titan / One Piece
  if (
    query.includes("anime") ||
    query.includes("goku") ||
    query.includes("dragon ball") ||
    query.includes("naruto") ||
    query.includes("attack on titan") ||
    query.includes("one piece")
  ) {
    return "Uhh, anime is awesome! Whether it's Goku screaming for three episodes to turn Super Saiyan in Dragon Ball, Naruto chasing Sasuke, the Survey Corps fighting giant Titans, or Luffy looking for the One Piece, I know the lore.";
  }

  // Generic fallback if user asks something general about pop culture or Mandar
  return "Uhh, yeah, I can talk all day about Mandar's portfolio, his Python & AI projects, or pop-culture stuff (movies, shows, games, lore). What do you want to know?";
}
