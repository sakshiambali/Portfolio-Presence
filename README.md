# Sakshi Ambali — Personal Developer Portfolio

A modern, responsive personal portfolio website for Sakshi Ambali — Full Stack Developer Intern, BCA student, and aspiring Software Developer.

Built with pure HTML5, CSS3, and JavaScript. No frameworks or paid services required.

---

## Live Site

Deploy to Netlify or GitHub Pages (see instructions below).

---

## Project Structure

```
Portfolio-Presence/
│
├── README.md
│
└── portfolio/
    ├── index.html          ← All sections of the website
    ├── style.css           ← All styles, CSS variables, animations, responsive rules
    ├── script.js           ← Navigation, scroll animations, lightbox, theme toggle, form
    │
    └── assets/
        ├── images/
        │   └── profile.jpg         ← DROP YOUR PHOTO HERE (square image preferred)
        │
        ├── certificates/
        │   ├── certificate-1.jpg   ← Replace with your actual certificate images
        │   ├── certificate-2.jpg
        │   └── certificate-3.jpg
        │
        └── projects/
            └── (optional project screenshots — referenced in index.html)
```

---

## Adding Your Photograph

1. Name your photo `profile.jpg`
2. Place it in `portfolio/assets/images/`
3. The website will display it automatically in the hero section

A square image (1:1 ratio) works best. Minimum recommended size: 400×400 px.

---

## Adding Certificate Images

1. Name your certificate images `certificate-1.jpg`, `certificate-2.jpg`, etc.
2. Place them in `portfolio/assets/certificates/`
3. Open `index.html` and find the **Certifications** section
4. Update the `data-img`, `data-name`, and `data-issuer` attributes on each `.cert-card` with your actual details

To add more certificates, copy an existing `.cert-card` block and update the details.

---

## Setting Up the Contact Form (One Step)

The contact form uses **Formspree** — a free service that emails submissions to you with no backend required.

1. Go to [https://formspree.io](https://formspree.io) and sign up for a free account
2. Create a new form → copy the form action URL (looks like `https://formspree.io/f/XXXXXXXX`)
3. Open `index.html` and find the `<form id="contact-form">`
4. Replace the `action` attribute value with your Formspree URL
5. Done — form submissions will arrive at `sakshiambali68@gmail.com`

---

## Running Locally

No build step required. Open the file directly in your browser:

```
portfolio/index.html
```

Or use VS Code's Live Server extension for hot reload during development:

1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. The site opens at `http://127.0.0.1:5500`

---

## Deploying to Netlify (Recommended)

1. Push this repository to GitHub
2. Log in to [https://netlify.com](https://netlify.com)
3. Click **Add new site → Import an existing project**
4. Select your GitHub repository
5. Set **Publish directory** to `portfolio`
6. Click **Deploy site**

Your site will be live at a Netlify URL within 30 seconds. You can set a custom domain later.

---

## Deploying to GitHub Pages

1. Push to GitHub
2. Go to **Settings → Pages**
3. Source: **Deploy from a branch**
4. Branch: `main`, Folder: `/portfolio`
5. Save — site goes live at `https://sakshiambali.github.io/Portfolio-Presence/`

---

## Customisation Notes

- All colours are defined as CSS custom properties in `style.css` under `:root` — change the accent colour in one place to restyle the entire site
- Dark/light mode is handled automatically via `data-theme` on `<html>` — preference is saved to `localStorage`
- The project cards in the **Projects** section reference GitHub URLs — update them if repository names change
- Certificate placeholder text is inside each `.cert-card` in `index.html` — easy to update

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Interactivity | Vanilla JavaScript (ES6+) |
| Icons | Lucide Icons (CDN, free) |
| Fonts | Google Fonts — Inter + no external serif needed (Georgia is system font) |
| Form | Formspree (free tier) |
| Hosting | Netlify or GitHub Pages (both free) |

---

© 2027 Sakshi Ambali
