import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InteractiveBackground from "@/components/InteractiveBackground";
import PageMotion from "@/components/PageMotion";
import { contact, education, profile, SITE_URL, socialLinks } from "@/lib/profile";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const passwordRecoveryRedirect = `
  (() => {
    if (window.location.pathname === "/reset-password") return;

    const hash = new URLSearchParams(window.location.hash.slice(1));
    const query = new URLSearchParams(window.location.search);
    const type = hash.get("type") || query.get("type");
    const errorCode = hash.get("error_code") || query.get("error_code") || "";
    const errorDescription =
      hash.get("error_description") || query.get("error_description") || "";
    const isRecovery =
      type === "recovery" ||
      errorCode.startsWith("otp_") ||
      errorDescription.toLowerCase().includes("email link");

    if (isRecovery) {
      window.location.replace(
        "/reset-password" + window.location.search + window.location.hash,
      );
    }
  })();
`;

const themeInitializer = `
  (() => {
    try {
      const saved = window.localStorage.getItem("portfolio-theme");
      const preferred = window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
      const theme = saved === "light" || saved === "dark" ? saved : preferred;
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch {
      document.documentElement.dataset.theme = "dark";
    }
  })();
`;

const description =
  "Muhammad Zaky Mubarok — Informatics student at Telkom University Purwokerto and web developer building full-stack apps with Next.js, TypeScript, and Supabase.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muhammad Zaky Mubarok — Web Developer & Informatics Student",
    template: "%s — Muhammad Zaky Mubarok",
  },
  description,
  applicationName: "Muhammad Zaky Mubarok",
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "Muhammad Zaky Mubarok",
    "Zaky Mubarok",
    "Telkom University Purwokerto",
    "web developer Purwokerto",
    "Next.js developer",
    "informatics student",
    "portfolio",
  ],
  openGraph: {
    title: "Muhammad Zaky Mubarok — Web Developer & Informatics Student",
    description,
    url: SITE_URL,
    siteName: "Muhammad Zaky Mubarok",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Zaky Mubarok — Web Developer",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101113" },
    { media: "(prefers-color-scheme: light)", color: "#f5f2eb" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}${profile.photo}`,
  jobTitle: profile.role,
  email: `mailto:${contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Purwokerto",
    addressRegion: "Central Java",
    addressCountry: "ID",
  },
  alumniOf: education.map((item) => ({
    "@type": "CollegeOrUniversity",
    name: item.school,
  })),
  knowsAbout: ["Web development", "Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  sameAs: socialLinks.filter((link) => link.href.startsWith("http")).map((link) => link.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <Script id="theme-initializer" strategy="beforeInteractive">
        {themeInitializer}
      </Script>
      <Script id="password-recovery-redirect" strategy="beforeInteractive">
        {passwordRecoveryRedirect}
      </Script>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <InteractiveBackground />
        <PageMotion />
        <Navbar />
        <main id="main-content" className="relative z-10 min-h-screen">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
