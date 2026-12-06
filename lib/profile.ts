/**
 * Single source of truth for personal profile content.
 *
 * Everything here is static and versioned with the code so the site never
 * looks empty, even when the Supabase tables are empty. Dynamic projects,
 * credentials, and journal entries managed from /admin are merged on top.
 *
 * Facts below were verified from public sources (GitHub repositories,
 * Telkom University's BTP IP catalogue, and local news coverage). Update this
 * file when something changes.
 */

export const SITE_URL = "https://muhammadzakymubarok-portofolio.vercel.app";

export const profile = {
  name: "Muhammad Zaky Mubarok",
  shortName: "Zaky",
  initials: "ZM",
  role: "Web Developer & Informatics Student",
  headline: "I build web apps that solve real, everyday problems.",
  intro:
    "Informatics student at Telkom University Purwokerto, focused on full-stack web development with Next.js, TypeScript, and Supabase — from database design and authentication to polished, accessible interfaces.",
  location: "Purwokerto, Banyumas — Indonesia",
  timezone: "Asia/Jakarta",
  availability: "Open to internships, freelance projects, and collaboration",
  photo: "/portrait-formal.jpg",
  cv: "/cv",
  about: [
    "I'm an Informatics undergraduate at Telkom University Purwokerto who enjoys turning messy, real-world workflows into simple software. My favourite projects start with a concrete problem — a small business drowning in WhatsApp orders, students who need a calm place to check in on their stress, or a networking concept that only clicks once you build it from raw sockets.",
    "Most of my recent work is full-stack web development: Next.js and React on the front end, Supabase/PostgreSQL with row-level security on the back end, and a strong habit of shipping to production on Vercel or Netlify. Coursework keeps my fundamentals sharp — algorithms in Go, data structures in C++, and networking in Python.",
    "Outside of code I lead a work programme in the university-level Student Executive Board (BEM), contribute to lecturer-led community-service and research teams, and co-authored & presented an IEEE-published computer-vision paper at ICITRI 2026.",
  ],
} as const;

export const IEEE_ICITRI_URL =
  "https://ieeexplore.ieee.org/search/searchresult.jsp?newsearch=true&queryText=Particle%20Swarm%20Optimization-Based%20Hyperparameter%20Fine-Tuning%20of%20Pretrained%20U-Net%20for%20Strawberry%20Leaf%20Scorch%20Lesion%20Segmentation";

export const publications = [
  {
    title:
      "Particle Swarm Optimization-Based Hyperparameter Fine-Tuning of Pretrained U-Net for Strawberry Leaf Scorch Lesion Segmentation",
    authorsBefore: "Y. S. R. Nur, D. Aldo, M. R. Firmansyah, H. T. A. An-Naayif, ",
    authorSelf: "M. Z. Mubarok",
    authorsAfter: ", and M. N. Al Faiz",
    venue:
      "2026 International Conference on Information Technology Research and Innovation (ICITRI), IEEE",
    date: "Sep 2026",
    note: "Presented in Room 4 — Image Processing & Computer Vision (10 Sep 2026 · Paper ID 1571304808)",
    href: IEEE_ICITRI_URL,
    certificateHref: "/certificates/icitri-2026-presenter.jpg",
  },
] as const;

export const contact = {
  email: "zakymubarok563@gmail.com",
  campusEmail: "muhammadzakymubarok@student.telkomuniversity.ac.id",
  whatsapp: "https://wa.me/6282138057177",
  github: "https://github.com/Zackjek",
  githubHandle: "Zackjek",
  instagram: "https://www.instagram.com/mzakkyy_",
  instagramHandle: "mzakkyy_",
  /** LinkedIn profile URL. Leave empty ("") to hide it everywhere on the site. */
  linkedin: "https://www.linkedin.com/in/muhammad-zaky-mubarok-814939312" as string,
} as const;

export const mailto = (subject = "Hello Zaky", address: string = contact.email) =>
  `mailto:${address}?subject=${encodeURIComponent(subject)}`;

export type SocialLink = { label: string; href: string; handle: string };

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: contact.github, handle: `@${contact.githubHandle}` },
  ...(contact.linkedin
    ? [{ label: "LinkedIn", href: contact.linkedin, handle: "in/muhammad-zaky-mubarok" }]
    : []),
  { label: "Instagram", href: contact.instagram, handle: `@${contact.instagramHandle}` },
  { label: "Email", href: mailto(), handle: contact.email },
];

