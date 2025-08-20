
# Lindoh Craft Studios

A clean, production-friendly multipage website built with **HTML5, CSS, and vanilla JavaScript**.  
Owner: **Lindokuhle Ngcobo** — _Web Developer & UX Designer_

## Live URL
Deploy first, then paste your URL here:
- GitHub Pages: `https://<your-username>.github.io/multipage-website-starter/`
- Netlify: e.g. `https://your-site-name.netlify.app`
- Vercel: e.g. `https://your-site-name.vercel.app`

## Structure
```
multipage-website-starter/
├── index.html
├── about.html
├── services.html
├── gallery.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/           # add your images here
└── docs/
    └── PLANNING.md   # IA, user journey, notes
```

## Interactive Features
- Mobile menu toggle (no frameworks)
- Light/Dark theme persistence
- Scroll reveal animations
- Contact form client-side validation
- Gallery category filter buttons

## How to Run Locally
1. Download the ZIP and extract it.
2. Open `index.html` in your browser. (For best results use a local server.)
   - VS Code: Run **Live Server** extension, or:
   - Python: `python3 -m http.server` then open `http://localhost:8000`

## Deployment
### GitHub Pages (static hosting)
1. Create a new repository named `multipage-website-starter`.
2. Upload all files (or push via Git).
3. In **Settings → Pages**, set **Branch** to `main` (or `master`) and **root** as `/`.
4. Wait for Pages to build. Your site will be live at:
   `https://<your-username>.github.io/multipage-website-starter/`

### Netlify (drag-and-drop or CI)
- Drag the project folder onto the Netlify app **Sites** page, or connect your GitHub repo.
- Build command: _none_ (static site). Publish directory: `/`.

### Vercel
- Import the GitHub repo in Vercel. Framework preset: **Other** (no build). Output directory: `/`.

## Best Practices Checklist
- [ ] Replace placeholder images with your own in `/images`
- [ ] Update email address in `contact.html`
- [ ] Check color contrast and copy tone
- [ ] Validate HTML/CSS: https://validator.w3.org/ and https://jigsaw.w3.org/css-validator/
- [ ] Test on mobile breakpoints (375px, 768px, 1024px)
- [ ] Lighthouse performance & accessibility pass

## License
MIT — personalize, remix, and ship.
