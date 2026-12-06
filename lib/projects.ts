import { getTags, isCertificate, isPdfUrl, type PortfolioItem } from "@/lib/content";
import { contact, SITE_URL } from "@/lib/profile";

export type ProjectCategory =
  | "Web App"
  | "Systems"
  | "Algorithms"
  | "Research"
  | "Experiment";

export type ProjectTone = "accent" | "secondary" | "coral" | "sun";

export type Project = {
  /** URL segment: a slug for featured projects, the database id for CMS projects. */
  id: string;
  source: "featured" | "cms";
  title: string;
  summary: string;
  year: string;
  category: ProjectCategory;
  stack: string[];
  tone: ProjectTone;
  createdAt: string;
  featured?: boolean;
  role?: string;
  team?: string;
  image?: string | null;
  /** PDF attachment uploaded from the admin studio. */
  document?: string;
  repo?: string;
  live?: string;
  reference?: { label: string; href: string };
  problem?: string;
  solution?: string;
  highlights?: string[];
  learned?: string;
  body?: string | null;
};

const repo = (name: string) => `${contact.github}/${name}`;

/**
 * Curated case studies sourced from public GitHub repositories and
 * verified publications. Ordered by importance.
 */
export const featuredProjects: Project[] = [
  {
    id: "miuu-store",
    source: "featured",
    featured: true,
    title: "Miuu Store — Order & Loyalty Studio",
    summary:
      "A freelance client build: a full-stack ordering, loyalty-card, and admin platform for an online store — public price list, order tracking, stamp cards, and a complete back office.",
    year: "2026",
    category: "Web App",
    tone: "coral",
    createdAt: "2026-10-30",
    role: "Freelance full-stack developer (client project)",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "shadcn/ui", "Zod", "Netlify"],
    repo: repo("web-miuustore"),
    problem:
      "The client's store handled its price list, orders, loyalty stamps, and Canva subscription renewals across chats and spreadsheets — slow for the owner and opaque for buyers.",
    solution:
      "One domain that serves customers and the owner: a searchable public catalogue, order-status lookup by code, a digital stamp card with rewards and warranty claims, and an authenticated dashboard for everything else.",
    highlights: [
      "Public price list with categories, search, stock, and grouped bundles.",
      "Order tracking page (/cek) and a member loyalty card with animated stamps and reward milestones.",
      "Admin dashboard with Supabase Auth: invoices, profit, suppliers, buyers, calendar, message templates, watermarking, backup, and push notifications.",
      "Owner-only access enforced in the API and in PostgreSQL row-level security through versioned migrations.",
      "Type-checked domain, API, and database tests running against an in-memory PGlite database in GitHub Actions.",
      "Micro-interactions that respect prefers-reduced-motion while keeping text feedback available.",
    ],
    learned:
      "Designing database policies first made every later feature safer, and automated tests let me refactor a large codebase with confidence.",
  },
  {
    id: "portfolio-cms",
    source: "featured",
    featured: true,
    title: "Personal Portfolio & Content Studio",
    summary:
      "This website: a fast, accessible portfolio with its own admin studio for publishing projects, certificates, and journal entries.",
    year: "2026",
    category: "Web App",
    tone: "accent",
    createdAt: "2026-07-27",
    role: "Designer & developer (solo)",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "Vercel"],
    repo: repo("web-portofolio"),
    live: SITE_URL,
    problem:
      "I needed one place to show my work and credentials that I could update from my phone without touching code.",
    solution:
      "A server-rendered Next.js site backed by Supabase, with an owner-only admin studio, batch certificate upload, and incremental static regeneration so pages stay fast.",
    highlights: [
      "Admin studio with search, filters, editing, media replacement, and confirmed deletion.",
      "Batch drag-and-drop certificate upload with in-page PDF thumbnails rendered by pdf.js.",
      "Email + password admin auth with in-app password recovery.",
      "Row-level security so only the owner can write; storage files are cleaned up automatically.",
      "Dark/light themes without flash, reduced-motion support, sitemap, Open Graph images, and structured data.",
    ],
    learned:
      "Small details — focus states, empty states, and metadata — are what make a site feel professional.",
  },
  {
    id: "ruangjeda",
    source: "featured",
    featured: true,
    title: "RuangJeda — Student Wellbeing Check-in",
    summary:
      "An installable, privacy-first web app that helps students log daily stress, anxiety, and screen time, then spot patterns over a week.",
    year: "2026",
    category: "Web App",
    tone: "secondary",
    createdAt: "2026-11-19",
    role: "Developer",
    stack: ["JavaScript", "HTML", "CSS", "PWA", "Service Worker", "Netlify"],
    repo: repo("Web-Tugas-Pardut"),
    problem:
      "Students rarely notice how stress and screen time build up over a busy week, and most wellbeing apps require an account.",
    solution:
      "A lightweight progressive web app with a 1–5 check-in, a seven-day trend chart, and gentle support suggestions — all stored locally on the device with no sign-up.",
    highlights: [
      "Daily stress and anxiety check-in with a non-clinical 1–5 scale.",
      "Seven-day trend chart combining check-ins and screen-time minutes.",
      "Support suggestions that adapt to the latest check-in, including campus counselling.",
      "Installable PWA (manifest + service worker) that is offline-ready; an Android build can read usage access automatically.",
      "Presentation mode with separate sample data for demos.",
    ],
    learned:
      "Privacy can be a feature: keeping data on-device removed the need for accounts entirely.",
  },
  {
    id: "ergonomic-enforcer",
    source: "featured",
    title: "Ergonomic Enforcer",
    summary:
      "A browser experiment that uses a pose-detection model on your webcam to catch slouching and enforce stretch breaks while you study.",
    year: "2026",
    category: "Experiment",
    tone: "sun",
    createdAt: "2026-05-06",
    role: "Developer",
    stack: ["JavaScript", "TensorFlow.js", "Teachable Machine", "Webcam API"],
    repo: repo("Project-Ergonomic-Enforcer"),
    problem: "Long study sessions lead to poor posture without anyone noticing.",
    solution:
      "A custom Teachable Machine pose model classifies posture as normal, slouching, or too close to the screen in real time.",
    highlights: [
      "Blurs the study workspace whenever posture degrades.",
      "Plays an alarm after five seconds of sustained bad posture.",
      "Locks the screen with a timed, mandatory stretching overlay at regular intervals.",
    ],
  },
  {
    id: "socket-web-proxy-qos",
    source: "featured",
    title: "Socket Web Server, Caching Proxy & UDP QoS Pinger",
    summary:
      "A from-scratch networking stack in Python: a threaded HTTP server, a caching proxy, and a client that measures UDP latency, jitter, and packet loss.",
    year: "2026",
    category: "Systems",
    tone: "secondary",
    createdAt: "2026-04-28",
    role: "Client & QoS measurement (team project)",
    team: "Computer Networks final project",
    stack: ["Python", "TCP/UDP sockets", "Threading", "HTTP/1.1"],
    repo: repo("Tubes-Jarkom-Socket"),
    highlights: [
      "Multithreaded HTTP/1.1 server with hand-built responses, MIME types, and 404/500 pages, plus a UDP echo server.",
      "Caching proxy on port 8080 that logs client IP, URL, cache HIT/MISS, and response time.",
      "My part: a CLI client that sends raw HTTP requests through the proxy and a UDP pinger reporting RTT min/avg/max, packet loss, jitter, and throughput.",
    ],
    learned:
      "Implementing HTTP by hand made caching, timeouts, and latency feel concrete instead of theoretical.",
  },
  {
    id: "online-auction-system",
    source: "featured",
    title: "Online Auction System",
    summary:
      "A C++ console auction platform for sellers, buyers, and admins, built on hand-written data structures instead of a database.",
    year: "2025",
    category: "Algorithms",
    tone: "accent",
    createdAt: "2026-01-01",
    role: "Developer (team of 3)",
    team: "Data Structures final project",
    stack: ["C++", "Multi Linked List", "Binary Search Tree", "Stack", "File I/O"],
    repo: repo("TUBES-STRUKTUR-DATA"),
    highlights: [
      "Multi linked list (parent items, child specifications) for flexible item attributes.",
      "Binary search tree index for O(log n) item search.",
      "Per-item stack of bids so the winning bid is always on top.",
      "Login/registration with password rules, admin approval flow, and file-based persistence.",
    ],
  },
  {
    id: "resume-job-matcher",
    source: "featured",
    title: "Resume Builder & Job Matcher",
    summary:
      "A Go console application that manages a candidate profile, stores job openings, and evaluates how well a resume fits each role.",
    year: "2025",
    category: "Algorithms",
    tone: "coral",
    createdAt: "2025-05-30",
    role: "Developer",
    team: "Algorithms & Programming 2 final project",
    stack: ["Go", "Selection sort", "Insertion sort", "Sequential search"],
    repo: repo("Tubes-Alpro-2"),
    highlights: [
      "Add and remove education, skills, and experience entries.",
      "Sort jobs by salary (selection sort) or relevance (insertion sort), ascending or descending.",
      "Keyword job search and a resume-to-job evaluation report.",
    ],
  },
  {
    id: "bundacerdas",
    source: "featured",
    title: "BundaCerdas",
    summary:
      "Interactive multimedia that teaches pregnant women about nutrition to help prevent stunting — a registered computer-program copyright.",
    year: "2026",
    category: "Research",
    tone: "sun",
    createdAt: "2026-05-08",
    role: "Student co-creator",
    team: "Lecturer-led team of 6 · Telkom University Purwokerto",
    stack: ["Interactive multimedia", "Educational quiz", "Audio & video"],
    reference: {
      label: "View IP record",
      href: "https://btp.telkomuniversity.ac.id/landing/ip/HCNA0805260454",
    },
    highlights: [
      "Explains nutritional needs during pregnancy, healthy eating patterns, and the importance of check-ups.",
      "Combines text, images, audio, video, and quizzes for self-paced learning.",
      "Registered as intellectual property (Program Komputer), published 8 May 2026 in Banyumas.",
    ],
  },
  {
    id: "vitamove",
    source: "featured",
    title: "VITAMOVE: Jelajah Sehat Desa",
    summary:
      "An interactive educational game that helps older adults learn safe, simple physical activity, introduced through community service in Purbalingga.",
    year: "2026",
    category: "Research",
    tone: "secondary",
    createdAt: "2026-11-28",
    role: "Student team member",
    team: "Community service team · 4 lecturers & 7 students",
    stack: ["Educational game", "Animation", "Health education"],
    reference: {
      label: "Read the news coverage",
      href: "https://www.infobanyumas.com/2026/11/vitamove-telkom-university-purwokerto-edukasi-aktivitas-fisik-lansia.html",
    },
    highlights: [
      "“Lihat” (learn) and “Ikuti” (follow along) modes with animated exercise demonstrations.",
      "Calendar and completion history so users can revisit past sessions.",
      "Presented to Posyandu Lansia Desa Muntang, Kemangkon, Purbalingga on 28 November 2026.",
    ],
  },
];

