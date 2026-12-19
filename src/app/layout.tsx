import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic", "normal"], variable: "--font-instrument", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const description =
  "Chinmaya Mishra, Full-Stack Developer and RPA & AI Automation Engineer. I build intelligent systems that make work smarter: UiPath, Power Automate, Python, Node.js, LLMs, RAG and AI agents.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: `${profile.name} | ${profile.title}`, template: `%s | ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  keywords: [
    "Chinmaya Mishra",
    "RPA Developer",
    "AI Automation Developer",
    "Power Automate",
    "UiPath",
    "Intelligent Document Processing",
    "LangChain",
    "Agentic AI",
    "Full-Stack Developer",
    "Odisha",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} | ${profile.title}`,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | ${profile.title}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Berhampur", addressRegion: "Odisha", addressCountry: "IN" },
  alumniOf: profile.education.school,
  worksFor: { "@type": "Organization", name: "Sterling Oil Exploration & Energy Production Co. Ltd" },
  knowsAbout: ["Robotic Process Automation", "Power Automate", "UiPath", "Python", "Node.js", "LLMs", "RAG", "LangChain"],
  sameAs: [profile.links.linkedin, profile.links.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${syne.variable} ${instrument.variable} ${mono.variable}`}>
      <head>
        {/* Hide [data-reveal] elements before paint only when motion is allowed; give up after 4s if scripts fail. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('intro-seen')}catch(e){}"+
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){if(!window.__motionReady)document.documentElement.classList.remove('js-motion')},4000)}",
          }}
        />
      </head>
      <body className="grain">
        <a
          href="#main"
          className="fixed left-4 top-[-60px] z-[200] rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink transition-all focus:top-4"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollAnimations />
        <LoadingScreen />
        <Cursor />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
