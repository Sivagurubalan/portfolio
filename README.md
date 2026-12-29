<div align="center">

  <img src="./public/readme-banner.svg" alt="R. Sivagurubalan — Robotics, AI Systems & Full-Stack Portfolio Banner" width="100%" />

  <br /><br />

  <p>
    <a href="https://github.com/Sivagurubalan/portfolio">
      <img src="https://img.shields.io/badge/Astro-7.x-a855f7?style=for-the-badge&logo=astro&logoColor=white&labelColor=181920" alt="Astro" />
    </a>
    <a href="https://github.com/Sivagurubalan/portfolio">
      <img src="https://img.shields.io/badge/React-19-c084fc?style=for-the-badge&logo=react&logoColor=white&labelColor=181920" alt="React 19" />
    </a>
    <a href="https://github.com/Sivagurubalan/portfolio">
      <img src="https://img.shields.io/badge/TailwindCSS-3.x-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=181920" alt="Tailwind CSS" />
    </a>
    <a href="https://github.com/Sivagurubalan/portfolio">
      <img src="https://img.shields.io/badge/TypeScript-Strict-60a5fa?style=for-the-badge&logo=typescript&logoColor=white&labelColor=181920" alt="TypeScript" />
    </a>
    <a href="https://github.com/Sivagurubalan/portfolio/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-34d399?style=for-the-badge&labelColor=181920" alt="MIT License" />
    </a>
  </p>

  <p>
    <strong>A modern, interactive Robotics &amp; AI Engineering portfolio</strong> inspired by the clean editorial rhythm of Magic UI — built with a <strong>Graphite + Neon Purple</strong> palette, interactive physics-powered <strong>movable tech stack objects</strong>, <strong>3D tilt project cards</strong>, and silky <strong>BlurFade arriving animations</strong>.
  </p>

  <p>
    <a href="#-animated-3d-tech-stack">Tech Stack</a> •
    <a href="#-key-features">Features</a> •
    <a href="#-architecture">Architecture</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-customization-guide">Customize</a> •
    <a href="#-deployment">Deploy</a>
  </p>

</div>

---

## ✨ Animated 3D Tech Stack

<div align="center">
  <img src="./public/tech-stack-3d.svg" alt="Animated 3D Tech Stack, AI Tools, AI Knowledge and Robotics Showcase" width="100%" />
</div>

---

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| **🧲 Movable Physics Stack Playground** | Interactive sandbox where every **Tech Stack**, **AI Tool**, **AI Knowledge** topic, and **Robotics & IoT** skill is a draggable object you can **grab, drag, toss with inertia, filter, shuffle, or float** on both desktop & touch devices. |
| **🧭 Floating Magnification Dock** | macOS-inspired bottom glass dock with magnetic hover scaling, crisp tooltips, section navigation, and direct **GitHub**, **LinkedIn**, and **Email** links. |
| **✨ Signature Flickering Grid** | Lightweight HTML5 Canvas flickering grid in soft neon purple along the top edge and inside the Contact section card. |
| **🧊 3D Tilt Project Cards** | Balanced 2-column showcase with pointer-tracking 3D perspective tilt, moving radial spotlight sheen, floating `Live ↗` / `GitHub` badges, and staggered **BlurFade arriving animations**. |
| **📄 Dedicated Case Studies** | Every project links to a rich `/work/[slug]` page detailing the **Overview**, **Problem**, **System Architecture**, **Tech Stack**, **Contribution**, **Testing & Results**, and **Future Improvements**. |
| **📱 Mobile-First & Accessible** | Clean responsive layouts across phones, tablets, and ultrawide monitors — automatically disables pointer tilt on touch devices and respects `prefers-reduced-motion`. |

---

## 🏗 Architecture

```mermaid
flowchart LR
    A["src/data/site.ts\n(Single Source of Truth)"] --> B["src/pages/index.astro"]
    A --> C["src/pages/work/[slug].astro"]
    B --> D["Home Hero & Circular Avatar"]
    B --> E["About"]
    B --> F["MovableObjects.tsx\n(Interactive Physics Sandbox)"]
    B --> G["Projects Grid\n(3D Tilt + Filter + BlurFade)"]
    B --> H["Achievements & Journey"]
    B --> I["Contact Card\n(FlickeringGrid + Form)"]
    B --> J["MagicDock.tsx\n(Magnification Dock)"]
```

