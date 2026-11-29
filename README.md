# Personal Developer Portfolio

A clean, modern, responsive personal portfolio built with **React + Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Designed for early-career developers who want an honest, professional online presence.

---

## ✨ Features

- **Dark / Light theme toggle** with system preference detection
- **Smooth scroll navigation** with active section highlighting
- **Animated sections** using Framer Motion (scroll-triggered, subtle)
- **Fully responsive** — mobile, tablet, and desktop
- **SEO ready** — meta tags, Open Graph, and Twitter Card in `index.html`
- **Centralized content** — update everything from `src/data/portfolioData.js`
- **Scroll-to-top button** that appears after scrolling down

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Fixed nav with active section tracking
│   │   └── Footer.jsx          # Minimal footer with links
│   ├── sections/
│   │   ├── Hero.jsx            # Full-height intro with CTA
│   │   ├── About.jsx           # Bio + info cards
│   │   ├── Skills.jsx          # Categorized skill badges
│   │   ├── Projects.jsx        # Project cards grid
│   │   ├── Education.jsx       # Timeline layout
│   │   ├── CurrentlyLearning.jsx  # Learning items
│   │   └── Contact.jsx         # Contact options
│   └── ui/
│       ├── BrandIcons.jsx      # Custom GitHub / LinkedIn SVG icons
│       ├── ProjectCard.jsx     # Reusable project card
│       ├── SectionHeader.jsx   # Animated section heading
│       ├── SkillBadge.jsx      # Skill pill badge
│       ├── ThemeToggle.jsx     # Sun/Moon toggle button
│       └── ScrollToTop.jsx     # Floating back-to-top button
├── data/
│   └── portfolioData.js        # ← EDIT THIS FILE to personalize
├── hooks/
│   └── useTheme.js             # Dark/light theme hook
├── App.jsx
├── main.jsx
└── index.css                   # Tailwind + global styles
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (download from [nodejs.org](https://nodejs.org))
- npm 9+

### Installation

```bash
# 1. Navigate to this folder
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ✏️ Personalizing Your Portfolio

**All content is in one file: `src/data/portfolioData.js`**

Edit these fields:

| Field | Description |
|---|---|
| `personal.name` | Your full name |
| `personal.initials` | 2-letter initials for the navbar logo |
| `personal.tagline` | Short tagline below your name |
| `personal.heroIntro` | 2–3 sentence intro in the Hero |
| `personal.aboutBio` | Longer paragraph(s) for About section |
| `personal.email` | Your contact email |
| `personal.github` | Your GitHub profile URL |
| `personal.linkedin` | Your LinkedIn profile URL |
| `education` | Degree, institution, period, coursework |
| `skills` | Arrays of skill names by category |
| `projects` | Array of project objects (see format below) |
| `currentlyLearning` | Technologies you're actively learning |

### Adding a Project

```js
{
  id: 4,
  title: "My Project",
  description: "What it does in 1-2 sentences.",
  techStack: ["React", "Node.js", "MongoDB"],
  features: [
    "Key feature or capability",
    "Another thing it does",
    "Something technically interesting",
  ],
  github: "https://github.com/yourusername/my-project",  // or null
  liveDemo: "https://my-project.vercel.app",             // or null
  status: "completed",  // "completed" | "in-progress"
}
```

### SEO Meta Tags

Edit `index.html` directly to update:
- `<title>` tag
- `<meta name="description">`
- Open Graph tags (`og:title`, `og:description`, etc.)

---

## 🏗️ Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

---

## 🌐 Deploy to Vercel

### Option A: GitHub + Vercel (Recommended)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** → import your repository
4. Vercel will auto-detect Vite settings — just click **Deploy**
5. Your site will be live at `https://your-project.vercel.app`

### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy
vercel

# Follow the prompts — select defaults for a Vite project
```

### Custom Domain

In your Vercel project dashboard → Settings → Domains → add your domain.

---

## 🧰 Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| Framer Motion | 14 | Scroll & hover animations |
| Lucide React | 1.83 | Icons |

---

## 📄 License

MIT — feel free to use and adapt for your own portfolio.
