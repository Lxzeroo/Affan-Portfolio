# Affan Portfolio — Premium Next.js Portfolio

A premium, Apple-inspired personal portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Quick Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Click **Deploy** — no additional configuration needed

## 🛠 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## ✏️ Updating Your Content

All personal data is stored in **`/data/profile.ts`** — edit this single file to update:

- Your name, title, bio, location
- Links: GitHub, LinkedIn, Instagram, resume
- Projects (title, description, tech stack, GitHub/demo links)
- Skills (categorized)
- Experience
- Certifications
- Stats & roadmap

## 📁 Project Structure

```
affan-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── not-found.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Loader.tsx
│   ├── ScrollProgress.tsx
│   ├── Footer.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Experience.tsx
│       ├── Certifications.tsx
│       ├── Stats.tsx
│       ├── Roadmap.tsx
│       └── Contact.tsx
├── data/
│   └── profile.ts        ← Edit your personal info here
├── public/
│   ├── profile.jpg       ← Add your photo here
│   └── resume.pdf        ← Add your resume here
└── package.json
```

## 📸 Adding Your Photo

Place your profile photo at `public/profile.jpg`.

## 📄 Adding Your Resume

Place your resume PDF at `public/resume.pdf`.

## 🎨 Design System

- **Background**: #050505
- **Accent Gradient**: #4F46E5 → #7C3AED → #06B6D4
- **Primary Font**: Syne (headings) + DM Sans (body)
- **Style**: Dark glassmorphism, Apple-inspired premium aesthetic

## Built With

- [Next.js 15](https://nextjs.org)
- [TypeScript](https://typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://framer.com/motion)
- [Lucide Icons](https://lucide.dev)
