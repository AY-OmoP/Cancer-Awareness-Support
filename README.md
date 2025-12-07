# Cancer Awareness & Support — Demo

This is a small static demo site showcasing a landing page, a contact form (no backend), and a small "Words of Hope" section that fetches real-time quotes from the public Quotable API.

Files:

- `index.html` — main page
- `css/styles.css` — styles
- `js/script.js` — form handling and quotes fetch

Run locally:

```bash
# from project root
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Hosting suggestions:

- GitHub Pages: push this repo to GitHub and enable Pages from the `main` branch (or `gh-pages` branch). The `index.html` at repo root will be served.
- Netlify / Vercel: drag-and-drop the `build` (root) folder or connect repository and set publish directory to `/`.

Notes:

- The contact form is a front-end demo only and does not send messages to a server. You can wire it to an email service or server endpoint if desired.
- The quotes are fetched from `https://api.quotable.io/random` and updated every 30 seconds.
