export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://chinmayamishra2001.github.io/portfolio-main").replace(
  /\/$/,
  "",
);

/** Prefix a path in /public with the base path. next/link does this itself; plain <a>/<img> do not. */
export const asset = (path: string) => `${basePath}${path.startsWith("/") ? path : `/${path}`}`;

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "intelligence", label: "AI Lab" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
