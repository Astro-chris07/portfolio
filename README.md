# Christeen K Denny — Portfolio Website

A modern, high-end personal portfolio built with **Next.js**, **Tailwind CSS**, **Framer Motion**, and **Three.js / React Three Fiber**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-r170-black?logo=threedotjs)

## ✨ Features

- **Dark Futuristic Theme** — #050505 base with neon-blue accents
- **3D Particle Background** — Interactive floating particles with mouse parallax
- **Glassmorphism UI** — Frosted-glass cards with subtle glow effects
- **Smooth Animations** — Scroll-triggered reveals powered by Framer Motion
- **Fully Responsive** — Optimized for desktop, tablet, and mobile
- **SEO Ready** — Proper meta tags, semantic HTML, Open Graph data

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# → http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

This project is optimized for instant deployment on [Vercel](https://vercel.com):

1. Push this repo to **GitHub**
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel auto-detects Next.js — click **Deploy**

That's it! Your site will be live in ~60 seconds.

### Alternative: Vercel CLI

```bash
npm i -g vercel
vercel
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Theme, glassmorphism, glow utilities
│   ├── layout.tsx        # Root layout with fonts & SEO
│   └── page.tsx          # Main page (assembles all sections)
├── components/
│   ├── ParticleBackground.tsx   # 3D particles + grid (R3F)
│   ├── Navbar.tsx               # Sticky glass navbar
│   ├── SectionWrapper.tsx       # Scroll-animated section wrapper
│   ├── Hero.tsx                 # Hero section
│   ├── About.tsx                # About + stats
│   ├── Skills.tsx               # Skills grid
│   ├── Experience.tsx           # Timeline
│   ├── Projects.tsx             # Project cards
│   ├── Certifications.tsx       # Badge cards
│   ├── Contact.tsx              # Form + socials
│   └── Footer.tsx               # Footer
```

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Framework (App Router) |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| Three.js / R3F | 3D background |
| Lucide React | Icons |

## 📝 Customization

- **Resume**: Place your resume PDF at `public/resume.pdf`
- **Profile Image**: Replace the placeholder in `About.tsx`
- **Social Links**: Update URLs in `Contact.tsx`
- **Content**: Each section component has clearly labeled data arrays at the top of the file

## 📄 License

MIT © 2026 Christeen K Denny
