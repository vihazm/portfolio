export const profile = {
  displayName: "M. Vihas Sanchith",
  positioning:
    "I build intuitive software experiences that connect thoughtful engineering with how people actually use technology.",
  headline: "Building software that feels obvious to use.",
  aboutHeadline: "Technically sound, and intuitive to use.",
  statement: [
    "From coursework to shipped product.",
    "I build things that hold up,",
    "stay simple to use,",
    "and are built around real people, not just requirements.",
  ],
  availability: "Currently looking for an internship opportunity",
  email: "vihassanchith5@gmail.com",
  phone: "+94770755660",
  linkedin: "https://www.linkedin.com/in/vihas-manimeldura-600222362",
  resumeUrl: "#",

  bio: [
    "I'm Vihas Sanchith, a Software Engineering undergraduate at LNBTI, currently entering my third year of study. I enjoy building software that is not only technically sound, but also intuitive and meaningful to the people using it.",
    "My interests sit at the intersection of software engineering, user experience, and product thinking, and how thoughtful interfaces and well-engineered systems work together to make technology feel natural.",
    "I'm also studying Japanese, aiming for a more global perspective through technology and collaboration.",
  ],

  principles: [
    "Build for the person using it.",
    "Keep it simple before making it clever.",
    "Learn by building.",
  ],

  currentlyExploring: [
    "Modern frontend",
    "Mobile App Development",
    "UX & User Oriented Development",
    "Japanese [N3]",
    "Software Process Improvement",
    "Quality Assurance",
  ],

  journey: [
    { when: "Year 1", what: "Starting out: first steps into software engineering." },
    { when: "Year 2", what: "Led HomeHero, developed Northstar Rentals, developed GlobalNews." },
    {
      when: "Now",
      what: "Year 3 at LNBTI, deepening frontend, mobile and UX-focused engineering with industry experience.",
      current: true,
    },
    { when: "2028", what: "Expected graduation, BSc (Hons) Software Engineering." },
  ],

  education: {
    school: "LNBTI",
    program: "BSc (Hons) Software Engineering",
    graduation: "2028",
  },

  stack: {
    Languages: ["Java", "JavaScript", "PHP", "SQL", "HTML", "CSS"],
    Frontend: ["React", "Tailwind CSS"],
    Backend: ["Node.js", "Express.js", "PHP"],
    Databases: ["PostgreSQL", "MySQL"],
    Tools: ["Git", "GitHub", "VS Code", "pgAdmin", "Laragon"],
  },

  stats: [
    { value: "3rd", label: "Year of study" },
    { value: "1", label: "Shipped project" },
    { value: "2028", label: "Expected grad" },
  ],
};

export const contacts = [
  {
    label: "Email",
    value: profile.email,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
    external: true,
  },
  { label: "LinkedIn", value: "vihas-manimeldura", href: profile.linkedin, external: true },
  { label: "Phone", value: "+94 77 075 5660", href: `tel:${profile.phone}`, external: false },
];

export const technologies = [...new Set(Object.values(profile.stack).flat())];
