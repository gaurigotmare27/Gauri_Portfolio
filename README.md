# Gauri Gotmare — Personal Portfolio

A midnight-navy, iridescent, editorial portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP + ScrollTrigger**, and **Three.js / React Three Fiber**.

> *"Building ideas into experiences."*

---

## Overview & Sections

- **Hero Stage**: Full-bleed transparent WebGL GLSL iridescent silk-ribbon shader with cursor-reactive refraction ripples, counter-rotating astrolabe aperture rings, traveling orbital light pulses, staggered serif character reveal (`GAURI GOTMARE`), and scroll-driven exit parallax.
- **01 — About**: Asymmetric editorial biography and academic credentials (`B.Tech Computer Engineering`, St. Vincent Pallotti College of Engineering and Technology, Nagpur — `2024–2028`, `CGPA: 8.87`).
- **02 — Technical Craft & Stack**: Dual-track horizontal scrolling typography marquee and interactive discipline filter tabs across Programming, Web Development, Databases, AI / ML, Tools, and Core Concepts.
- **03 — Selected Works**: Expanding horizontal rectangular project panels with bespoke generative SVG artwork and dedicated `/projects/[slug]` case study routes:
  - **Research Repository** (`Full-Stack Web Application`)
  - **EcoVerse** (`AI for Climate Change`)
  - **Video Note Extractor** (`AI + Full-Stack Development`)
  - **LifeLine AI** (`AI-Powered Emergency Detection and Response Coordination`)
- **04 — Certificates & Licenses**: Interactive, category-filtered credential showcase (Internship Certificates, Certifications, and Job Simulations) opening Google Drive `/preview` documents directly in new tabs.
- **05 — Honors & Hackathons**: Featured award spotlights for **1st Position — Envision Datathon Hackathon 2026 (Team Who_cares)** and **Third Position — AI Hackathon 2026 (Team RUDRA_4, LifeLine AI)**, along with Smart India Hackathon, PCCOE Hackathon, VIT Mauritius Hackathon participation, and Leadership & Responsibility.
- **06 — Contact & Resume**: Verified social profile links (LinkedIn & GitHub), downloadable Resume PDF (`public/Gauri_Gotmare_Resume.pdf`), functional contact form backed by `POST /api/contact`, and a `mailto:` fallback.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling & Typography**: Tailwind CSS v4, offline-bundled `@fontsource/cormorant-garamond`, `@fontsource/plus-jakarta-sans`, and `@fontsource/jetbrains-mono`
- **Motion & 3D**: Framer Motion, GSAP (`ScrollTrigger`), Three.js, `@react-three/fiber`, `@react-three/drei`
- **Icons**: Lucide React & custom SVG brand icons

---

## Project Structure

```text
├── public/
│   └── Gauri_Gotmare_Resume.pdf     # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts     # Contact form API route
│   │   ├── projects/[slug]/page.tsx # Static-generated project case studies
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── template.tsx             # Page blur/scale route transitions
│   ├── components/
│   │   ├── About/
│   │   ├── Achievements/
│   │   ├── Certificates/
│   │   ├── Contact/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── Navigation/
│   │   ├── Projects/
│   │   ├── Skills/
│   │   ├── animations/              # SplitTextReveal, MaskedLineReveal, GSAP, Intro
│   │   └── ui/                      # MagneticButton, ProjectArtwork, SocialIcons
│   ├── data/
│   │   ├── achievements.ts
│   │   ├── certifications.ts
│   │   ├── experience.ts
│   │   ├── personal.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── socialLinks.ts
│   ├── hooks/
│   ├── lib/
│   └── styles/
└── package.json
```

---

## Centralized Content & Configuration

All personal details, project repositories, live URLs, certificates, and social links live in `src/data/`:

- [src/data/personal.ts](src/data/personal.ts) — Bio, headline, education, CGPA, and contact details.
- [src/data/projects.ts](src/data/projects.ts) — Project metadata, `githubUrl`, `liveUrl` (`null` when unhosted), and optional `media` screenshots.
- [src/data/certifications.ts](src/data/certifications.ts) — Internship, certification, and job simulation Google Drive preview links.
- [src/data/skills.ts](src/data/skills.ts) — Skill categories and marquee items.
- [src/data/achievements.ts](src/data/achievements.ts) — Hackathon awards and participations.
- [src/data/socialLinks.ts](src/data/socialLinks.ts) — LinkedIn, GitHub, email, resume PDF path, and optional contact webhook settings.

### Optional Environment Variables

```env
NEXT_PUBLIC_CONTACT_ENDPOINT=
CONTACT_WEBHOOK_URL=
NEXT_PUBLIC_RESUME_URL=/Gauri_Gotmare_Resume.pdf
```

---

## Getting Started

```powershell
# Install dependencies
npm install

# Run development server
npm run dev

# Lint and build for production
npm run lint
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Accessibility & Motion

- Honors `prefers-reduced-motion` across WebGL shaders, SVG orbital arcs, GSAP ScrollTrigger animations, marquee tracks, and Framer Motion transitions.
- Semantic HTML landmarks, keyboard-accessible interactive controls, and external links configured with `target="_blank"` and `rel="noopener noreferrer"`.
