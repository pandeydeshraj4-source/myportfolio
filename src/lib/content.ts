// ─────────────────────────────────────────────────────────────────────────────
// All text on the site lives in this one file. Edit here, save, done.
// (Project source code + recorded output live in ./projectSources.ts.)
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Desh Raj Pandey",
  monogram: "DRP",
  title: "Desh Raj Pandey — Portfolio",
  description:
    "First-year B.Tech CSDS student at NSUT Delhi, Python builder, and Data Science learner documenting the journey.",
  email: "pandeydeshraj4@gmail.com",
  city: "Delhi",
  timeZone: "Asia/Kolkata",
  githubProfile: "https://github.com/pandeydeshraj4-source",
  githubRepo: "https://github.com/pandeydeshraj4-source/desh-raj-pandey-projects",
  copyright: "© 2026 Desh Raj Pandey",
};

export const nav = [
  { label: "About", target: "about" },
  { label: "Work", target: "projects" },
  { label: "Story", target: "story" },
  { label: "Contact", target: "contact" },
] as const;

// Colour themes offered in the header's Theme menu. `id` matches [data-theme] in src/styles.css.
export const themes = {
  label: "Theme",
  options: [
    { id: "sand", label: "Sand" },
    { id: "midnight", label: "Midnight" },
    { id: "forest", label: "Forest" },
    { id: "ocean", label: "Ocean" },
  ],
} as const;

export type SocialIcon = "github" | "instagram" | "linkedin" | "x";

