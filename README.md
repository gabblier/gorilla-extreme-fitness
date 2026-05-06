# Gorilla Extreme Fitness

Homepage for Gorilla Extreme Fitness — built by [Clicko](https://clicko.ca) for Aubrey Flint.

**Live:** `gorilla-extreme.clicko.ca`

---

## File structure

```
gorilla-extreme-fitness/
├── index.html      # Single-page site — all content and structure
├── styles.css      # Full design system (CSS variables, components, responsive)
├── script.js       # Nav scroll, mobile menu, scroll reveal, hero parallax
├── vercel.json     # Vercel static config + security/cache headers
├── .gitignore
└── README.md
```

No build step. No dependencies. No framework. Open `index.html` and it works.

---

## Local preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

---

## Deploy

### Vercel (instant)

```bash
npx vercel --prod
```

### Hostinger via GitHub webhook

Push to `main` → webhook triggers → Hostinger pulls and serves from `/public_html/gorilla-extreme/`.

See Hostinger subdomain setup below.

---

## Before going live — swap these placeholders

| Item | Location | Replace with |
|------|----------|--------------|
| Form endpoint | `index.html` — form `action` attribute | Formspree form ID (replace `REPLACE_ME`) |
| Email | `index.html` — contact section | Aubrey's real email |
| Hero photo | `index.html` — `.hero-bg` style | Aubrey's training photo (1920px wide, dark) |
| About photo | `index.html` — mission `<img>` | Aubrey portrait (use `auto=format&fit=crop`) |
| Merch photo | `index.html` — merch `<img>` | Actual product photo (see inline TODO comment) |
| Stats | `index.html` — stats section | Real numbers when ready |
| Service links | `index.html` — `.service-link` hrefs | Calendly or booking page |
| Waitlist CTA | `index.html` — merch `.btn` href | Mailchimp / email signup |

---

Built by [Clicko](https://clicko.ca) — AI-native web agency, Montréal.