---

## ⚡ Quick Start

> **Prerequisite:** Node.js `20+` and `pnpm` (recommended)

```bash
# 1. Clone the repository
git clone https://github.com/Sivagurubalan/portfolio.git
cd portfolio

# 2. Install dependencies
pnpm install

# 3. Start the local dev server
pnpm dev
# → Open http://localhost:4321
```

### Build & Preview Production

```bash
pnpm build     # Runs Astro type-check + static build into dist/
pnpm preview   # Previews the production build locally
```

---

## 📂 Project Structure

```text
portfolio/
├── public/
│   ├── images/              # Hero portrait & static images
│   ├── projects/            # Project cover artwork (1200×700)
│   ├── readme-banner.svg    # Animated 3D README hero banner
│   └── tech-stack-3d.svg    # Animated 3D tech stack cards
├── src/
│   ├── data/
│   │   └── site.ts          # ★ Edit all personal info, links & projects here
│   ├── layouts/
│   │   └── Layout.astro     # Theme tokens, FlickeringGrid, BlurFade & 3D tilt engine
│   ├── pages/
│   │   ├── index.astro      # Main portfolio page
│   │   └── work/[slug].astro# Dynamic case study pages
│   ├── components/
│   │   ├── home.astro       # Editorial hero + circular glowing avatar
│   │   ├── about.astro      # Bio & key facts
│   │   ├── arsenal.astro    # Interactive movable stack wrapper
│   │   ├── projects.astro   # Filterable 2-column 3D project grid
│   │   ├── achievements.astro
│   │   ├── journey.astro    # Chronological timeline
│   │   ├── contact.astro    # Bordered FlickeringGrid contact card
│   │   ├── footer.astro     # Identity, status pulse & social links
│   │   └── nav.astro        # Renders MagicDock
│   └── React/
│       ├── MovableObjects.tsx   # Physics drag-and-toss stack playground
│       ├── MagicDock.tsx        # Floating macOS magnification dock
│       └── FlickeringGrid.tsx   # Animated canvas flickering grid
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## 🎨 Customization Guide

1. **Personal details, links & projects** → Edit [`src/data/site.ts`](src/data/site.ts).
2. **Colors & theme** → Adjust CSS custom properties in [`src/layouts/Layout.astro`](src/layouts/Layout.astro):
   - `--background: #121316` (Graphite base)
   - `--component-bg: #181920` (Elevated card surface)
   - `--sec: #a855f7` / `--sec-2: #c084fc` (Neon Purple accents)
3. **Movable Tech Stack & AI items** → Edit the `ITEMS` array in [`src/React/MovableObjects.tsx`](src/React/MovableObjects.tsx).
4. **Contact form backend (optional)** → Paste a [Formspree](https://formspree.io) endpoint into `formspreeEndpoint` in `src/data/site.ts`. When left empty, it automatically falls back to `mailto:`.

---

## ☁️ Deployment

This site outputs a 100% static bundle (`dist/`), so it deploys cleanly on **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**:

- **Vercel (recommended):** Connect this GitHub repo → Build command: `pnpm build` → Output directory: `dist`. Every push to `main` auto-deploys.
- **GitHub Pages:** Set `site` and `base` in `astro.config.mjs`.

---

<div align="center">

  ### Connect with Me

  <a href="https://github.com/Sivagurubalan">
    <img src="https://img.shields.io/badge/GitHub-Sivagurubalan-f3f4f6?style=for-the-badge&logo=github&logoColor=white&labelColor=181920" alt="GitHub" />
  </a>
  <a href="mailto:siva2008kvcet@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact_Me-a855f7?style=for-the-badge&logo=gmail&logoColor=white&labelColor=181920" alt="Email" />
  </a>

  <br /><br />

  <sub>© 2026 <strong>R. Sivagurubalan</strong> · Engineered with precision &amp; passion · Chennai, India · MIT License</sub>

</div>
