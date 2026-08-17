<div align="center">

# 🦷 Aurum Dental Studio

### A private, premium dental-clinic landing page — designed, animated, and shipped like a real client project.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](#)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](#)

[![Responsive](https://img.shields.io/badge/Responsive-Yes-8FAF7C?style=flat-square)](#)
[![No Framework](https://img.shields.io/badge/Framework-None%20(Vanilla)-C6A15B?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](#-license)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)](#)

**[🔴 Live Demo](#)** &nbsp;·&nbsp; **[📦 Report a Bug](#)** &nbsp;·&nbsp; **[✨ Request a Feature](#)**

</div>

<br>

<div align="center">
  <img src="https://img.shields.io/badge/-%23120F0D-120F0D?style=flat-square" alt="">
  <img src="https://img.shields.io/badge/-%23C6A15B-C6A15B?style=flat-square" alt="">
  <img src="https://img.shields.io/badge/-%23E8C77E-E8C77E?style=flat-square" alt="">
  <img src="https://img.shields.io/badge/-%23F4EFE4-F4EFE4?style=flat-square" alt="">
  <br>
  <sub>Obsidian &nbsp;·&nbsp; Antique Gold &nbsp;·&nbsp; Bright Gold &nbsp;·&nbsp; Ivory</sub>
</div>

<br>

## 📖 Table of Contents

- [✨ Overview](#-overview)
- [🚀 Features](#-features)
- [🎨 Design System](#-design-system)
- [🗂️ Project Structure](#️-project-structure)
- [🛠️ Tech Stack](#️-tech-stack)
- [⚙️ Getting Started](#️-getting-started)
- [☁️ Deploying to Vercel](#️-deploying-to-vercel)
- [✅ QA Checklist](#-qa-checklist)
- [🗺️ Roadmap](#️-roadmap)
- [🎓 Internship Submission Info](#-internship-submission-info)
- [📄 License](#-license)
- [👤 Author](#-Abdul Wahab)

<br>

## ✨ Overview

**Aurum Dental Studio** is a fictional private dental practice built as a fully
static, single-page marketing site. It was designed to look and feel like a
landing page a boutique clinic would actually commission — not a stock
template — with real copywriting, a deliberate dark-and-gold visual identity,
and interactive features that go beyond a static page.

> 🧠 **Design direction:** *Luxury Dental* — a warm obsidian background,
> antique-gold accents, and elegant serif headings, wrapped in a recurring
> "gilded hairline frame" motif used across cards, images, and dividers.

No build tools, no frameworks to install, no backend — just clean HTML, CSS
and JavaScript that deploys to Vercel in under a minute.

<br>

## 🚀 Features

| | Feature | Details |
|---|---|---|
| 🧭 | **Sticky, adaptive navbar** | Shrinks and blurs on scroll, scroll-spy highlights the active section, animated mobile hamburger menu |
| 🌅 | **Animated hero section** | Staggered fade-in entrance animation with a floating rating card |
| 🦷 | **Filterable services grid** | Live category filter — *All / General / Cosmetic / Orthodontics* — with smooth transitions |
| 📊 | **Animated stats counter** | Numbers count up from 0 via `IntersectionObserver`, triggered once when scrolled into view |
| 👨‍⚕️ | **About & doctor profile** | Two-column story layout with a credentialed doctor profile card |
| ↔️ | **Draggable before/after slider** | Mouse, touch *and* keyboard-accessible comparison slider |
| 💬 | **Auto-rotating testimonials** | Bootstrap carousel, swipeable on mobile, 6 patient stories |
| 💳 | **Membership pricing tiers** | 3 plans with a highlighted "Most Popular" badge |
| ❓ | **FAQ accordion** | Real Bootstrap Collapse component, fully restyled, one item open at a time |
| 📅 | **Appointment booking modal** | Full client-side validation, inline error states, and a confirmation summary |
| 🗺️ | **Contact & map** | Embedded Google Map, click-to-call and click-to-email |
| 📱 | **Fully responsive** | Polished at mobile (375px), tablet (768px) and desktop (1440px+) breakpoints |
| ♿ | **Accessibility-minded** | Semantic landmarks, focus states, `aria-*` attributes, reduced-motion support |

<br>

## 🎨 Design System

| Token | Role | Value |
|---|---|---|
| `--color-bg` | Background | `#120F0D` |
| `--color-gold` | Primary accent | `#C6A15B` |
| `--color-gold-bright` | Hover / highlight | `#E8C77E` |
| `--color-ivory` | Primary text | `#F4EFE4` |
| `--color-stone` | Secondary text | `#ABA095` |
| `--font-display` | Headings | [`Fraunces`](https://fonts.google.com/specimen/Fraunces) |
| `--font-body` | Body / UI | [`Manrope`](https://fonts.google.com/specimen/Manrope) |

**Signature motif:** a gilded hairline frame (`.gilded-frame`) with gold
corner marks, echoed by a small rotated-diamond glyph (`.facet`) used as a
section-eyebrow divider throughout the page.

<br>

## 🗂️ Project Structure

```text
dental-clinic/
├── 📄 index.html          # All page markup & sections
├── 📁 css/
│   └── 🎨 style.css       # Design tokens, layout, components, animations
├── 📁 js/
│   └── ⚙️ script.js       # Navbar, filters, counter, slider, modal, carousel
├── 📁 assets/
│   └── 🔶 logo.svg        # Custom gold diamond brand mark / favicon
└── 📘 README.md
```

<br>

## 🛠️ Tech Stack

- **HTML5** — semantic markup, `<section>` landmarks, accessible forms
- **CSS3** — custom properties, CSS Grid & Flexbox, keyframe animations, `clip-path`
- **Vanilla JavaScript (ES5+)** — no dependencies, `IntersectionObserver`, Pointer Events
- **Bootstrap 5.3** — used deliberately for the **Modal**, **Carousel**, and **Collapse/Accordion** components (fully restyled)
- **Bootstrap Icons** + **Google Fonts** (Fraunces, Manrope)
- **Vercel** — static hosting & CI deployment

<br>

## ⚙️ Getting Started

Clone the repo and serve it with any static file server — there's nothing to build.

```bash
# 1. Clone
git https://github.com/Abdul-Wahab6977/CloudExify-Project-03.git
cd CloudExify-Project-03

# 2. Serve locally (pick one)
npx serve .
# — or —
python3 -m http.server 5500
```

Then open **http://localhost:5500** in your browser. That's it — no `npm install`, no build step.

<br>

## ☁️ Deploying to Vercel

1. Push this repository to GitHub.
2. Go to **[vercel.com](https://cloud-exify-project-03.vercel.app)** → sign in with GitHub.
3. **Add New Project** → import this repository.
4. Framework preset: **Other** *(static site — no build command needed)*.
5. Click **Deploy** 🚀

Every subsequent `git push` auto-redeploys the live link.

<br>

## ✅ QA Checklist

- [x] Live link loads correctly on desktop and mobile
- [x] Sticky navbar stays fixed and adapts on scroll
- [x] Mobile hamburger menu opens/closes correctly
- [x] Nav links smooth-scroll to the correct section
- [x] Stats counter animates once, only on scroll into view
- [x] Service filter buttons show/hide the correct cards
- [x] Before/After slider works via mouse, touch, and arrow keys
- [x] Appointment modal validates every field before showing success
- [x] Testimonial carousel auto-rotates and supports swipe
- [x] FAQ accordion opens/closes smoothly, one item at a time
- [x] Zero console errors on load

<br>

## 🗺️ Roadmap

- [ ] Dark/light theme toggle with saved preference
- [ ] Connect the appointment form to a real backend / email service
- [ ] Live chat widget integration
- [ ] Lighthouse performance pass (target: 90+)

<br>

## 🎓 Internship Submission Info

<details>
<summary><strong>Click to expand — CloudExify Summer Internship 2026 details</strong></summary>

<br>

**Full Stack Web Development — Month 2 · Project 3 · Dental Clinic Landing Page**

| | |
|---|---|
| **Name** | Abdul Wahab |
| **Registration Number** | CX-INT-2026-GEN-0191 |
| **Build Track Chosen** | Luxury Dental |
| **Signature Feature(s)** | Animated stats counter · Appointment booking modal · Live service filter · Draggable before/after slider |
| **Live Vercel Link** | https://cloud-exify-project-03.vercel.app |
| **GitHub Repository** | `https://github.com/Abdul-Wahab6977/CloudExify-Project-03.git` |

All patient names, testimonials, pricing, address and credentials are
fictional placeholder content written for this assignment.

**Submission message to PM:**
```
CX-INT-2026-GEN-0191 Web Project 3 Done — GitHub: https://github.com/Abdul-Wahab6977/CloudExify-Project-03.git | Live: https://cloud-exify-project-03.vercel.app
```

</details>

<br>

## 📄 License

This project is licensed under the **MIT License** — free to use, modify, and
build on for learning purposes.

<br>

## 👤 Author

Abdul Wahab
🎓 CloudExify Summer Internship 2026 — Full Stack Web Development

[GitHub]https://github.com/Abdul-Wahab6977/CloudExify-Project-03.git
[LinkedIn]https://www.linkedin.com/in/abdul-wahab-304091408

<br>

<div align="center">
<sub>Built with 🦷 and ☕ for CloudExify · 2026</sub>
</div>
