export const profile = {
  name: "Morshed Ahmed",
  role: "Software Engineer @ Deloitte",
  tagline:
    "Full-stack Software Engineer building internal automation tools, scalable APIs, data pipelines, and clean web & mobile experiences.",
  email: "gmorshedahmed@gmail.com",
  github: "https://github.com/Efti001",
  linkedin: "https://www.linkedin.com/in/efti/",
};

export const about = [
  "I'm a Software Engineer at Deloitte and an Information Technology graduate from the University of Central Florida. I build internal Python/AWS/SQL tools, automated onboarding workflows, and Power BI analytics dashboards supporting federal healthcare operations.",
  "Outside of work, I build full-stack web apps and mobile projects like Noor Salah (an offline-first Android app in Kotlin & Jetpack Compose) and keep sharp on algorithms via NeetCode.",
];

export const stats = [
  { label: "CURRENT ROLE", value: "Software Engineer · Deloitte", pct: 100, color: "bg-cyan-400" },
  { label: "EDUCATION", value: "B.S. Information Technology · UCF", pct: 100, color: "bg-amber-400" },
  { label: "SIDE QUEST", value: "Noor Salah · Kotlin / Compose", pct: 90, color: "bg-rose-500" },
];

export const experience = [
  {
    seq: "SEQ 03",
    kind: "work",
    title: "Software Engineer",
    org: "Deloitte",
    period: "Jan 2026 – Present",
    bullets: [
      "Contributed to an internal Python, AWS, and MySQL tool matching new hires with project assignments based on skill sets and interests.",
      "Built automated onboarding workflows with triggered email notifications and dynamic intake forms using expertise-based branching.",
      "Write production SQL queries to extract and transform operational data into interactive Power BI dashboards for stakeholders.",
      "Collaborate in an Agile team with Jira supporting appointment scheduling and case triage for a U.S. Dept. of Veterans Affairs healthcare contract.",
    ],
  },
  {
    seq: "SEQ 02",
    kind: "work",
    title: "Technical Analyst",
    org: "UCF Foundation, Inc.",
    period: "Aug 2023 – Dec 2024",
    bullets: [
      "Built PowerShell automation scripts and reporting for identity management, cutting monthly processing time by 30% across 200+ distribution lists.",
      "Engineered scripted IAM provisioning workflows in Active Directory and standardized workstation imaging and deployment pipelines.",
      "Optimized ServiceNow ticket triage and resolution workflows for 300+ technical issues, reducing resolution time for high-priority incidents.",
    ],
  },
  {
    seq: "SEQ 01",
    kind: "education",
    title: "B.S. in Information Technology",
    org: "University of Central Florida",
    period: "Aug 2021 – Dec 2024",
    bullets: [],
  },
];

export const projects = [
  {
    code: "MEM-01",
    title: "Noor Salah",
    featured: true,
    description:
      "A minimal, offline-first Android app for daily Salah tracking with location-based Adhan alerts, a Qibla compass, weekly/monthly trackers, and Google cloud sync.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Android"],
    source: "https://github.com/Efti001/noor-salah-android",
    accent: "bg-cyan-400",
  },
  {
    code: "MEM-02",
    title: "iShout",
    description:
      "Live classroom collaboration platform built with a team of 4 for real-time instructor broadcasts, student messaging, JWT auth, and PostgreSQL persistence.",
    stack: ["TypeScript", "React", "Node.js", "TailwindCSS", "PostgreSQL", "AWS"],
    accent: "bg-rose-500",
  },
  {
    code: "MEM-03",
    title: "Task Manager Inventory",
    description:
      "Full-stack web app for employee task and inventory workflows with interactive dashboards, Express.js CRUD APIs, PostgreSQL, and JWT role-based access control.",
    stack: ["JavaScript", "React", "TailwindCSS", "Node.js", "PostgreSQL"],
    accent: "bg-amber-400",
  },
  {
    code: "MEM-04",
    title: "Airline Database System",
    description:
      "Normalized relational database supporting flight bookings, customer records, and schedules, with complex SQL reporting queries and an ER diagram.",
    stack: ["SQL", "MySQL Workbench"],
    accent: "bg-emerald-400",
  },
  {
    code: "MEM-05",
    title: "JobCord",
    description:
      "A Discord bot that sends job application reminders directly in chat so you never miss a follow-up.",
    stack: ["Node.js", "Discord API", "MongoDB"],
    source: "https://github.com/Efti001/JobCord",
    accent: "bg-purple-400",
  },
  {
    code: "MEM-06",
    title: "NeetCode Solutions",
    description:
      "Solutions to data structures and algorithms problems from NeetCode.io in Python, Go, and JavaScript.",
    stack: ["Python", "Go", "JavaScript"],
    source: "https://github.com/Efti001/neetcode-submissions-8eeeog4j",
    accent: "bg-sky-400",
  },
];

export const skills = [
  {
    code: "SLOT 01",
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C/C#", "Kotlin", "SQL"],
  },
  {
    code: "SLOT 02",
    group: "Frameworks & Libraries",
    items: ["React", "Express", "Node.js", "FastAPI", "TailwindCSS", "Bootstrap", "Cypress", "Jetpack Compose"],
  },
  {
    code: "SLOT 03",
    group: "Data & Cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB", "AWS", "Power BI", "Firebase"],
  },
  {
    code: "SLOT 04",
    group: "Tools & Platforms",
    items: ["Git", "Docker", "Postman", "Jira", "Linux", "Windows", "Vercel", "Vite", "Bun"],
  },
];
