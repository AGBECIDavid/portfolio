// English version of the project texts. French (projects.ts) stays the source:
// every field missing here falls back to the French text.

import type { Project } from "./projects";

type ProjectText = Partial<Pick<Project, "title" | "tagline" | "description" | "features">>;

export const domainsEn: Record<string, string> = {
  Web: "Web",
  Sécurité: "Security",
  Trading: "Trading",
  IA: "AI",
  Backend: "Backend",
  Industrie: "Industry",
  Mobilité: "Mobility",
  Embarqué: "Embedded",
  Jeu: "Games",
  "3D": "3D",
  Immobilier: "Real estate",
  Mobile: "Mobile",
  UI: "UI",
  "Temps réel": "Real-time",
  Cybersécurité: "Cybersecurity",
  Éducation: "Education",
  Finance: "Finance",
  "Site vitrine": "Showcase site",
  Santé: "Health",
  Cryptographie: "Cryptography",
  Pentest: "Pentest",
  Data: "Data",
  "C++": "C++",
  Électronique: "Electronics",
  Systèmes: "Systems",
  Compilation: "Compilers",
  DevOps: "DevOps",
  Graphisme: "Graphics",
};

export const contextsEn: Record<string, string> = {
  "Hackathon SIAI": "SIAI hackathon",
  "EPITECH Bénin AI Community": "EPITECH Benin AI Community",
  "Stage chez Wall Africa": "Internship at Wall Africa",
  "Epitech · projet de groupe": "Epitech · team project",
  "Epitech · projet solo": "Epitech · solo project",
};

