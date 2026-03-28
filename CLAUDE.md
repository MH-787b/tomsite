# Tom Hulme - Investor Website

## Project Overview
Personal website for Tom Hulme, partner at GV (Google Ventures) in London.
Design inspired by [Yamauchi No.10 Family Office](https://y-n10.com/investment/) — dark, minimalist aesthetic with color-cycling pixel accents.

## Content Source
All biographical content scraped from [thulme.com](https://thulme.com/) including:
- Bio, current role (GV European office lead)
- Investment portfolio (GV + 30+ angel investments)
- Education (Bristol Physics, Harvard MBA Baker Scholar, UAL Honorary Doctorate)
- Recognition (TED, WEF Young Global Leader, WIRED, Evening Standard)
- Philosophy: 危机 wēijī — crisis as danger + opportunity

## Site Structure
```
index.html       — Philosophy page (main, mirrors y-n10 investment/ structure)
portfolio.html   — Investment portfolio (GV notable investments + angel deals)
about.html       — Biography, education, recognition, social links
assets/
  css/style.css  — Full stylesheet (dark theme, color-cycling animations, responsive)
  js/main.js     — Scroll reveals, emphasis animations, mobile menu, hover effects
```

## Design System
- **Background:** #000 (black)
- **Text:** #737373 (base), #ccc (emphasis), #fff (highlight), #4d4d4d (muted)
- **Accent colors (cycling):** #4398cd (blue), #d82d17 (red), #47a639 (green), #edcb1f (yellow)
- **Font:** Noto Sans (400/700) via Google Fonts
- **Layout:** 330px mobile / 1080px desktop content width
- **Dot pattern background** on main content area
- **Emphasis markers** (`.em`) with colored left-border bars and background reveal on scroll

## Key Features
- Fixed header navigation with 3 tabs: Philosophy, Portfolio, About
- Mobile hamburger menu with overlay
- Scroll-triggered reveal animations (IntersectionObserver)
- Staggered emphasis text animations
- Color-cycling CSS keyframe animations on accent elements
- Responsive design (mobile-first with 768px breakpoint)
- Pixel-art style decorative elements matching y-n10 aesthetic

## Navigation
- Philosophy (index.html) — Hero statement + mission text
- Portfolio (portfolio.html) — Grid cards of GV + angel investments with exit info
- About (about.html) — Bio, education, recognition, writing themes, social links

## Repository
- **Remote:** https://github.com/MH-787b/tomsite.git

## Changes Log
- **Initial build:** Created complete 3-page website (Philosophy, Portfolio, About) with full CSS/JS matching y-n10.com/investment/ design aesthetic, populated with Tom Hulme's content from thulme.com
