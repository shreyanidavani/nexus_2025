# NEXUS 2025 — Hackathon Event Website

A futuristic tech event website built with React + Vite + Framer Motion.

## ⚡ Quick Setup

### Step 1 — Install Node.js
Download from https://nodejs.org (LTS version recommended)

### Step 2 — Copy these project files into a folder named `nexus2025`

Your folder structure should look like:
```
nexus2025/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── ScrollProgress.jsx
        ├── Particles.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Countdown.jsx
        ├── Highlights.jsx
        ├── EventDetails.jsx
        ├── Themes.jsx
        ├── RegistrationForm.jsx
        ├── FAQ.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

### Step 3 — Open terminal in the `nexus2025` folder and run:
```bash
npm install
```

### Step 4 — Start the dev server:
```bash
npm run dev
```

### Step 5 — Open your browser at:
```
http://localhost:5173
```

## 🛠 Build for Production
```bash
npm run build
```
Output will be in the `dist/` folder — deploy this to any static host (Netlify, Vercel, GitHub Pages).

## 🎨 Customization Guide

| What to change         | Where to find it                              |
|------------------------|-----------------------------------------------|
| Event name & date      | `src/components/Hero.jsx`, `Countdown.jsx`   |
| Nav links              | `src/components/Navbar.jsx` → NAV_LINKS array |
| Highlight cards        | `src/components/Highlights.jsx` → HIGHLIGHTS  |
| Schedule timeline      | `src/components/EventDetails.jsx` → SCHEDULE  |
| Rules                  | `src/components/EventDetails.jsx` → RULES     |
| Theme/track cards      | `src/components/Themes.jsx` → THEMES array    |
| Form fields            | `src/components/RegistrationForm.jsx`         |
| FAQ questions          | `src/components/FAQ.jsx` → FAQS array         |
| Contact info           | `src/components/Contact.jsx` → CONTACTS       |
| Colors (neon accents)  | `src/index.css` → :root CSS variables         |

## 📦 Tech Stack
- React 18 + Vite 5
- Framer Motion (animations)
- React Hook Form (form validation)
- Google Fonts: Orbitron, Rajdhani, Share Tech Mono
- Pure CSS (no Tailwind needed for this project)
