export const profile = {
  name: "Morshed Ahmed",
  role: "Full-Stack & Android Developer",
  tagline:
    "Engineering fast, reliable software from backend APIs to web and mobile interfaces — one mission at a time.",
  location: "Florida, USA",
  email: "gmorshed205@gmail.com",
  github: "https://github.com/Efti001",
  linkedin: "https://www.linkedin.com/in/efti/",
};

export const about = [
  "I'm an Information Technology graduate from the University of Central Florida with a background in IT support, automation, and full-stack development.",
  "Right now my main quest is building Noor Salah, an offline-first Android app in Kotlin & Jetpack Compose, while leveling up backend systems in FastAPI and Go and grinding daily algorithms on NeetCode.",
];

export const stats = [
  { label: "GUILD", value: "UCF · B.S. Information Technology", pct: 100, color: "bg-cyan-400" },
  { label: "LAST QUEST", value: "Technical Analyst · UCF Foundation", pct: 92, color: "bg-amber-400" },
  { label: "MAIN BUILD", value: "Noor Salah · Kotlin / Compose", pct: 88, color: "bg-rose-500" },
];

export const experience = [
  {
    seq: "SEQ 04",
    kind: "work",
    title: "Technical Analyst",
    org: "UCF Foundation, Inc.",
    place: "Orlando, FL",
    period: "Aug 2023 – Dec 2024",
    description:
      "Provided IT support and automation for 300+ employees, managed user accounts and group policies, and streamlined onboarding and ticketing workflows.",
  },
  {
    seq: "SEQ 03",
    kind: "education",
    title: "B.S. Information Technology",
    org: "University of Central Florida",
    place: "Orlando, FL",
    period: "2021 – 2024",
  },
  {
    seq: "SEQ 02",
    kind: "work",
    title: "Tech Consultant",
    org: "Target",
    place: "West Palm Beach, FL",
    period: "Oct 2019 – Jul 2021",
    description:
      "Delivered technical support and solutions for PC and mobile devices, ensuring smooth operations and high customer satisfaction.",
  },
  {
    seq: "SEQ 01",
    kind: "education",
    title: "Associate in Arts",
    org: "Palm Beach State College",
    place: "Palm Beach, FL",
    period: "2019 – 2021",
  },
];

export const projects = [
  {
    code: "MEM-01",
    title: "Noor Salah",
    featured: true,
    description:
      "A minimal, offline-first Android app for daily Salah tracking with location-based Adhan alerts, a Qibla compass, weekly and monthly trackers, and Google cloud sync.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Android"],
    source: "https://github.com/Efti001/noor-salah-android",
    accent: "bg-cyan-400",
  },
  {
    code: "MEM-02",
    title: "iShout",
    description:
      "A collaborative web app for real-time live class broadcasts in online education.",
    stack: ["React", "Node.js", "PostgreSQL", "DaisyUI"],
    accent: "bg-rose-500",
  },
  {
    code: "MEM-03",
    title: "Task Manager Inventory",
    description:
      "A full-stack CRUD app for inventory and task tracking with a clean dashboard interface.",
    stack: ["React", "Node.js", "PostgreSQL", "Tailwind"],
    accent: "bg-amber-400",
  },
  {
    code: "MEM-04",
    title: "JobCord",
    description:
      "A Discord bot that sends job application reminders directly in chat so you never miss a follow-up.",
    stack: ["Node.js", "Discord API", "MongoDB"],
    source: "https://github.com/Efti001/JobCord",
    accent: "bg-purple-400",
  },
  {
    code: "MEM-05",
    title: "NeetCode Solutions",
    description:
      "My solutions to data structures and algorithms problems from NeetCode.io, written in Python, Go, and JavaScript.",
    stack: ["Python", "Go", "JavaScript"],
    source: "https://github.com/Efti001/neetcode-submissions-8eeeog4j",
    accent: "bg-emerald-400",
  },
  {
    code: "MEM-06",
    title: "Animus Arcade Portfolio",
    description:
      "The arcade cabinet you're exploring — an Assassin's Creed × Retro Arcade portfolio built with React, Vite, and Tailwind CSS.",
    stack: ["React", "Vite", "Tailwind CSS", "Motion"],
    source: "https://github.com/Efti001/portfolio-v2",
    accent: "bg-sky-400",
  },
];

export const skills = [
  {
    code: "SLOT 01",
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Kotlin", "Go", "SQL", "HTML", "CSS"],
  },
  {
    code: "SLOT 02",
    group: "Frontend & Mobile",
    items: ["React", "Tailwind CSS", "Jetpack Compose", "Android"],
  },
  {
    code: "SLOT 03",
    group: "Backend & Data",
    items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    code: "SLOT 04",
    group: "Tools & Cloud",
    items: ["Git", "GitHub", "Docker", "AWS", "Linux", "Vercel"],
  },
];
