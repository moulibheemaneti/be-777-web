# B777 — Beyond Average.

A minimalist, luxury-tech personal brand landing page. Pure **HTML + CSS + vanilla JS** — no frameworks, no build step.

## Structure

```
/
├── index.html      # Markup + SEO/OG meta
├── style.css       # Styles (dark mode only)
├── script.js       # Navbar, menu, scroll progress, reveals, particles
├── favicon.svg     # B777 monogram favicon
├── robots.txt
├── sitemap.xml
└── README.md
```

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Create a repo and push these files to the `main` branch (files must be in the repo root).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select **main** branch and **/ (root)** folder, then **Save**.
5. Your site goes live at `https://<username>.github.io/<repo>/` within a minute or two.

### Custom domain (betripleseven.com)

1. In **Settings → Pages → Custom domain**, enter `betripleseven.com` and save (this creates a `CNAME` file).
2. At your DNS provider, add records pointing to GitHub Pages:
   - Four `A` records for the apex domain → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record for `www` → `<username>.github.io`
3. Wait for DNS to propagate, then enable **Enforce HTTPS**.

## Notes

- Replace `og-image.png` (referenced in meta tags) with a 1200×630 share image for rich link previews.
- Respects `prefers-reduced-motion` — animations disable for users who opt out.
