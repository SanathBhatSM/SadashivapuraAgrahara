# Sadashivapura Agrahara — Digital Heritage Archive

A living documentation repository and static website for **Sadashivapura Agrahara** (*ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ*), near **Araga** in **Thirthahalli taluk, Shivamogga district, Karnataka**.

**Live Website:** [https://sanathbhatsm.github.io/SadashivapuraAgrahara/](https://sanathbhatsm.github.io/SadashivapuraAgrahara/)

This project serves two purposes at once:

1. **A permanent archival document** — plain Markdown dossiers, verified online primary/secondary sources, an inscription (*shilashasana*) log, and field notes stored cleanly in Git.
2. **A GitHub Pages website** — a fast, zero-build bilingual (**English / ಕನ್ನಡ**) site (`index.html` plus dedicated *shasana* pages under `shasanas/`) designed with portable relative paths so it can run on GitHub Pages today and move to any custom domain or host later with minimal effort.

---

## Repository Structure

```text
SadashivapuraAgrahara/
├── index.html                           # Main website page (Sadashivapura Agrahara)
├── styles.css                           # Editorial archive design system (Vanilla CSS)
├── script.js                            # Bilingual EN/KN switcher, filtering, citations
├── .nojekyll                            # Serves static files directly on GitHub Pages
├── robots.txt                           # Search engine crawler instructions
├── sitemap.xml                          # Sitemap for Google Search Console / Bing
├── shasanas/                            # Dedicated bilingual shasana pages (Tl. 5, 18, 19, 93)
│   ├── shasana.js
│   ├── tl-5.html
│   ├── tl-18.html
│   ├── tl-19.html
│   └── tl-93.html
├── assets/
│   └── images/
│       └── samba-sadashiva-watercolor.jpg # Watercolor painting of Sri Samba Sadashiva Devasthana
├── docs/
│   ├── sadashivapura-agrahara.md        # Main historical dossier & festival calendar
│   ├── sources-and-references.md        # Verified online primary & secondary sources
│   ├── inscriptions-log.md              # Decoded EC Vol. VIII shasana catalog
│   └── field-notes-and-travel-updates.md# Travel updates & observation log
├── blogs/
│   └── README.md                        # Long-form travelogues and historical essays
└── places/
    └── README.md                        # Future places to expand under the same domain
```

---

## Hosting & Custom Domain

The site is published via **GitHub Pages** from branch `main` (`/ (root)`) at:
**[https://sanathbhatsm.github.io/SadashivapuraAgrahara/](https://sanathbhatsm.github.io/SadashivapuraAgrahara/)**

### Moving to a Custom Domain Later

- Keep your domain at your registrar (e.g. Cloudflare, Porkbun, Namecheap) and add the `A`/`CNAME` DNS records pointing to GitHub Pages.
- Enter your custom domain under **Settings → Pages → Custom domain** (which creates a `CNAME` file).
- Because all in-page links and assets use **relative paths**, nothing in the layout/content needs to be rewritten—just replace `https://sanathbhatsm.github.io/SadashivapuraAgrahara/` in `robots.txt`, `sitemap.xml`, and the `<head>` canonical / Open Graph / JSON-LD tags with your new domain.

---

## Contributing & Next Field Steps

- Capture high-resolution photos of the village temples and any stone inscriptions (*shilashasanas*) in slanted morning or late-afternoon sunlight.
- Log each stone inside [`docs/inscriptions-log.md`](docs/inscriptions-log.md) and update its decipherment status as epigraphists confirm readings.
- Add travel updates and seasonal notes inside [`docs/field-notes-and-travel-updates.md`](docs/field-notes-and-travel-updates.md).