export const education = [
  {
    school: "Telkom University Purwokerto",
    degree: "Bachelor of Informatics (S1 Informatika)",
    period: "2024 — present",
    detail:
      "Core coursework: Algorithms & Programming (Go), Data Structures (C++), Object-Oriented Programming, Computer Networks, Algorithm Strategy, and Human–Computer Interaction.",
  },
] as const;

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  kind: "work" | "research" | "community" | "organization" | "education";
  href?: string;
  hrefLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export const timeline: TimelineItem[] = [
  {
    period: "Nov 2026",
    title: "Student team member — VITAMOVE: Jelajah Sehat Desa",
    org: "Telkom University Purwokerto · Community service programme",
    description:
      "One of seven students on a lecturer-led team that built VITAMOVE, an interactive educational game that teaches older adults safe physical activity. Introduced at Posyandu Lansia Desa Muntang, Purbalingga, on 28 November 2026.",
    kind: "community",
    href: "https://www.infobanyumas.com/2026/11/vitamove-telkom-university-purwokerto-edukasi-aktivitas-fisik-lansia.html",
  },
  {
    period: "Sep 2026",
    title: "Presenter & co-author — IEEE ICITRI 2026",
    org: "IEEE Xplore · International Conference on Information Technology Research and Innovation · Universitas Nusa Mandiri",
    description:
      "Co-authored and presented our IEEE-published paper, “Particle Swarm Optimization-Based Hyperparameter Fine-Tuning of Pretrained U-Net for Strawberry Leaf Scorch Lesion Segmentation,” in Room 4 — Image Processing & Computer Vision (10 September 2026, Paper ID 1571304808).",
    kind: "research",
    href: IEEE_ICITRI_URL,
    hrefLabel: "IEEE Xplore",
    secondaryHref: "/certificates/icitri-2026-presenter.jpg",
    secondaryLabel: "Presenter certificate",
  },
  {
    period: "Sep — Oct 2026",
    title: "Freelance full-stack developer — Miuu Store",
    org: "Client project · online store",
    description:
      "Built a single-tenant ordering, loyalty, and admin platform for the store owner with Next.js, TypeScript, and Supabase, including row-level security, automated tests, and CI.",
    kind: "work",
    href: "https://github.com/Zackjek/web-miuustore",
  },
  {
    period: "May 2026",
    title: "Co-creator — BundaCerdas (registered copyright)",
    org: "Telkom University Purwokerto · Research team",
    description:
      "Listed as a student co-creator of BundaCerdas, an interactive multimedia application that educates pregnant women about nutrition to help prevent stunting. Registered as a computer-program copyright (HKI), published 8 May 2026.",
    kind: "research",
    href: "https://btp.telkomuniversity.ac.id/landing/ip/HCNA0805260454",
  },
  {
    period: "2026",
    title: "Work programme lead — Student Executive Board (BEM)",
    org: "Telkom University Purwokerto · University-level BEM",
    description:
      "Selected to lead a work programme in the university-level student executive board: coordinating division meetings, planning, and execution alongside coursework.",
    kind: "organization",
  },
  {
    period: "2024 — present",
    title: "Informatics undergraduate",
    org: "Telkom University Purwokerto",
    description:
      "Building strong fundamentals through weekly labs and team final projects — and publishing them openly on GitHub.",
    kind: "education",
    href: "https://github.com/Zackjek",
  },
];

export type Achievement = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  href?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  type: "Conference" | "Copyright" | "Community" | "Certification";
};

export const achievements: Achievement[] = [
  {
    title: "IEEE Xplore paper & presenter — ICITRI 2026",
    issuer: "IEEE · Universitas Nusa Mandiri & IEEE Indonesia Section",
    date: "Sep 2026",
    description:
      "Co-authored and presented “Particle Swarm Optimization-Based Hyperparameter Fine-Tuning of Pretrained U-Net for Strawberry Leaf Scorch Lesion Segmentation” (Image Processing & Computer Vision track, Paper ID 1571304808).",
    href: IEEE_ICITRI_URL,
    secondaryHref: "/certificates/icitri-2026-presenter.jpg",
    secondaryLabel: "Presenter certificate",
    type: "Conference",
  },
  {
    title: "BundaCerdas — registered computer-program copyright",
    issuer: "Telkom University · Bandung Techno Park IP catalogue",
    date: "May 2026",
    description:
      "Co-creator (student) of an interactive multimedia app for maternal nutrition education to prevent stunting.",
    href: "https://btp.telkomuniversity.ac.id/landing/ip/HCNA0805260454",
    type: "Copyright",
  },
  {
    title: "VITAMOVE community-service launch",
    issuer: "Telkom University Purwokerto × Posyandu Lansia Desa Muntang",
    date: "Nov 2026",
    description:
      "Team member on an educational game for elderly physical activity, covered by Info Banyumas.",
    href: "https://www.infobanyumas.com/2026/11/vitamove-telkom-university-purwokerto-edukasi-aktivitas-fisik-lansia.html",
    type: "Community",
  },
  {
    title: "Google IT Automation with Python",
    issuer: "Google · Coursera",
    date: "2026",
    description: "Python scripting, Git, troubleshooting, and automation for IT tasks.",
    type: "Certification",
  },
  {
    title: "Google Network Security",
    issuer: "Google · Coursera",
    date: "2026",
    description: "Network architecture, protocols, and security fundamentals.",
    type: "Certification",
  },
  {
    title: "Google AI",
    issuer: "Google · Coursera",
    date: "2026",
    description: "Foundations of using AI tools productively and responsibly.",
    type: "Certification",
  },
  {
    title: "Huawei ICT Academy — Advanced Course",
    issuer: "Huawei ICT Academy",
    date: "2026",
    description: "Advanced ICT course completed through the Huawei ICT Academy programme.",
    type: "Certification",
  },
];

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Responsive, accessible interfaces with thoughtful motion.",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS", "PWA"],
  },
  {
    title: "Backend & data",
    description: "Auth, storage, and databases that stay secure as they grow.",
    items: ["Supabase", "PostgreSQL", "Row-Level Security", "REST APIs", "Node.js", "Zod"],
  },
  {
    title: "Systems & fundamentals",
    description: "The CS foundations behind the products.",
    items: ["Go", "C++", "Python", "Data structures", "Algorithms", "TCP/UDP sockets"],
  },
  {
    title: "Tooling & delivery",
    description: "Shipping, testing, and keeping projects maintainable.",
    items: ["Git & GitHub", "GitHub Actions", "Vercel", "Netlify"],
  },
];

export const languages = [
  { name: "Indonesian", level: "Native" },
  {
    name: "English",
    level: "Professional working proficiency — presented at ICITRI 2026, an international conference",
  },
] as const;

export const nowItems = [
  "Deepening full-stack skills with Next.js App Router, Supabase, and PostgreSQL.",
  "Shipping real projects for real users, not just coursework demos.",
  "Looking for an internship where I can learn from an experienced product team.",
];