// Leave href empty ("") to hide a social link.
export const socials: { label: string; href: string; icon: SocialIcon }[] = [
  { label: "GitHub", href: "https://github.com/pandeydeshraj4-source", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/desh.raj.pandey/", icon: "instagram" },
  { label: "LinkedIn", href: "", icon: "linkedin" },
  { label: "X", href: "", icon: "x" },
];

export const hero = {
  eyebrow: "Portfolio · Delhi, India",
  // Shown next to a live dot at the top of the page. Set to "" to hide it.
  availability: "Open to internships and freelance work",
  name: "Desh Raj Pandey",
  role: "B.Tech CSDS student · Data Science learner · Python builder",
  skills: ["Python fundamentals", "HTML & web basics", "Data analysis", "AI for work automation"],
  skillsLabel: "Currently sharpening",
  intro:
    "First-year B.Tech CSDS student at NSUT, Delhi. I'm building Python projects every week while learning data science through a NIELIT diploma — clear on fundamentals, hungry to ship real work.",
  primaryCta: "Explore my work",
  secondaryCta: "Contact me",
  scrollLabel: "Scroll",
  abilityCta: "View my ability card",
  hireCta: "Hire me",
  backToTop: "Back to top",
  skipLink: "Skip to content",
  portraitAlt: "Portrait of Desh Raj Pandey wearing glasses and a black t-shirt",
};

// The opening sequence. It plays once per browser session and can be skipped.
export const intro = {
  label: "Portfolio",
  year: "2026",
  skip: "Skip intro",
  loading: "Loading",
};

export const abilityCard = {
  kicker: "Ability card",
  title: "Desh Raj Pandey",
  role: "Builder",
  lines: [
    "B.Tech CSDS @ NSUT",
    "Diploma in Data Science @ NIELIT",
    "Be10x Certified — AI for Work Automation",
  ],
  stats: [
    { label: "Python", value: "Core" },
    { label: "Data", value: "Analysis" },
    { label: "AI", value: "Automation" },
  ],
  serial: "DRP · 001 · DELHI",
  // The back of the card lists the first groups of `toolkit` below.
  backKicker: "Capabilities",
  backGroups: 4,
  flipCta: "Flip card",
  flipBackCta: "Flip back",
};

export const about = {
  eyebrow: "About",
  heading: "Who I am",
  paragraphs: [
    "I'm Desh Raj Pandey, a first-year B.Tech Computer Science and Data Science student at NSUT, Dwarka, Delhi. I got into tech through curiosity — asking how things work, then rebuilding them until they did.",
    "Right now I'm sharpening Python fundamentals, picking up data analysis tools, and shipping small projects every week. Alongside my degree I'm pursuing a diploma in Data Science from NIELIT and I'm certified by Be10x in using AI for work automation.",
  ],
  facts: [
    { emoji: "📍", title: "NSUT, Dwarka, Delhi", detail: "B.Tech CSDS · First Year" },
    { emoji: "🎓", title: "NIELIT", detail: "Diploma in Data Science (ongoing)" },
    { emoji: "🏅", title: "Be10x Certified", detail: "AI for Work Automation", certificate: true },
  ],
  certificateCta: "View certificate",
  certificateAlt:
    "Be10x certificate of completion awarded to Desh Raj Pandey for the AI Tools & Claude Workshop, issued August 23rd, 2026",
  certificateCaption: "Be10x — AI Tools & Claude Workshop · Issued 23 August 2026",
  // From the CV
  statsHeading: "By the numbers",
  stats: [
    { value: "99.2", unit: "percentile", label: "JEE Main · AIR 9281" },
    { value: "7825", unit: "AIR", label: "NEET (UG)" },
    { value: "99+", unit: "percentile", label: "CUET" },
    { value: "90%", unit: "", label: "Class XII · CBSE" },
  ],
};

export const timeline = {
  eyebrow: "Story",
  heading: "The story so far",
  pillLabel: "Story",
  chapterLabel: "Chapter",
  entries: [
    {
      year: "2024",
      title: "Where it started",
      description:
        "Finished Class 12 and chose CSDS at NSUT. First real exposure to programming was Python — and I never looked back.",
    },
    {
      year: "2024",
      title: "Python fundamentals",
      description:
        "Built a stack of small Python projects — scripts, mini tools, and CLI utilities — to lock in the fundamentals before moving on.",
    },
    {
      year: "2024",
      title: "Diploma in Data Science (NIELIT)",
      description:
        "Enrolled in NIELIT's Data Science diploma to get a structured, credential-backed path into data analysis.",
    },
    {
      year: "2026",
      title: "Be10x Certification",
      description:
        "Certified by Be10x in using AI for work automation. Started wiring AI tools into everyday workflows and personal projects.",
    },
    {
      year: "2026",
      title: "Building in public",
      description:
        "First year at NSUT, weekly projects, clear fundamentals in Python, HTML and data analysis. Next: bigger projects and real-world data work.",
    },
  ],
};

export type ValueIcon = "hammer" | "layers" | "eye" | "sparkles";

export const values: {
  eyebrow: string;
  heading: string;
  items: { icon: ValueIcon; title: string; line: string }[];
} = {
  eyebrow: "Values",
  heading: "What matters to me",
  items: [
    { icon: "hammer", title: "Build to learn", line: "I learn fastest by shipping small, real things." },
    { icon: "layers", title: "Fundamentals first", line: "Clear basics beat flashy shortcuts." },
    { icon: "eye", title: "Show the work", line: "Public projects, public progress." },
    { icon: "sparkles", title: "Use AI, don't hide it", line: "Automation frees time for the hard parts." },
  ],
};

// `slug` must match a key in ./projectSources.ts
export const projects = {
  eyebrow: "Selected work",
  heading: "Things I've built",
  intro:
    "From a beauty-brand website to hands-on Python experiments. Each project has its own space — open one to explore the thinking, the code, and the result.",
  // 3D gallery
  stageLabel: "Project gallery",
  stageHint: "Drag, swipe or use the arrows",
  openProject: "Open project",
  prev: "Previous project",
  next: "Next project",
  goTo: "Go to",
  view3d: "3D view",
  viewSimple: "Simple view",
  viewLabel: "Gallery view",
  indexHeading: "More experiments",
  pythonKind: "Python program",
  linesUnit: "lines",
  // Website project details
  liveCta: "Visit live site",
  sourceCta: "View source on GitHub",
  problemLabel: "The problem",
  solutionLabel: "The solution",
  featuresLabel: "What it does",
  stackLabel: "Built with",
  screensLabel: "Screens",
  openCta: "Code & demo",
  githubCta: "View full code on GitHub",
  repoCta: "Browse the whole repo",
  codeLabel: "Sample code",
  demoLabel: "Demo — it working",
  demoNote: "Recorded from a real run of this exact file. Highlighted text is what was typed in.",
  liveNote: "This is a desktop window app, so here is a live copy you can click — same buttons, same logic.",
  runAgain: "Run again",
  expandCode: "Show full code",
  collapseCode: "Show less code",
  featuredCount: 6,
  items: [
    {
      slug: "email-simulator",
      title: "Email Simulator",
      blurb: "Users, inboxes and emails modelled as classes — send, list, read and delete, with read status and timestamps.",
      tags: ["Classes", "OOP", "datetime"],
    },
    {
      slug: "gui-calculator",
      title: "Desktop Calculator",
      blurb: "A dark-themed calculator window built with Tkinter: button grid, backspace, percent and divide-by-zero handling.",
      tags: ["Tkinter", "GUI", "Events"],
    },
    {
      slug: "medical-validator",
      title: "Medical Data Validator",
      blurb: "Checks a list of patient records against rules for IDs, age, gender and medications using regular expressions.",
      tags: ["Regex", "Validation", "Dictionaries"],
    },
    {
      slug: "isbn-validator",
      title: "ISBN Validator",
      blurb: "Validates ISBN-10 and ISBN-13 codes by computing the check digit, with clear messages for bad input.",
      tags: ["Algorithms", "Error handling"],
    },
    {
      slug: "caesar-cipher",
      title: "Caesar Cipher",
      blurb: "Encrypts and decrypts text by shifting the alphabet with a translation table. Decodes a secret message.",
      tags: ["Strings", "Functions"],
    },
    {
      slug: "marksheet",
      title: "Marksheet",
      blurb: "Looks up a student by name, class and roll number, then prints marks, total and percentage.",
      tags: ["Lists", "Dictionaries", "Input"],
    },
    {
      slug: "atm",
      title: "ATM Lookup",
      blurb: "Matches card number, holder and mobile number against a small account list and shows the bank details.",
      tags: ["Dictionaries", "Loops"],
    },
    {
      slug: "config-manager",
      title: "User Configuration Manager",
      blurb: "Add, update, delete and view user settings stored in a dictionary, with friendly result messages.",
      tags: ["Functions", "Dictionaries"],
    },
    {
      slug: "planet-class",
      title: "Planet Class",
      blurb: "A Planet class with input checks, a readable string form and an orbit method.",
      tags: ["Classes", "Exceptions"],
    },
    {
      slug: "pin-extractor",
      title: "PIN Extractor",
      blurb: "Pulls a hidden PIN out of poems by measuring the length of the nth word on the nth line.",
      tags: ["Strings", "Loops"],
    },
    {
      slug: "instrument-inventory",
      title: "Musical Instrument Inventory",
      blurb: "A first class with attributes and methods that describe and play instruments.",
      tags: ["Classes"],
    },
    {
      slug: "rps",
      title: "Rock, Paper, Scissors",
      blurb: "Play against the computer's random pick.",
      tags: ["random", "Conditionals"],
    },
    {
      slug: "otp",
      title: "OTP Verifier",
      blurb: "Generates a six-digit one-time password and checks what you type against it.",
      tags: ["random", "Input"],
    },
    {
      slug: "cli-calculator",
      title: "Command-line Calculator",
      blurb: "Two numbers and an operator in, a result out — with divide-by-zero and bad-operator checks.",
      tags: ["Input", "Conditionals"],
    },
    {
      slug: "leap-year",
      title: "Leap Year Checker",
      blurb: "The leap-year rule written twice: once with if/else and once with match-case.",
      tags: ["match-case", "Logic"],
    },
    {
      slug: "number-pattern",
      title: "Number Pattern Generator",
      blurb: "Builds a number sequence up to n, with checks for wrong input types.",
      tags: ["Loops", "Validation"],
    },
  ],
};

// Websites shown in the gallery ahead of the Python programs.
// Screenshots are matched by `slug` in src/components/work/webShots.ts.
export const webProjects = [
  {
    slug: "beautykart",
    title: "BeautyKart",
    kind: "Website",
    year: "2026",
    blurb:
      "A website for BeautyKart, a beauty brand offering deals on beauty products: 225 catalogue pages from three makeup and skincare brands, sorted by what each product does.",
    tags: ["JavaScript", "CSS", "HTML"],
    live: "https://pandeydeshraj4-source.github.io/beautykart-new/",
    liveLabel: "pandeydeshraj4-source.github.io/beautykart-new",
    repo: "https://github.com/pandeydeshraj4-source/beautykart-new",
    problem:
      "The catalogues of Colors Queen, Mila Beauté and Nature's Essence are long page-by-page brochures — 225 pages in all — so finding one lipstick, kajal or serum means flipping through every one.",
    solution:
      "Every page is sorted into its brand's sections and into eight shared categories, with search across all pages, a page-flip reader, saved pages and a WhatsApp enquiry for the exact page.",
    features: [
      "A drag-to-turn 3D ring of catalogue covers on the home page",
      "Page reader with page-flip, thumbnails, keyboard arrows, swipe and zoom",
      "Search across all 225 pages, with matches highlighted",
      "Saved pages that can be sent as one WhatsApp message",
      "Eight categories that gather matching pages from every brand",
    ],
    stack: ["JavaScript, no framework", "CSS", "HTML", "Node.js", "SQLite", "GitHub Pages"],
    note: "The live link shows the catalogue. The shop, customer accounts and admin portal in the source code need its Node.js server.",
    shots: [
      { id: "home", label: "Home", alt: "BeautyKart home page: the headline 'Beauty, shade by shade.' beside a 3D ring of catalogue covers on a black and red background" },
      { id: "brand", label: "Brand", alt: "BeautyKart Colors Queen page showing 125 pages, 9 sections and a row of section filters" },
      { id: "category", label: "Category", alt: "BeautyKart Lips category page showing 54 pages from 2 brands" },
      { id: "mobile", label: "Phone", alt: "BeautyKart home page on a phone, with the headline above the catalogue covers" },
    ],
  },
] as const;

// What I work with. `project` opens that project when the item is clicked; it must be a
// slug from `projects.items` or `webProjects`. `note` says where the skill was used or learned.
export const toolkit: {
  eyebrow: string;
  heading: string;
  intro: string;
  openLabel: string;
  groups: { title: string; items: { name: string; note?: string; project?: string }[] }[];
} = {
  eyebrow: "Toolkit",
  heading: "What I work with",
  intro: "Nothing here is a rating. Each item points to where I used it or where I'm learning it.",
  openLabel: "Open",
  groups: [
    {
      title: "Languages",
      items: [
        { name: "Python", note: "16 programs on GitHub", project: "email-simulator" },
        { name: "JavaScript", note: "BeautyKart", project: "beautykart" },
        { name: "HTML & CSS", note: "BeautyKart", project: "beautykart" },
      ],
    },
    {
      title: "Python",
      items: [
        { name: "Classes & OOP", note: "Email Simulator", project: "email-simulator" },
        { name: "Regular expressions", note: "Medical Data Validator", project: "medical-validator" },
        { name: "Tkinter GUI", note: "Desktop Calculator", project: "gui-calculator" },
        { name: "Error handling", note: "ISBN Validator", project: "isbn-validator" },
        { name: "match-case", note: "Leap Year Checker", project: "leap-year" },
      ],
    },
    {
      title: "Data",
      items: [
        { name: "Data analysis", note: "NIELIT Data Science diploma, ongoing" },
        { name: "Microsoft Excel" },
      ],
    },
    {
      title: "AI for work",
      items: [
        { name: "AI agents & Generative AI", note: "Be10x AI Tools Workshop" },
        { name: "AI-assisted dashboards" },
        { name: "Presentations with AI" },
      ],
    },
    {
      title: "Tools & platforms",
      items: [
        { name: "GitHub", note: "Both project repositories" },
        { name: "GitHub Pages", note: "BeautyKart", project: "beautykart" },
        { name: "Node.js & SQLite", note: "BeautyKart", project: "beautykart" },
      ],
    },
    {
      title: "Spoken",
      items: [{ name: "English" }, { name: "Hindi" }],
    },
  ],
};

// Gallery tiles: "photo" and "certificate" are images; "snapshot" shows a project's real output.
export const gallery: {
  eyebrow: string;
  heading: string;
  intro: string;
  items: (
    | { kind: "photo" | "certificate"; caption: string; alt: string }
    | { kind: "snapshot"; slug: string; caption: string }
  )[];
} = {
  eyebrow: "Gallery",
  heading: "Projects & Moments",
  intro: "Snapshots of programs running, and a couple of moments along the way.",
  items: [
    {
      kind: "photo",
      caption: "Golden hour, Delhi",
      alt: "Desh Raj Pandey looking to the side in warm evening light, wearing glasses and a black t-shirt",
    },
    { kind: "snapshot", slug: "marksheet", caption: "Marksheet — console output" },
    {
      kind: "certificate",
      caption: "Be10x — AI Tools & Claude Workshop",
      alt: "Be10x certificate of completion awarded to Desh Raj Pandey, issued August 23rd, 2026",
    },
    { kind: "snapshot", slug: "email-simulator", caption: "Email Simulator — inbox flow" },
    { kind: "snapshot", slug: "caesar-cipher", caption: "Caesar Cipher — decoded message" },
    { kind: "snapshot", slug: "planet-class", caption: "Planet Class — objects in orbit" },
    { kind: "snapshot", slug: "config-manager", caption: "Configuration Manager — settings" },
    { kind: "snapshot", slug: "rps", caption: "Rock, Paper, Scissors — a win" },
  ],
};

export const quote = {
  text: "First you learn to build. Then you build to learn.",
  author: "Desh Raj Pandey",
};

export const contact = {
  eyebrow: "Contact",
  heading: "Let's connect",
  invite:
    "Open to internships, freelance Python/data work, and collaborating on student projects. Fastest reply by email.",
  labels: { name: "Name", email: "Email", message: "Message" },
  submit: "Send message",
  sending: "Sending",
  sent: "Sent",
  sentNote: "Thanks — your message has been delivered.",
  error: "Your message could not be sent. Please try again, or email me directly.",
  emailLabel: "Or email me directly",
  socialsLabel: "Find me on",
};