export const projectsEn: Record<string, ProjectText> = {
  paraphe: {
    tagline: "Receipts signed remotely by two people, locked, then sealed as a verifiable PDF: rent, salary, loan.",
    description: [
      "Paraphe is a mobile-first web platform, in French, that lets two people fill in and sign a document remotely: each one completes their own part, then a permanent lock prevents any change after validation. The final document is a sealed PDF (SHA-256 fingerprint, verification QR code, signature certificate) whose integrity anyone can check.",
      "Three templates are available (Benin, amounts in CFA francs): the rent receipt, the salary receipt for a household employee (bonuses, deductions, net pay written out in words) and the employee loan, repaid through salary deductions with a computed schedule and tracking of the remaining balance.",
    ],
    features: [
      "Share link: each party fills in their section on mobile, the issuer signs last",
      "Permanent lock after validation, one-click duplication for the next month",
      "Server-side PDF with SHA-256 fingerprint, QR code and signature certificate",
      "Salary receipt and employee loan with repayment schedule and remaining balance",
      "Public verification page for a sealed document",
    ],
  },
  scalpel: {
    tagline: "Drive MetaTrader 5 from the web: close or open N positions in one click, from your phone.",
    description: [
      "Scalpel is a control panel for MetaTrader 5. From a web page, you close part of your positions on an asset (an exact number or a percentage, choosing which ones go first: most profitable, biggest losses, oldest…) or open several identical positions at once, with a preview before sending.",
      "The page drops commands into a Supabase queue; an MQL5 Expert Advisor running in MT5 on the PC reads them, executes them and reports the account state back. No paid server: tables are protected by RLS, stale commands are ignored and order age is computed server-side, independently of the PC clock.",
    ],
    features: [
      "Partial close by number or percentage, BUY / SELL filter and closing order",
      "Bulk opening (up to 100 positions) with a margin check",
      "Dashboard: MT5 status, balance, equity, ticket-by-ticket positions, history and P/L",
      "MQL5 Expert Advisor connected to Supabase, with automatic retry on failure",
      "Security: per-account RLS, expired commands ignored, monotonic clock in the EA",
    ],
  },
  "forex-masterclass": {
    tagline: "Trading platform with autonomous agents on MetaTrader 5, with hard-coded risk limits.",
    description: [
      "A platform where each autonomous agent runs a tested strategy on a MetaTrader 5 account (Forex and gold), under risk limits written into the code, with an automatic journal and a capital challenge to follow.",
      "The rule is “demo first”: live trading stays locked until the code qualifies the strategy. Every minute, a Temporal workflow reads the market, decides with exactly the same code as the backtest, and places orders with a mandatory stop.",
    ],
    features: [
      "One agent per MT5 account and per symbol (XAU/USD, EUR/USD, GBP/USD)",
      "Three strategies, including the Asian range breakout at the London open on gold",
      "Orchestration with Temporal workflows",
      "Analysis agents powered by an LLM (Claude)",
      "Shared TypeScript ↔ Python schemas (Zod / Pydantic generated from JSON Schema)",
      "Automatic trading journal and capital challenge tracking",
    ],
  },
  mecatrack: {
    tagline: "Industrial asset management: breakdowns documented with photos, AI diagnosis and spare-part tracking.",
    description: [
      "Built during the SIAI hackathon. In industry (agri-food, cement, textiles…), breakdowns are often poorly documented, spare-part requests are opaque and the maintenance history gets lost.",
      "MecaTrack requires visual evidence for every breakdown report, offers an AI vision diagnosis of the photo (defect type, severity, suggested part) and tracks every part request through a strict step-by-step workflow, with notifications at each step.",
    ],
    features: [
      "Breakdown reports with up to 5 mandatory multi-angle photos",
      "AI visual diagnosis (Claude vision API), with an offline demo mode",
      "Part request workflow: Submitted → … → Closed, fully traced",
      "Three roles: administrator, manager, technician",
      "Targeted notifications and breakdown / maintenance history per machine",
      "Installable PWA, designed for field use",
    ],
  },
  "besh-platform": {
    tagline: "Unified software platform to operate electric shuttles and buses in Benin.",
    description: [
      "BESH (Benin Electric Shuttle Hub) is a modular architecture to run a fleet of electric shuttles: real-time vehicle monitoring, passenger and route management, technician diagnostics and offline-first operation.",
      "The monorepo separates the user interfaces (driver dashboard, passenger app, fleet manager dashboard), independent business services and an ESP32 / Raspberry Pi hardware gateway that forwards sensor data.",
    ],
    features: [
      "Driver dashboard on a tablet",
      "Passenger mobile app and fleet manager dashboard",
      "Services: diagnostics, mapping, route planning, audio assistant, AI assistant",
      "Offline-first engine with an embedded SQLite database (sql.js)",
      "Real-time telemetry over WebSocket and a vehicle simulator",
      "ESP32 / Raspberry Pi sensor gateway",
    ],
  },
  foodguessr: {
    tagline: "Web game: guess where a dish comes from and drop your marker on a 3D globe.",
    description: [
      "A food geography game: a photo of a dish appears, the player drops a marker on an interactive 3D globe or a 2D map, and the score depends on the distance to the real country of origin (Haversine formula).",
      "The Express backend exposes the game API (creation, rounds, answers, score) on top of MongoDB; a seed script fills the database with 101 dishes and their photos through the Unsplash API.",
    ],
    features: [
      "Interactive 3D globe (React Three Fiber) and 2D map (Leaflet)",
      "World and Africa modes",
      "Distance-based scoring (Haversine)",
      "Secured REST API: Zod validation, rate limiting, Helmet",
      "Seed of 101 dishes with Unsplash photos",
    ],
  },
  immofamille: {
    tagline: "Manage a family's real estate: map, photos, legal documents and PDF export.",
    description: [
      "A web app (PWA) that centralises a family's properties: land, houses, buildings, businesses. Each property has its location on the map, its photos and its legal documents, and can be exported as a PDF.",
      "Data is shared between up to 5 members. Access is granted on request: the administrator approves, a 6-digit code is emailed automatically, then the member creates their password.",
    ],
    features: [
      "Property map (Leaflet)",
      "Photos and legal documents stored per property",
      "PDF export of a property sheet",
      "Access management: request, admin approval, email code",
      "Push notifications and offline mode (service worker)",
      "Installable on a phone (PWA)",
    ],
  },
  "agent-trading-v2": {
    tagline: "Multi-agent algorithmic trading platform, executing through a MetaTrader 5 bridge.",
    description: [
      "Second version of a multi-agent algorithmic trading platform, built around a strategy on the V75 index. A FastAPI backend orchestrates the agents and stores data in PostgreSQL, while a separate bridge hosted on Windows executes orders through MetaTrader 5.",
      "The project follows a strict methodology in small reviewed steps: versioned specifications, delivery with tests, review, explicit approval, then commit and CI check.",
    ],
    features: [
      "FastAPI backend: API, orchestration and scheduling (APScheduler)",
      "Token-authenticated FastAPI MT5 bridge",
      "PostgreSQL persistence with SQLAlchemy and Alembic migrations",
      "Development environment with Docker Compose",
      "Tests (pytest) and lint (ruff) in CI",
    ],
  },
  "epitech-tracker": {
    tagline: "Personal tracker for the Epitech curriculum: roadblocks, modules, projects, credits and progress.",
    description: [
      "An app to follow the Epitech curriculum along the Year → Roadblock → Module → Project → Credits → Validation hierarchy, with dates and progress.",
      "The code is organised in three one-way layers (data → logic → interface), the business logic (credit computation, validation, dates) is covered by tests, and the app is packaged for Android with Capacitor.",
    ],
    features: [
      "Tracking of roadblocks, modules, projects and credits",
      "Automatic computation of progress and validation",
      "Local data with import / export",
      "Android app via Capacitor",
      "Strict TypeScript and domain tests (Vitest)",
    ],
  },
  "agoojiye-hmi": {
    tagline: "Complete embedded interface for an electric shuttle: driving, offline 3D navigation and a fully on-board voice assistant.",
    description: [
      "The human-machine interface of the AGOOJIYE electric shuttle, in Qt 6 / QML: dashboard, vehicle, driving, driver assistance, maintenance, media, phone and settings, 40 panels in all. Everything is drawn with Canvas 2D and QPainter, with no GPU, so the rendering is identical on the embedded target. Navigation works offline in the Glo-Djigbé industrial zone (GDIZ) from OpenStreetMap data, with a perspective 3D view where the real shuttle model follows its heading.",
      "You talk to the shuttle (“Salut Agoojiye”): speech recognition (whisper.cpp) and a small language model (llama.cpp, Qwen 2.5) run entirely on the machine. The model proposes, a command table decides: anything that must never be voice-controlled (driving, brakes, high voltage) is simply not in it. The project grew out of a first version built for a frontend challenge: the dashboard of an 8-seat shuttle on a Raspberry Pi 4.",
    ],
    features: [
      "40 panels: dashboard, vehicle, driving, ADAS, maintenance, media, phone, settings",
      "Offline navigation in the GDIZ (OpenStreetMap): turn-by-turn guidance, 2D / 3D switch, extruded buildings",
      "Local voice assistant (whisper.cpp + llama.cpp): wake word, spoken answers, unprompted alerts",
      "Safety: the model proposes, the table decides; critical commands absent, permission re-checked before acting",
      "Headless automated test run: 40 panels captured, physics simulation, injected faults, continuous integration",
    ],
  },
  darkroom: {
    tagline: "Real-time voice conversation with an AI assistant, using WebRTC and OpenAI Realtime.",
    description: [
      "DarkRoom lets you talk to an AI assistant out loud, in real time. A Python backend protects the API keys and manages the WebRTC session, while the Next.js frontend shows the transcript and a speech visualisation.",
      "The project also includes a camera-based presence detection module (YOLO / OpenCV) connected to the rest of the system through Kafka and a WebSocket bridge.",
    ],
    features: [
      "Real-time voice conversation (OpenAI Realtime + WebRTC)",
      "Transcript and speech visualisation",
      "Camera presence detection (YOLO, OpenCV)",
      "Kafka event bus and WebSocket bridge",
    ],
  },
  demonhunter: {
    tagline: "Cybersecurity tool that hunts malicious processes, suspicious connections and shady files.",
    description: [
      "DemonHunter detects what should not be running on a Linux machine: malicious processes (reverse shells, cryptominers, offensive tools), suspicious ports and connections, unknown services and cron jobs, executables in /tmp…",
      "It runs from the command line or through a dark, terminal-style web interface. “Hunt” mode produces a threat score and findings by category; “Exorcise” mode suggests remediation commands.",
    ],
    features: [
      "Detection of suspicious processes, network activity, services and files",
      "Overall threat score",
      "Remediation mode with ready-to-run commands",
      "Exportable report",
      "CLI and web interface",
    ],
  },
  freecine: {
    tagline: "Sales page for a subscription bundling several streaming platforms.",
    description: [
      "New version of the FreeCine sales page, an offer giving access to several streaming platforms (Netflix, Prime Video, Disney+, Canal+…) in a single app.",
      "The page walks through the offer, the included platforms, an app preview, pricing, a countdown, an FAQ and a floating buy button.",
    ],
    features: [
      "Hero, features, pricing and FAQ sections",
      "Launch countdown",
      "Floating call-to-action button",
      "Accessible components (Radix UI / shadcn)",
    ],
  },
  "biolab-arcade": {
    tagline: "Two educational biology games: an immune tower defense and a high-school biology quiz.",
    description: [
      "Immuno Defender is a tower defense where white blood cells protect the organs against pathogens: 3 territories, 5 waves and a boss, upgrades and an Immunodex.",
      "SVT True or False is a quiz of 96 statements on 5 topics of the Benin final-year (Terminale D) biology syllabus, with 5 levels, 7 game modes, combos, lives, XP, badges and a per-topic report. All with no dependencies and no build step.",
    ],
    features: [
      "Tower defense with waves, a boss and upgrades",
      "Quiz: 96 questions, 5 levels, 7 modes",
      "Progression system: XP, badges, combos",
      "Progress saved in the browser",
    ],
  },
  cashflow: {
    tagline: "Personal finance app: income, expenses and charts.",
    description: [
      "A full-stack, multi-user web app to track income, expenses and cash flow, with trend charts.",
      "The backend exposes an Express REST API with JWT authentication and a Prisma-managed database; the React frontend shows dashboards and charts.",
    ],
    features: [
      "Sign-up and login (JWT, hashed passwords)",
      "Transactions entered by category",
      "Income, expense and cash-flow charts",
      "Server-side input validation",
    ],
  },
  "carnet-trading": {
    title: "Trading Journal",
    tagline: "Multi-user trading journal with discipline levels, not profit levels.",
    description: [
      "A trading journal for synthetic indices, with an animated landing page and a private journal synced per account.",
      "The level system (Observer → Guardian) rewards good habits (keeping the journal, controlled risk, respecting the 2-loss rule) and never the amount won: no addictive mechanics. The same account gives access to Scalpel, the MetaTrader 5 remote control.",
    ],
    features: [
      "Animated landing page with a phone mock-up",
      "Authentication and per-account data (Supabase)",
      "Discipline-based XP and levels",
      "Static site deployed on Vercel",
    ],
  },
  "smc-strategy": {
    title: "SMC Strategy — Handbook",
    tagline: "Web handbook for a Smart Money Concepts strategy: structure, order blocks, liquidity and risk.",
    description: [
      "A single-page web handbook documenting a Smart Money Concepts trading strategy (ICT framework): reading market structure through BOS and CHoCH, spotting order blocks and liquidity zones, entry rules and risk management.",
      "Every trade must tick all the criteria: top-down decision flow from the higher to the lower timeframe, minimum 1:3 risk/reward, maximum 1% risk per trade, and a final checklist.",
    ],
    features: [
      "5 chapters: structure, order block, zone & liquidity, entry & risk, checklist",
      "Reading-flow table by timeframe (Daily → M1)",
      "Reveal-on-scroll animations",
    ],
  },
  "el-fuego": {
    tagline: "Showcase website for a restaurant and cocktail bar in Cotonou.",
    description: [
      "Single-page showcase website for a restaurant and cocktail bar in Cotonou: introduction, food and cocktail menu, atmosphere and contact, with scroll animations.",
    ],
    features: ["Animated hero", "Menu presentation", "Responsive design"],
  },
  "times-restaurant": {
    tagline: "Showcase website for a café, bar and grill in Cotonou.",
    description: [
      "Single-page showcase website for a café, bar and grill in Cotonou: introduction, menu, atmosphere and practical information.",
    ],
    features: ["Animated hero and sections", "Menu", "Responsive design"],
  },
  "wall-africa": {
    tagline: "Website for a digital agency: landing page, gallery and “About” page.",
    description: [
      "Web pages for Wall Africa, a digital agency: a landing page, an image gallery and an “About” page presenting the agency's story and values.",
      "Built during my third-year internship at Wall Africa (2025), whose main mission was redesigning the company website. During that internship I also built a newsletter for a client, wrote a user guide and worked on a tournament management project.",
    ],
    features: ["Landing page", "Image gallery", "“About” page"],
  },
  "ea-scalping-swing": {
    tagline: "MQL5 trading robot combining scalping and swing trading, with risk management.",
    description: [
      "My first trading robot for MetaTrader 5. It reads the trend with the 50 and 200 EMAs on H4, and opens scalping positions (pin bar + RSI divergence) or swing positions (break of structure + Fibonacci retracement).",
      "Volume is sized from the balance and the ATR, the stop loss from volatility, with at most 3 open positions and an automatic loss cut.",
    ],
    features: [
      "Trend detection with the 50 / 200 EMAs",
      "Pin bar, RSI divergence and Fibonacci signals",
      "ATR-based position sizing",
      "Limits: 3 positions max, automatic loss cut",
    ],
  },
  "sensai-care": {
    tagline: "Local AI assistant for home care, built directly on Ollama's HTTP API.",
    description: [
      "SENSAI Care helps an elderly person, a patient in rehabilitation or a caregiver understand their care documents, organise appointments and set reminders. Everything runs locally with Ollama, without any LLM framework. The chat (`sensai chat`) answers with its sources, extracts instructions from a document while checking every value against the source text, and can run a ReAct loop or a team of agents. The project is not a medical device.",
      "The code is split into four independent slices assembled through a single composition point, with import rules enforced by tests. I owned the P2 “Knowledge & Web” slice: TXT/Markdown/PDF ingestion, hybrid vector + keyword search on SQLite FTS5, citations, abstention, reranking and query decomposition. I also built the web app prototype (`sensai-web`). Every write goes through human approval, personal data is masked before reaching the model, and events are logged in a hash-chained audit log.",
    ],
    features: [
      "Hybrid document search (nomic-embed-text embeddings + SQLite FTS5) with citations and abstention, MRR of 0.81 measured on 40 questions",
      "Sourced extraction of a document's instructions, each value re-checked by code before approval",
      "Agents: ReAct loop (/mission), multi-agent team (/equipe), MCP servers",
      "Guardrails: human approval by default, YAML medical policy, personal data masking, hash-chained audit log",
      "Patient/caregiver web app prototype (standard-library HTTP server) and over 3,500 pytest tests",
    ],
  },
  "dashboard-widgets": {
    title: "Widget Dashboard",
    tagline: "Customisable dashboard made of widgets connected to external services (weather, RSS, crypto, GitHub, Spotify…).",
    description: [
      "Full-stack app where each user builds their page from widgets connected to external services. Each widget has its own settings and refresh rate, and the layout is saved per user. The app handles sign-up with email confirmation, session login, GitHub and Spotify account linking through OAuth 2.0, an admin page and an auto-generated `/about.json` catalogue.",
      "On the server, each service is a folder discovered at startup that exports its widgets, typed parameters and data-fetching function: adding a service does not touch shared code. Security: bcrypt-hashed passwords, OAuth tokens encrypted with AES-256-GCM, SSRF protection on RSS feeds, rate-limited login and validation of every input on the server. The whole stack starts with a single Docker Compose command.",
    ],
    features: [
      "7 services and 14 widgets: Open-Meteo, RSS, CoinGecko, JokeAPI, animals, GitHub, Spotify",
      "GitHub and Spotify OAuth 2.0, with tokens encrypted at rest and automatic refresh",
      "Hand-written grid and drag-and-drop, per-widget refresh, automatic retry on failure",
      "Service registry discovered at startup, with a generated /about.json catalogue",
      "Admin page (roles, suspension, deletion) and node:test and Jest tests",
    ],
  },
  mypgp: {
    title: "my_pgp — encryption",
    tagline: "Command-line tool encrypting with XOR, AES, RSA, ElGamal, X25519 and two PGP-style hybrid schemes, all rewritten in pure Python.",
    description: [
      "my_pgp encrypts and decrypts messages read from standard input. Every algorithm is implemented by hand with nothing but the Python standard library: XOR, AES-128/192/256 (tables, key schedule, state, block and stream), RSA with key generation, and the pgp-xor and pgp-aes hybrid schemes where the symmetric key is encrypted with RSA. The code also includes ElGamal and X25519 (RFC 7748) modules wired into the command line.",
      "The tool validates keys before reading input and follows strict exit codes. It is tested with unittest against the official FIPS-197 vectors. The limits imposed by the assignment (ECB, zero padding, RSA without padding) are documented. As a bonus, three interfaces drive the binary: terminal, local web demo and curses interface.",
    ],
    features: [
      "AES-128/192/256 implemented from scratch and checked against FIPS-197 vectors",
      "RSA with key-pair generation, and PGP-style RSA + XOR or RSA + AES hybrid encryption",
      "ElGamal and X25519 (Curve25519, RFC 7748) modules",
      "130+ unittest tests, strict argument validation, exit code 84 on error",
      "Bonus: terminal interface, local web demo and curses interface",
    ],
  },
  bloodhound: {
    tagline: "Penetration test of two Active Directory forests in a lab: 18 flags out of 18, up to Domain Admin.",
    description: [
      "Red Team project on the school's lab: full compromise of two Active Directory domains (HOUNDLABS.EPI and SECRET.HOUNDLABS.EPI), within a defined scope and rules of engagement. The repository contains the audit report (executive summary, technical analysis, MITRE ATT&CK mapping, CVSS, indicators of compromise, remediation), a timestamped operations log serving as chain of evidence, and 18 reproducible write-ups, one per vulnerability.",
      "The attack chain covers LDAP enumeration, AS-REP roasting, Kerberoasting, Kerberos delegation abuse (including RBCD), GPP passwords in SYSVOL, ACL abuse and NTDS extraction. Sensitive artefacts (dumps, tickets, VPN configuration) were removed from the repository.",
    ],
    features: [
      "Complete audit report: executive summary, MITRE ATT&CK, CVSS scores, IoCs and remediation plan",
      "18 educational write-ups in French, following the kill chain",
      "Timestamped operations log: real commands and outputs as chain of evidence",
      "Kerberos techniques (AS-REP roasting, Kerberoasting, delegation, RBCD) and Active Directory ACL abuse",
      "Defence materials: slides, guide and glossary",
    ],
  },
  "dr-cvrie": {
    title: "DR CVRIE — medical ML",
    tagline: "Medical machine learning: pneumonia detection on chest X-rays and clustering of patient testimonies by condition.",
    description: [
      "A two-part machine learning project. The supervised part classifies chest X-rays (Kaggle Chest X-Ray dataset) as NORMAL or PNEUMONIA: images are resized and flattened, classes are rebalanced with weights, and a random forest is compared with a logistic regression. According to the README, the logistic regression is kept, with 0.97 validation accuracy.",
      "The unsupervised part groups unlabelled patient testimonies: TF-IDF vectorisation, PCA reduction, then K-Means with the number of clusters chosen by silhouette score (9 clusters according to the README). Both parts exist as a Jupyter notebook and a Python script.",
    ],
    features: [
      "Medical image classification: random forest vs logistic regression, with weighted classes",
      "Evaluation: accuracy, recall, confusion matrix, log loss",
      "Text clustering: TF-IDF, PCA, K-Means and silhouette score",
      "Equivalent Jupyter notebooks and Python scripts",
    ],
  },
  arcade: {
    tagline: "Retro gaming platform in C++ where games and graphics libraries are dynamic libraries swappable at runtime.",
    description: [
      "Arcade loads shared libraries (.so) at runtime: three graphics libraries (NCurses, SDL2, SFML) and three games (Snake, Nibbler, Minesweeper). The player can switch renderer or game mid-game without restarting. The core handles the menu, scores and game loop through the IDisplay and IGame interfaces, shared with another team so both teams' libraries are compatible.",
      "Loading goes through a generic DLLoader. The project builds with CMake and includes Criterion unit tests and a developer guide to add a game or a renderer.",
    ],
    features: [
      "Dynamic loading of .so libraries through a generic DLLoader",
      "3 renderers (NCurses, SDL2, SFML) swappable at runtime",
      "3 games: Snake, Nibbler, Minesweeper",
      "IDisplay / IGame interfaces shared with a partner team",
      "Menu, score management, unit tests and developer guide",
    ],
  },
  nanotekspice: {
    tagline: "Logic circuit simulator in C++ that reads .nts files and is driven from an interactive shell.",
    description: [
      "NanoTekSpice simulates digital circuits described in a two-section file (.chipsets and .links). Components are created by a factory: inputs, outputs, constants, clock, elementary gates (and, or, xor, not), 4000-series chips (4001, 4011, 4030, 4069, 4071, 4081, 4013 flip-flop) and a logger. Values follow three-state logic (true, false, undefined).",
      "A shell lets you set inputs, run the simulation tick by tick and display the circuit state. The code follows an IComponent → AComponent → concrete components hierarchy, in C++20.",
    ],
    features: [
      ".nts file parser (.chipsets and .links sections) with explicit errors",
      "Component factory: gates, clock, 4001/4011/4030/4069/4071/4081/4013 chips, logger",
      "Three-state logic (True / False / Undefined)",
      "Interactive shell: input assignment, simulate, display, exit",
    ],
  },
  mygkrellm: {
    title: "MyGKrellm — system monitor",
    tagline: "Modular system monitor in C++, with a text (ncurses) or graphical (SFML) display.",
    description: [
      "A GKrellm-style system monitor built around the IModule and IDisplay interfaces. Each module reads one piece of system information (CPU, RAM, disks, network, processes, battery, kernel and OS, user and host, date and time) from /proc, /sys, uname or statvfs. The program displays them either in text mode with ncurses (-t) or in graphical mode with SFML (-g).",
    ],
    features: [
      "CPU, RAM, disk, network, process, battery, OS/kernel, host/user and date/time modules",
      "Data read from /proc, /sys/class/power_supply, uname and statvfs",
      "Two interchangeable displays: ncurses and SFML",
      "Architecture based on IModule / IDisplay interfaces",
    ],
  },
  "robot-factory": {
    title: "Robot Factory — assembler",
    tagline: "C assembler that turns a Corewar champion written in assembly (.s) into bytecode (.cor).",
    description: [
      "Robot Factory is the assembler of the Corewar project: it reads a champion's source code, parses the header (name, comment) and every instruction, checks parameter types (register, direct, indirect) against the opcode table, then writes the .cor binary file, including the program size.",
    ],
    features: [
      "Table of the 16 Corewar opcodes (live, ld, st, add, sub, and, or, xor, zjmp, ldi, sti, fork…)",
      "Parsing of the champion's header and body",
      "Parameter type encoding and binary .cor output",
      "Rewritten string library (my_strtok, my_strchr…)",
    ],
  },
  pipeto: {
    title: "Pipeto — secure code",
    tagline: "Audit and fix of the vulnerabilities in a C console simulating the control of a nuclear reactor.",
    description: [
      "Pipeto Console is a command-line interface that simulates running a nuclear reactor. It deliberately contains vulnerabilities and hidden functions. The job was to find these vulnerabilities and fix them with secure development practices.",
      "The repository contains the console code, unit tests and six fixes (.patch) for the check_cooling_pressure, configure_cooling_system, log_system_events, monitor_radiation_levels, run_diagnostic and set_reactor_power commands: input validation, integer overflow checks, memory management and bounded file reads.",
    ],
    features: [
      "Vulnerability analysis of a C console",
      "Six fixes delivered as .patch files",
      "Input validation and integer overflow checks",
      "Criterion unit tests",
      "Security report template",
    ],
  },
  popeye: {
    tagline: "Containerisation of a voting app as five services orchestrated with Docker Compose.",
    description: [
      "Popeye containerises a distributed voting app: a Flask voting interface, Redis as a queue, a Java worker moving votes to PostgreSQL, and a Node.js/Socket.IO results page. The repository contains one Dockerfile per service (including a multi-stage Maven build for the worker) and a docker-compose.yml defining three isolated networks, a persistent volume and the initial SQL schema.",
    ],
    features: [
      "One Dockerfile per service, including a multi-stage Maven build",
      "Docker Compose: 5 services, restart policy, dependencies",
      "Three separate networks (poll, result, back)",
      "Persistent PostgreSQL volume and initial schema",
    ],
  },
  chocolatine: {
    tagline: "GitHub Actions continuous integration pipeline for a C project: coding style, build, tests, banned functions and mirroring.",
    description: [
      "Chocolatine adds a GitHub Actions workflow to a C project (here, the Corewar assembler). The pipeline runs the Epitech coding-style check in its official container, builds and checks that the executables exist, runs the unit tests, looks for banned functions, then pushes to a mirror repository with an SSH key stored as a secret.",
    ],
    features: [
      "Coding-style check in a dedicated container",
      "Build and check that the executables exist",
      "Test run with timeout",
      "Banned-function detection",
      "Automatic repository mirroring on push",
    ],
  },
  cuddle: {
    title: "Cuddle — dataframes in C",
    tagline: "pandas-inspired dataframe library in C: CSV read and write, automatic typing, head, tail, shape.",
    description: [
      "Cuddle is a C library that handles tabular data like pandas. It reads a CSV file with any separator, automatically detects each column's type (boolean, integer, unsigned integer, float, string) and stores the values in a dataframe structure. You can then print it, write it back to CSV, take the first or last rows and get its dimensions.",
    ],
    features: [
      "df_read_csv and df_write_csv with configurable separator",
      "Automatic detection of each column's type",
      "df_head, df_tail, df_shape, df_info",
      "Memory release and allocation error handling",
    ],
  },
  "my-world": {
    tagline: "Isometric 3D terrain editor in C and CSFML, with zoom and rotation.",
    description: [
      "The my_world project: a height map is projected in isometric view and drawn with CSFML vertex arrays. The user can zoom with the + and - keys, rotate the map with the arrow keys (rotation computed with trigonometry), and navigate from a textured start screen.",
    ],
    features: [
      "Isometric projection of a 3D map",
      "Rendering with sfVertexArray",
      "Keyboard zoom",
      "Map rotation (cos / sin)",
      "Start screen and textures",
    ],
  },
  minishell: {
    tagline: "UNIX shell in C, with command chaining using “;”.",
    description: [
      "A UNIX shell written in C, in two stages. It reads commands, looks them up in the PATH and runs them through fork and execve, handles the cd builtin and detects crashes of the programs it launches (segmentation fault).",
      "The second version adds chaining several commands on one line with the “;” separator.",
    ],
    features: [
      "“;” command separator",
      "PATH lookup and execution through fork/execve",
      "cd builtin",
      "Signal detection (segmentation fault)",
    ],
  },
  "my-printf": {
    tagline: "Reimplementation of printf in C: conversions, flags, and scientific, hexadecimal, octal and binary notations.",
    description: [
      "A rewrite of printf using stdarg. It handles the %d, %i, %u, %c, %s, %p, %x, %X, %o, %b, %f, %F, %e, %E and %% conversions, plus the “+”, “-”, “#” and space flags, with each conversion in its own file.",
    ],
    features: [
      "Integer, floating-point and character conversions",
      "Scientific notation (%e, %E)",
      "Bases 2, 8 and 16, and pointers",
      "+ - # and space flags",
    ],
  },
};
