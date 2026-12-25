export const projects = [
  {
    slug: "sprpta-complaints",
    shortTitle: "SPRPTA CRMS",
    year: "2026/27",
    kind: "Group project, real client",
    title: "SPRPTA CRMS",
    leadImage: "/resources/sprpta/login.webp",
    inProgress: true,
    summary:
      "SPRPTA Complaint and Recommendation Management System. One place for the Southern Provincial Road Passenger Transport Authority to receive, track and resolve public complaints and recommendations about bus and trishaw services.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "pgvector", "Ollama"],
    status: "2026/2027, Group project (real client), In progress",
    githubUrl: "https://github.com/vihazm/sprpta-system.git",
    problem:
      "Complaints and recommendations about bus and trishaw services in Galle, Matara and Hambantota reach our client, the Southern Provincial Road Passenger Transport Authority (SPRPTA) in Sri Lanka, by email, letter, WhatsApp, SMS, phone and in person. They are handled by hand, with no consistent tracking, deadlines or record of what was decided. This system gives the authority one place to manage the whole process.",
    role:
      "I lead a team of six students. I attended all the project meetings and prepared the project documents. I built the Admin module, the common login and landing page, messaging, password reset for complainants and the core database tables. I also run the team's GitHub workflow, reviewing, testing and merging everyone's work. In the admin area I built user and master data management, statistics and reports, message templates, system health monitoring, time targets, rating values and usage logs. A teammate built policy document management, which currently runs in development only.",
    decisions: [
      "Next.js with a separate FastAPI backend — Python suits the AI and PDF work, while Next.js checks page access on the server and forwards API requests to the backend. The backend uses SQLAlchemy with PostgreSQL and is tested with pytest.",
      "A clear path for every case — A complainant submits through the portal, or Level 1 staff enter the complaint. Level 1 checks it, sets its severity and forwards it to the right area. The Level 2 area officer decides it or escalates it, implementing staff carry out the decision and Level 2 approves the result. Escalated cases are decided and approved only by the Level 3 Chairman.",
      "Time targets and duplicate checks — Each severity has a number of days to forward, decide and close, which drive the due-soon and overdue flags. Complaints about the same vehicle from the last 30 days are compared by wording, date, time, category and route. Close matches need a Level 1 decision, and nothing is merged automatically.",
      "Auto-fill that doesn't guess — The entry form reads details from a message, email or photo, fills in only what is written there and keeps the original. It still needs testing on real phone photos.",
      "AI on local models — Models run locally through Ollama, with pgvector storing embeddings of policy clauses so the system can find the ones closest in meaning to a complaint. PyMuPDF reads policy PDFs and text in photos, and personal numbers and emails are stripped before text reaches the AI.",
      "Security built in — Passwords are hashed with Argon2, sessions expire and accounts lock after repeated failed logins. Verification codes are time-limited, permissions are checked on the server, uploaded files are checked, the audit log can't be edited and a daily backup script is included.",
    ],
    challenges:
      "An update to Level 1 had been built on an outdated copy of the main branch, and its features had drifted from how the system worked, so merging it wasn't safe. I set out what to keep, change and drop, and it was rebuilt on the current code in separate pull requests, which I reviewed and tested before release. Next time I would have everyone update from main regularly and merge in small pieces, so work can't drift that far.",
    outcome:
      "Work started on 7 November 2026 and is due at the end of February 2027. As of 23 December, about 89% of the 66 planned features were complete, with 657 automated tests passing. The full complaint flow, the complainant and ground staff portals and the admin area all work, while AI suggestions run in development only. The client has seen the system and given an initial thumbs-up. Still to come are the AI features outside development, Sinhala and Tamil checks on every screen, SMS messaging, team ratings and summaries for the Chairman.",
    images: [
      { src: "/resources/sprpta/office-staff-dashboard.webp", alt: "SPRPTA CRMS office staff dashboard with quick complaint entry" },
      { src: "/resources/sprpta/area-officer-dashboard.webp", alt: "SPRPTA CRMS area officer dashboard with the case list" },
      { src: "/resources/sprpta/create-account.webp", alt: "SPRPTA CRMS create account screen for complainants" },
      { src: "/resources/sprpta/admin-dashboard.webp", alt: "SPRPTA CRMS system administrator dashboard" },
      { src: "/resources/sprpta/login.webp", alt: "SPRPTA CRMS sign-in page" },
    ],
  },
  {
    slug: "ledge",
    shortTitle: "Ledge",
    year: "2026",
    kind: "Personal project",
    title: "Ledge",
    leadImage: "/resources/ledge/splash.webp",
    // Tall phone screenshots. These stand side by side in the picture, left to right,
    // with the middle one tallest. Narrow frames show only the middle three.
    phone: true,
    showcase: [
      "/resources/ledge/summary.webp",
      "/resources/ledge/home.webp",
      "/resources/ledge/splash.webp",
      "/resources/ledge/new-expense.webp",
      "/resources/ledge/settings.webp",
    ],
    inProgress: false,
    summary:
      "A small, offline expense planner for Android. Add what you spend in a few taps, see how the month compares with your budget, and find out where the money went. No account, no ads and no internet needed.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "SQLite", "DataStore", "Coroutines", "MVVM"],
    status: "2026, Personal project, Version 1.0 complete",
    githubUrl: "https://github.com/vihazm/ledge.git",
    apkUrl: "/downloads/Ledge-1.0.apk",
    problem:
      "Keeping track of everyday spending only works if adding an expense is quick and the result is easy to read. Many budgeting apps ask for an account or bury the basics under features most people never use. Ledge does one job: record what you spend, compare it with a monthly budget and show where it went, with everything kept on the phone.",
    role:
      "This is a solo project. I came up with the idea and the name, set the scope and chose the design direction. I decided what went into version 1.0, had it tested on my own phone and manage the GitHub repository. I chose to keep the app offline and to share it outside Google Play for now.",
    decisions: [
      "Offline by design — Expenses are stored on the phone in a Room database, with budgets in DataStore. The app has no server or login and asks for no permissions. A CSV export gives users a copy of their data to open in Excel or Google Sheets.",
      "A chart you can touch — Home shows the month as a rising line against the budget and an even spending pace. Dragging along it shows the total and expenses for any day, and the line turns warm once it passes the budget.",
      "Budgets that respect the past — A budget carries forward until it is changed, so setting a new one never rewrites how earlier months went.",
      "Hard to lose data by accident — Swiping to delete can be undone, tapping Save repeatedly still adds one expense, and deleting a category moves its expenses to Other instead of removing them.",
      "Motion with a purpose — The logo is an L that is also a ledge with a ball resting on it, and it builds itself when the app opens. Totals roll like an odometer and the chart bends into its new shape. It is all built with Compose's own animation tools, and the opening is skipped when animations are turned off on the phone.",
      "Readable for everyone — Layouts were checked at twice the normal text size, where long amounts shrink to fit instead of being cut off. Buttons and charts have labels for screen readers.",
    ],
    challenges:
      "Dragging along the chart felt rough because the whole Home screen was rebuilt for every day the finger passed. The fix was to update only the total and the marker during the drag, and refresh the list once the finger pauses. In the development build, the slowest 10% of frames went from 93 ms or more to about 20 ms or more. Next time I would measure on a real phone from the start, because the emulator was too slow on my PC to judge smoothness.",
    outcome:
      "Work started on 3rd December 2026 and version 1.0 was complete on 25 December. It covers adding and editing expenses, past months, search, filters, custom categories, budgets, category and weekly summaries, and CSV export. All 35 automated tests pass, covering the calculations, the database and the change from one month to the next, and the main flows were checked on a real phone. It supports Android 7 and newer. A signed APK can be downloaded from this page.",
    images: [
      { src: "/resources/ledge/splash.webp", alt: "Ledge opening screen with its logo, an L with a ball resting on it" },
      { src: "/resources/ledge/empty-home.webp", alt: "Ledge home screen before any expenses are added" },
      { src: "/resources/ledge/new-expense.webp", alt: "Ledge new expense form" },
      { src: "/resources/ledge/home.webp", alt: "Ledge home screen with this month's spending and recent expenses" },
      { src: "/resources/ledge/summary.webp", alt: "Ledge summary of spending by category" },
      { src: "/resources/ledge/settings.webp", alt: "Ledge settings with budget, categories and CSV export" },
    ],
  },
  {
    slug: "homehero",
    shortTitle: "HomeHero",
    year: "2026",
    kind: "University team project",
    leadImage: "/resources/homehero/landing-hero.webp",
    title: "HomeHero",
    summary:
      "Connects Sri Lankan households with verified home service providers, and gives providers one place to manage jobs, memberships and earnings.",
    tags: ["React", "Node.js", "Express", "PostgreSQL"],
    status: "2026, University team project, Completed",
    liveUrl: "https://home-hero-version5-0.vercel.app",
    githubUrl: "https://github.com/visal2057/homeHeroVersion5.0.git",
    problem:
      "HomeHero was designed to make it easier for Sri Lankan households to find and connect with trusted service providers for services such as cleaning, gardening, plumbing, pet care, and AC repair. The system also addresses the difficulty service providers face in managing jobs, memberships, invoices, earnings, and notifications in one place.",
    role:
      "Team project. I worked across the overall system and was particularly responsible for the Admin module, including system administration, service-provider verification, management functions, and related workflows. I also helped coordinate the team and acted as the leader.",
    decisions: [
      "PERN stack — used PostgreSQL, Express/Node.js, and React to build a modern full-stack web application.",
      "Membership-based service-provider model — service providers pay for memberships to receive jobs, instead of customers paying providers directly through the platform.",
      "Invoicing and earnings tracking — added to better support the real operational workflow of service providers.",
    ],
    challenges:
      "Coordinating multiple modules across a team while keeping the system consistent was one of the biggest challenges. With more experience now, I would plan the architecture and API contracts earlier, establish clearer component and coding conventions, and design the user experience more systematically before implementation.",
    outcome:
      "A working web-based household-services platform developed as a university team project. It includes customer, service-provider, payment, administration, verification, invoicing, earnings, and notification functionality. It was deployed once and later taken down to be improved further before redeployment.",
    images: [
      { src: "/resources/homehero/landing-hero.webp", alt: "HomeHero landing page hero section" },
      { src: "/resources/homehero/services.webp", alt: "HomeHero services grid" },
      { src: "/resources/homehero/login.webp", alt: "HomeHero member login screen" },
      { src: "/resources/homehero/admin-user-management.webp", alt: "HomeHero admin user management screen" },
      { src: "/resources/homehero/admin-sp-tracking.webp", alt: "HomeHero admin service-provider tracking and MVP providers screen" },
      { src: "/resources/homehero/admin-dashboard.webp", alt: "HomeHero system admin dashboard" },
      { src: "/resources/homehero/verification-applications.webp", alt: "HomeHero verification admin applications screen" },
    ],
  },
  {
    slug: "news-app",
    shortTitle: "GlobalNews",
    year: "2026",
    kind: "Solo project",
    leadImage: "/resources/news-app/landing-hero.webp",
    title: "GlobalNews",
    summary: "A news aggregator that lets users filter articles by keyword, date, source, and language, then view them on their original publisher's site.",
    tags: ["React", "Express.js", "Node.js", "NewsAPI", "Headless UI", "Vite"],
    status: "2026, Solo project, Completed",
    liveUrl: "https://global-news-by-vihazm.vercel.app/",
    githubUrl: "https://github.com/vihazm/GlobalNews.git",
    problem:
      "News is scattered across dozens of outlets, each with its own site and search tools. GlobalNews gives users a single search interface to query global news by keyword, date, language, and source (BBC vs. other outlets), then sends them directly to the original article on the publisher's site rather than hosting the content itself.",
    role:
      "Solo full-stack build. Designed and implemented both the Express backend (NewsAPI proxy) and the React frontend (search UI, custom dropdown components, and an animated canvas globe visualization), including the theming system and API integration.",
    decisions: [
      "Backend as a thin proxy — the Express server exists mainly to keep the NewsAPI key server-side (out of the frontend bundle) and to assemble query parameters (keyword, date range, language, domain filtering) before forwarding to https://newsapi.org/v2/everything.",
      "Custom canvas globe instead of a 3D library — GlobeBackground.jsx renders a rotating dotted-globe using a hand-built Fibonacci sphere lattice and ellipse-approximated continent silhouettes on a 2D canvas, avoiding a Three.js dependency for a purely decorative background.",
      "Headless UI for the dropdowns — FancySelect.jsx wraps Headless UI's accessible Listbox instead of native <select>, so the source/language pickers can be fully restyled to match the glass-panel theme while keeping keyboard/screen-reader accessibility.",
      "Light/dark theming via a data-theme attribute mirrored onto <html>, needed specifically because Headless UI portals its dropdown panels to document.body, outside the themed .page container.",
      "Client-side result re-sorting — after fetching from NewsAPI (sorted by relevancy), results are further sorted client-side to bubble up articles whose titles contain the exact search keyword.",
    ],
    challenges:
      "The main technical wrinkle was theming across portaled UI: Headless UI renders dropdown menus outside the app's DOM tree, so CSS scoped to the themed container didn't reach them, requiring the theme attribute to be duplicated onto the document root. Building a recognizable rotating globe without a 3D graphics library also took iteration — approximating continents as lat/lon ellipses on a Fibonacci-distributed point sphere, then hand-tuning per-theme color/glow/atmosphere values so it read well in both light and dark mode.",
    outcome:
      "A working full-stack app, deployed with a live demo: an Express backend that proxies and filters NewsAPI queries, and a Vite/React frontend with keyword/date/source/language search, quick-search category chips (Technology, Business, Sports, Health, Entertainment), a light/dark theme toggle, and an animated globe hero background.",
    images: [
      { src: "/resources/news-app/landing-hero.webp", alt: "GlobalNews dark-mode landing page with search form" },
      { src: "/resources/news-app/search-results.webp", alt: "GlobalNews search results grid" },
      { src: "/resources/news-app/light-mode.webp", alt: "GlobalNews landing page in light mode" },
    ],
  },
  {
    slug: "northstar-rentals",
    shortTitle: "Northstar Rentals",
    year: "2025/26",
    kind: "Solo project",
    leadImage: "/resources/northstar-rentals/view-fleet.webp",
    title: "Northstar Rentals",
    summary:
      "A desktop system for an exotic/luxury car rental business to manage its fleet, reservations, customers, and staff access from one place.",
    tags: ["C#", "WinForms", "PostgreSQL", "Npgsql"],
    status: "2025/2026, Solo project, Completed",
    githubUrl: "https://github.com/vihazm/NorthstarCollection_portal.git",
    problem:
      "NorthstarCollection Portal was built to give a small exotic/luxury car rental business a single desktop system for running day-to-day operations — tracking the fleet, taking reservations, managing customers, and giving staff role-appropriate access — instead of juggling spreadsheets or ad hoc records for cars, bookings, and staff logins.",
    role:
      "Solo project. I designed and built the full system — the WinForms UI, the PostgreSQL schema, and the data layer connecting them — covering login/roles, the three dashboards, fleet management, reservations, customer history, and user administration.",
    decisions: [
      "C# WinForms + PostgreSQL — chose a native Windows desktop stack with Npgsql for the database layer, styled with Guna.UI2 and MaterialSkin rather than building a web frontend, since the target users are internal staff on fixed workstations.",
      "Role-based dashboards — Admin, Manager, and Sales each get their own dashboard wired to only the features relevant to that role, rather than one dashboard with permission checks scattered through it.",
      "Status-driven fleet state — a car's availability is derived from its reservation history and a manual status field together, so \"Available\" / \"Rented\" / \"Unavailable\" stays consistent without a separate scheduling system.",
    ],
    challenges:
      "The database was originally wired up with a hardcoded connection string and plain-text password storage — fine for getting the app working end-to-end quickly, but not something that should sit in source control or in the database long-term. Going back to fix those after the fact (hashing passwords with a migration path for already-seeded accounts, moving config to an ignored file) was straightforward, but it would have been cleaner to decide on those patterns before writing the first login query. With more experience now, I'd set up config/secrets handling and a basic security posture (hashing, parameterized queries throughout) from the very first commit instead of retrofitting them later.",
    outcome:
      "A working C# WinForms desktop application backed by PostgreSQL. It supports three staff roles with different permissions, handles the full reservation lifecycle (booking → VAT-inclusive pricing → marking a car as rented), tracks per-customer spend and loyalty tier, and exports login audit logs. Since the initial build, I've gone back in and hardened it — passwords are now hashed instead of stored in plain text, double-bookings on the same car are blocked, and the database connection string was moved out of source into a local config file so the project could be pushed to GitHub safely.",
    images: [
      { src: "/resources/northstar-rentals/login.webp", alt: "Northstar Collection Portal login screen" },
      { src: "/resources/northstar-rentals/admin-dashboard.webp", alt: "Northstar Collection Portal admin dashboard" },
      { src: "/resources/northstar-rentals/view-fleet.webp", alt: "Northstar Collection Portal fleet view with car details" },
      { src: "/resources/northstar-rentals/view-statistics.webp", alt: "Northstar Collection Portal monthly statistics screen" },
      { src: "/resources/northstar-rentals/user-management.webp", alt: "Northstar Collection Portal user management screen" },
    ],
  },
  {
    slug: "goldspice",
    shortTitle: "GoldSpice",
    year: "2025",
    kind: "Solo project",
    leadImage: "/resources/goldspice/login.webp",
    // Part of the picture to keep in view in the projects list (across, down).
    leadFocus: "50% 29%",
    title: "GoldSpice",
    summary:
      "A desktop point-of-sale and store management app for a Ceylon spice business, with separate logins for admins, managers and cashiers.",
    tags: ["NetBeans", "Java", "MySQL"],
    status: "2025, Solo project, Completed",
    githubUrl: "https://github.com/vihazm/goldspice-pos",
    problem:
      "Small spice shops often track stock, prices and sales by hand, which leads to mistakes and no clear view of how the business is doing. GoldSpice is a desktop point-of-sale and store management app for a conceptual Ceylon spice business with the same name. It has separate logins for admins, managers and cashiers, so each person only sees the tools they need.",
    role:
      "Solo build in NetBeans with Java. I designed and implemented the Swing desktop interface in NetBeans, the controller layer, and the MySQL database it runs on, including the schema, seed data and the branding across every screen.",
    decisions: [
      "MVC structure. The screens (View) never touch the database directly. A Controller layer handles all SQL, so the database logic stays in one place.",
      "Role-based dashboards. After login, the user's role decides which dashboard opens, so cashiers can't reach pricing or user management.",
      "Bills saved as one transaction. A bill and its line items are written together and rolled back if anything fails, so there are no half-saved sales.",
      "Shared logo helper. One small class draws the logo on every screen, so it looks the same everywhere and is easy to change.",
    ],
    challenges:
      "The hardest part was rebuilding the database from scratch with no original schema after XAMPP MySQL server crashed unexpectedly and took out the entire database before I had taken any backups. Next time I'd definitely use reliable tools, move the database settings into a config file, hash passwords, and design a more intuitive UI.",
    outcome:
      "A working local desktop app backed by a MySQL database. Admins manage users and products, managers update prices and view sales (with a filter by quarter), and cashiers create customer bills. Saving a bill records it and each of its line items. I tested the main flows (logins, product and user changes, pricing, billing and sales) by running them against the real app. It is not packaged for others yet: the database password is hardcoded, user passwords are stored as plain text since this was a very beginner-level project for the 2nd Semester at LNBTI.",
    images: [
      { src: "/resources/goldspice/login.webp", alt: "GoldSpice login screen" },
      { src: "/resources/goldspice/admin-dashboard.webp", alt: "GoldSpice admin dashboard" },
      { src: "/resources/goldspice/manager-dashboard.webp", alt: "GoldSpice manager dashboard" },
      { src: "/resources/goldspice/product-management.webp", alt: "GoldSpice product management screen" },
      { src: "/resources/goldspice/pricing-management.webp", alt: "GoldSpice pricing management screen" },
      { src: "/resources/goldspice/user-management.webp", alt: "GoldSpice user management screen" },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

export const getLeadImage = (project) =>
  project.images?.find((image) => image.src === project.leadImage);

export const getState = (project) => (project.inProgress ? "In progress" : "Completed");
