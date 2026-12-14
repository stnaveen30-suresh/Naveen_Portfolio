# Naveen S — Portfolio

A modern, single-page developer portfolio built with **React 18 + Vite + Tailwind CSS v3 + Framer Motion**.

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env and add your Formspree form ID

# 3. Start dev server
npm run dev

# 4. Build for production
npm run build
npm run preview
```

---

## Editing content

**All site content lives in one file:** `src/data/portfolio.js`

| What to change | Where |
|---|---|
| Name, email, phone, socials, resume URL | `personal` object |
| Hero typing roles | `personal.typingRoles` array |
| About text | `personal.about` string (paragraphs separated by `\n\n`) |
| Skills & proficiency | `skillGroups` array |
| Projects | `projects` array — set `comingSoon: true` for placeholder cards |
| Case study text | `project.caseStudy` object |
| Experience | `experience` array |
| Education | `education` array |

**GitHub & LinkedIn:** search for `TODO` in `portfolio.js` and replace the placeholder URLs.

---

## Contact form (Formspree)

1. Create a free account at [formspree.io](https://formspree.io/).
2. Create a new form and copy the **Form ID** (the part after `/f/` in the endpoint URL).
3. Add it to `.env`:
   ```
   VITE_FORMSPREE_ID=abcd1234
   ```
4. Without the env var the form still validates and shows a success message in development.

---

## Replace the resume PDF

Place your PDF at `public/resume.pdf` and update `resumeUrl` in `portfolio.js`:
```js
resumeUrl: '/resume.pdf',
```

---

## Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```
No config changes needed — `base` stays `/`.

### Netlify
```bash
npm run build
# Drag the `dist/` folder to netlify.com/drop
```
Or connect the GitHub repo; build command: `npm run build`, publish dir: `dist`.

### GitHub Pages
1. In `vite.config.js`, set `base` to your repo name:
   ```js
   base: '/your-repo-name/',
   ```
2. Install the gh-pages helper:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add to `package.json` scripts:
   ```json
   "deploy": "gh-pages -d dist"
   ```
4. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```

---

## Items you still need to supply

| Item | Where to add |
|---|---|
| GitHub profile URL | `personal.github` in `portfolio.js` |
| LinkedIn profile URL | `personal.linkedin` in `portfolio.js` |
| Profile photo (optional) | Add to `public/`, reference in `About.jsx` |
| Project screenshots | Add to `public/`, add `image` field in each project in `portfolio.js` |
| Live demo URLs for projects | `project.live` fields in `portfolio.js` |
| GitHub repo URLs for projects | `project.github` fields in `portfolio.js` |
| Formspree form ID | `.env` file |
| OG / Twitter image | `public/og-image.png` (1200×630) |
| resume.pdf | `public/resume.pdf` |

---

## Project structure

```
src/
  components/
    Navbar.jsx        — sticky nav, mobile drawer, active-section highlight
    Hero.jsx          — typing animation, CTAs, social links, scroll indicator
    About.jsx         — story paragraphs + quick-fact cards
    Skills.jsx        — grouped skill cards with proficiency labels
    Projects.jsx      — project grid with featured card
    ProjectModal.jsx  — animated case-study modal (Esc / backdrop to close)
    Experience.jsx    — animated timeline
    Education.jsx     — compact education cards
    Contact.jsx       — Formspree form with validation + social links
    Footer.jsx        — back-to-top, socials, credit
    ThemeToggle.jsx   — dark/light toggle button
    SectionHeading.jsx — reusable section heading with mono number prefix
    Reveal.jsx        — fade-up scroll animation wrapper
  data/
    portfolio.js      — ALL content (edit here, never in components)
  hooks/
    useTheme.js       — dark/light theme with localStorage + prefers-color-scheme
    useActiveSection.js — IntersectionObserver-based active nav link
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg
  resume.pdf          (replace with yours)
  og-image.png        (replace with yours)
```

---

## Customising the theme

Open `tailwind.config.js` and change the colour tokens:

```js
colors: {
  bg:      '#0B0F14',   // page background
  surface: '#121821',   // card background
  accent:  '#2DD4BF',   // electric teal — the single accent colour
  muted:   '#8A9BB5',   // secondary text
}
```

Light-mode overrides live in `src/index.css` under `html.light`.
