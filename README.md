# Mahadevan G — Portfolio

A clean, modern, minimal personal portfolio for a Full Stack Developer. Built with React + Vite, Tailwind CSS, Three.js, GSAP, and Lenis.

## ✨ Features

- **Clean minimal UI** — mostly white background, one accent color (blue), big typography, lots of whitespace
- **Three.js 3D Hero** — floating stylized laptop + abstract geometric shapes + particle field, reacts to mouse & scroll
- **GSAP + ScrollTrigger** — text reveals on load, section transitions, parallax, pinned sections
- **Lenis smooth scrolling** + custom cursor + hover effects on cards and buttons
- **Page preloader** with animated "MG" initials and percentage counter
- **Fully responsive** — mobile, tablet, desktop
- **Accessible** — respects `prefers-reduced-motion`, focus states, semantic HTML
- **SEO ready** — meta tags, Open Graph, Twitter cards, favicon
- **60fps performance** — lazy-loaded 3D scene, capped device pixel ratio

## 🛠️ Tech Stack

- React 18 + Vite
- Tailwind CSS
- Three.js + @react-three/fiber + @react-three/drei
- GSAP + ScrollTrigger (@gsap/react)
- Lenis (smooth scroll)
- Lucide React (icons)

## 📁 Folder Structure

```
portfolio/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── public/
│   ├── favicon.svg          # MG initials favicon
│   ├── resume.pdf           # ADD YOUR RESUME PDF HERE
│   └── og-image.png         # ADD YOUR OG IMAGE HERE (optional)
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── lib/
    │   ├── utils.js
    │   └── lenis.js
    ├── context/
    │   └── ScrollContext.jsx
    ├── data/
    │   └── content.js       # All portfolio content (bio, projects, etc.)
    └── components/
        ├── ui.jsx           # Shared UI primitives
        ├── Preloader.jsx
        ├── CustomCursor.jsx
        ├── ScrollUI.jsx
        ├── Hero.jsx
        ├── HeroScene.jsx    # Three.js 3D hero scene
        ├── About.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Education.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## 🚀 Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your assets

- Place your resume PDF at `public/resume.pdf` (the Download Resume button links here)
- Optionally add `public/og-image.png` for social sharing
- In `src/components/About.jsx`, replace the Unsplash photo URL with your own photo file (e.g., `/photo.jpg`)

### 3. Customize content

Edit `src/data/content.js` to update:
- Your name, bio, education, experience
- Skills list
- Projects (ReadySetJob, JobRecipie, etc.)
- Contact details and social links

### 4. Run dev server

```bash
npm run dev
```

Open http://localhost:5173

### 5. Build for production

```bash
npm run build
```

Output goes to `dist/`.

### 6. Preview production build

```bash
npm run preview
```

## ☁️ Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel. Build command: `npm run build`, Output directory: `dist`.

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

Or connect your GitHub repo to Netlify. Build command: `npm run build`, Publish directory: `dist`.

## ♿ Accessibility

- `prefers-reduced-motion` disables animations and skips the 3D canvas
- Custom cursor hidden on touch devices and reduced-motion
- All interactive elements have focus states
- Semantic HTML5 sectioning
- Color contrast meets WCAG AA standards

## 📋 Things to Replace

| File | What to Replace |
|------|----------------|
| `public/resume.pdf` | Your actual resume PDF |
| `public/favicon.svg` | Your favicon (optional) |
| `public/og-image.png` | Open Graph image (optional) |
| `src/components/About.jsx` | Photo URL — replace the Unsplash image with your photo |
| `src/data/content.js` | All personal content (bio, projects, contacts) |
| `index.html` | `og:url`, `twitter` handles, author name |
