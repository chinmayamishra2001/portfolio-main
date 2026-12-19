# Chinmaya Mishra: Hybrid 2D + 3D Developer Portfolio

Personal portfolio for **Chinmaya Mishra**, Full-Stack Developer and RPA & AI Automation Engineer.
Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Three.js / React Three Fiber / Drei, Framer Motion, GSAP (ScrollTrigger, SplitText) and Lenis smooth scrolling.

Live: <https://chinmayamishra2001.github.io/portfolio-main/>

## Features

- **Hero**: editorial typography on the left; on the right an interactive metallic workstation built entirely in code (monitor with live-scrolling code, tower with a pulsing light strip, a laptop you can click open and shut, floating code glyphs, blue studio lighting). The scene tilts toward the mouse.
- **2D sections**: About (photo, experience, career objective), Skills (6 categories), image-led Projects showcase, Experience timeline with a scroll-linked line, Education, Contact.
- **AI Lab** ("Beyond automation. Into intelligence."): a particle brain with glowing synapses and travelling pulses; points near the cursor light up and the brain turns with the mouse.
- **Case study page per project** (statically generated): overview, problem, solution, illustrative interface preview, architecture, key features, next project.
- **Motion**: loading screen (once per session), page-transition curtain, line-by-line text reveals, scroll-triggered reveals and parallax, smooth scrolling, custom cursor with contextual labels, hover effects.
- **Contact form** with client- *and* server-side validation, a honeypot, and clear sending / success / error states.
- SEO: metadata, Open Graph image generated at build time, JSON-LD, sitemap and robots.
- Accessibility: skip link, landmarks, labelled controls, focus styles, full `prefers-reduced-motion` support (no animation, no smooth scrolling, still images instead of 3D).

### How the 3D is kept light

- Each 3D scene is code-split and mounts only when its section approaches the viewport (`components/three/Scene3D.tsx`); it pauses when scrolled away.
- A device tier is picked on the client (`lib/device.ts`):
  - **high**: full quality;
  - **low**: touch devices, 4 cores or fewer, 4 GB memory or less; fewer particles, no antialiasing, lower pixel ratio;
  - **static**: reduced motion, Save-Data, or no WebGL. No WebGL is loaded; a pre-rendered poster image (`public/images/posters/`) is shown instead.
- Pixel ratio adapts at runtime when the frame rate drops.
- To refresh the posters after changing a scene, screenshot the canvas (transparent background) and save it as WebP under `public/images/posters/`.

## Project structure

```text
src/
  app/                    routes, layout, page transition (template.tsx), SEO files
    api/contact/route.server.ts   contact API (server build only)
    projects/[slug]/      case-study pages (statically generated)
  components/
    motion/               SmoothScroll (Lenis), ScrollAnimations (GSAP data-reveal / data-parallax)
    three/                Scene3D (lazy loader), Workstation, Brain, shared textures
    sections/             Hero, About, Skills, Projects, Intelligence, Experience, Education, Contact
    ui/                   Navbar, Footer, LoadingScreen, Cursor, SectionHeading, ProjectPreview…
  data/                   profile, skills, projects, experience  ← edit your content here
  lib/                    site config, device tier, contact validation
public/                   images (profile, project covers, 3D posters) and resume PDF
tests/                    unit tests (Vitest)
scripts/check-links.mjs   verifies every internal link in the build
legacy/                   the previous single-file site, kept for reference (not deployed)
```

Scroll animations are declarative: add `data-reveal="up|fade|scale|clip|lines"` to an element, `data-stagger` to a parent to stagger its children, or `data-parallax="0.2"` for parallax.

## Editing content

All text lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | name, title, contact details, links, education |
| `skills.ts` | skill categories and platforms |
| `projects.ts` | projects. Add `github` / `demo` URLs when a repo or deployment is public. Without them the page says "Private repository". Each project gets an animated, code-drawn cover (`components/ui/AnimatedCover.tsx`). To show a real screenshot instead, put it in `public/images/projects/` and set `screenshot`. |
| `experience.ts` | work history |

Replace `public/resume/Chinmaya-Mishra-Resume.pdf` to update the downloadable resume.

## Setup (Windows PowerShell)

Requires **Node.js 20+** (tested with Node 24).

```powershell
cd path\to\portfolio
npm install
Copy-Item .env.example .env.local   # optional; edit values as needed
npm run dev                          # http://localhost:3000
```

> **Corporate network?** If `npm install` fails with `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`, your network inspects HTTPS
> with a company certificate that Windows trusts but Node does not. Tell Node to use the Windows certificate store
> (Node 22.15+/24), instead of disabling TLS checks:
>
> ```powershell
> $env:NODE_OPTIONS = "--use-system-ca"; npm install
> ```

Other commands:

```powershell
npm run lint          # ESLint
npm run typecheck     # TypeScript
npm test              # unit tests
npm run build         # static production build into .\out
npm run check:links   # verify every internal link/anchor in .\out
npm run preview       # serve .\out at http://localhost:3000
```

## Contact form delivery

| Hosting | How messages are delivered |
| --- | --- |
| **Static (default, GitHub Pages)** | If `NEXT_PUBLIC_CONTACT_ENDPOINT` is set (e.g. a free [Formspree](https://formspree.io) form URL), messages are posted there. Otherwise the form validates, then opens the visitor's email app with the message pre-filled, and says so. |
| **Node server** (`npm run build:server`, e.g. Vercel) | `POST /api/contact` validates again on the server, rate-limits, and sends through [Resend](https://resend.com) using `RESEND_API_KEY` (server-only, never sent to the browser). In development without a key, messages are saved to `.contact-messages/messages.jsonl`. |

To try the API locally:

```powershell
$env:DEPLOY_TARGET = "server"; npm run dev
```

## Deployment

### GitHub Pages (current setup)

`.github/workflows/static.yml` runs lint, typecheck, tests, the static build and the link check on every push to `main`, then deploys `out/`. The base path (`/portfolio-main`) is read from the Pages settings automatically.

1. Repository **Settings → Pages → Source: GitHub Actions**.
2. Optional: **Settings → Variables → Actions**, add `CONTACT_ENDPOINT` with your Formspree URL.
3. Push to `main`.

To build the Pages version locally:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/portfolio-main"; npm run build; npm run check:links
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```

### Vercel (with the contact API)

1. Import the repository in Vercel.
2. Set environment variables: `DEPLOY_TARGET=server`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`.
3. Deploy. Vercel runs `npm run build`; with `DEPLOY_TARGET=server` this produces a Node build with `/api/contact`.
