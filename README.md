# Chamara Rusiru Saumya — Developer Portfolio

A production-ready personal developer portfolio built for **G.H. Chamara Rusiru Saumya** (Information Technology Undergraduate at SLIIT), engineered to impress recruiters hiring for **Software Engineering**, **Full Stack**, **React**, **MERN Stack**, and **Mobile App Developer** internships.

---

## ⚡ Tech Stack & Architecture

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom deep navy/charcoal dark palette with electric cyan & violet accents)
- **Animations & Interactivity**: [Framer Motion](https://www.framer.com/motion/) + [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **State & Theme**: React Context with persistent Light/Dark mode and `prefers-reduced-motion` compliance

---

## 🚀 Key Features

1. **Custom Hero Section**:
   - Dynamic animated role cycler highlighting Software Engineering, Full-Stack, React, Mobile Apps, and Spring Boot.
   - Live availability badge for internships with pulsing indicator.
   - Verified headshot profile picture with glowing orbit rings and fallback avatar.
   - Quick action triggers: *View My Work*, *Download CV*, *Contact Me*, and direct social channels.

2. **Factual About Me & Metrics**:
   - Genuine academic profile based on verified SLIIT Information Technology coursework.
   - Metric cards: *7 Projects*, *Full Stack & Mobile Focus*, *SLIIT Undergraduate*, *Malabe, Sri Lanka*.
   - Strictly 0 fabricated metrics or fake client testimonials.

3. **Interactive Skills Matrix**:
   - 9 categorized skill domains: Programming, Frontend, Backend & Frameworks, Databases, Auth & Security, Real-time & Notifications, Tools & Platforms, Soft Skills, Languages.
   - Live search input to instantly filter any technology.
   - Category filtering pills.

4. **All 7 Projects Showcase**:
   - Filterable tabs: *All (7)*, *Full Stack (3)*, *Web (2)*, *Mobile (2)*.
   - Prominent **Personal Contribution** callouts clearly separating individual work from team contributions.
   - Deep-dive Project Modal revealing complete architectural breakdowns, features, and technology tags.
   - Ready-to-edit centralized data file.

5. **Education & Certifications**:
   - Timeline for SLIIT (BSc Hons in IT) and Mo/Malwaththawala Central College (A/L Tech Stream).
   - Official credentials from MongoDB, University of Moratuwa CODL, and ESOFT Metro Campus.
   - Academic referee directory of SLIIT Senior Faculty members.

6. **Recruiter Contact Suite**:
   - Direct `mailto:` and `tel:` links.
   - One-click copy email button with celebratory confetti and visual toast feedback.
   - Timezone indicator (`GMT+5:30`).
   - Guaranteed message dispatcher opening the user's default email client pre-filled.

7. **Theme & Responsiveness**:
   - System-aware Light / Dark theme toggle with local storage persistence.
   - Mobile-first responsive layout with slide-out backdrop navigation drawer.

---

## 📁 File Organization & Customization Guide

### 1. Centralized Data (`src/data/portfolioData.ts`)
To update your headline, bio, contact details, skill chips, or project links, edit:
```
src/data/portfolioData.ts
```
Everything from project GitHub URLs to academic referee emails is stored in this single file.

### 2. Curriculum Vitae (CV)
Your CV PDF is placed in the project at:
```
public/Chamara_Rusiru_Saumya_CV.pdf
```
Whenever you update your CV in the future, simply replace this file with your updated PDF keeping the same filename. If the file is ever moved or missing, the portfolio automatically displays a helpful setup modal so visitors never experience a broken link.

### 3. Profile Headshot
Your profile photo is located at:
```
public/profile.jpg
```
To change your picture, save your new headshot as `profile.jpg` in the `public/` directory.

### 4. Project Screenshots
Illustrations and screenshots for projects reside in:
```
public/projects/
├── ai-ecommerce.svg
├── smart-campus.svg
├── campus-connect.svg
├── saumya-stores.svg
├── vehicle-service.svg
├── gofix.svg
└── chorehub.svg
```
To use real app screenshots, place your images in `public/projects/` (e.g., `ai-ecommerce.png`) and update the `image` path in `src/data/portfolioData.ts`.

---

## 🛠️ Local Development & Build

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Run Locally
```bash
# Start development server
npm run dev
```
Open your browser at `http://localhost:3000` (or the URL shown in terminal).

### Production Build & Typecheck
```bash
npm run build
```
The optimized production bundle will be generated in `dist/`.

### Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deploy to Vercel or Netlify

### Deploy with Vercel
1. Push this repository to your GitHub account (`https://github.com/chamararusirua20s-svg/portfolio`).
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Framework Preset will be automatically detected as **Vite**.
5. Click **Deploy**.

### Deploy with Netlify
1. Connect your repository to [Netlify](https://www.netlify.com/).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Click **Deploy Site**.