const tones: ProjectTone[] = ["accent", "secondary", "coral", "sun"];

export function projectFromCms(item: PortfolioItem, index = 0): Project {
  const link = item.link_proyek?.trim() || undefined;
  const isRepo = Boolean(link && /github\.com/i.test(link));
  return {
    id: String(item.id),
    source: "cms",
    title: item.judul,
    summary: item.deskripsi?.split("\n")[0]?.trim() || "Project details coming soon.",
    body: item.deskripsi,
    year: new Date(item.created_at).getFullYear().toString(),
    category: "Web App",
    stack: getTags(item.teknologi),
    tone: tones[index % tones.length],
    createdAt: item.created_at,
    image: isPdfUrl(item.gambar_url) ? null : item.gambar_url,
    document: isPdfUrl(item.gambar_url) ? item.gambar_url ?? undefined : undefined,
    repo: isRepo ? link : undefined,
    live: isRepo ? undefined : link,
  };
}

/** Featured case studies first, then anything published from the admin studio. */
export function mergeProjects(cmsItems: PortfolioItem[]): Project[] {
  const cms = cmsItems
    .filter((item) => !isCertificate(item))
    .map((item, index) => projectFromCms(item, index));
  const featuredTitles = new Set(featuredProjects.map((p) => p.title.toLowerCase()));
  return [
    ...cms.filter((p) => !featuredTitles.has(p.title.toLowerCase())),
    ...featuredProjects,
  ];
}

export function getFeaturedProject(id: string) {
  return featuredProjects.find((project) => project.id === id);
}
