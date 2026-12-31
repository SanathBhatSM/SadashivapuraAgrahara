# Sadashivapura Agrahara — Digital Heritage Archive

A living documentation repository and static website for **Sadashivapura Agrahara** (*ಸದಾಶಿವಪುರ ಅಗ್ರಹಾರ*), near **Araga** in **Thirthahalli taluk, Shivamogga district, Karnataka**.

This project serves two purposes at once:

1. **A permanent archival document** — plain Markdown dossiers, verified online primary/secondary sources, an inscription (*shilashasana*) log, and field notes stored cleanly in Git.
2. **A GitHub Pages-ready website** — a fast, zero-build editorial main page (`index.html`) designed with portable relative paths so it can run on GitHub Pages today and move to any custom domain or host later with minimal effort.

---

## Repository Structure

```text
SadashivapuraAgrahara/
├── index.html                           # Main website page (Sadashivapura Agrahara)
├── styles.css                           # Editorial archive design system (Vanilla CSS)
├── script.js                            # Source filtering, copyable citations, mobile nav
├── .nojekyll                            # Serves static files directly on GitHub Pages
├── assets/
│   └── images/
│       └── hero-malnad-archive.jpg      # Editorial illustration (replace/pair with field photos)
├── docs/
│   ├── sadashivapura-agrahara.md        # Main historical dossier & open questions
│   ├── sources-and-references.md        # Verified online primary & secondary sources
│   ├── inscriptions-log.md              # Shilashasana catalog & field photography guide
│   └── field-notes-and-travel-updates.md# Travel updates & observation log
├── blogs/
│   └── README.md                        # Long-form travelogues and historical essays
└── places/
    └── README.md                        # Future places to expand under the same domain
```

---

## Research Integrity Note

This archive strictly separates:

- **Verified online records** (published books, *Epigraphia Carnatica*, gazetteers, peer-reviewed papers, news reports, and encyclopedias).
- **Local traditions & oral history** (temples associated with Keladi Shivappa Nayaka in Sadashivapura Agrahara, local stone inscriptions not yet transcribed online), marked clearly as *awaiting field verification*.
- **Place disambiguation:** Most online results for *"Sadashivapura"* in Shivamogga refer to **Sadashivapura village in Shikarpur taluk** (Census 2011 village code `607766`), which is a **different** village from Sadashivapura Agrahara near Araga in Thirthahalli taluk.

---

## Enabling GitHub Pages (Whenever You're Ready)

1. Go to **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your site will be live at `https://sanathbhatsm.github.io/SadashivapuraAgrahara/`.

### Moving to a Custom Domain Later

- Keep your domain at your registrar (e.g. Cloudflare, Porkbun, Namecheap) and add the `A`/`CNAME` DNS records pointing to GitHub Pages.
- Enter your custom domain under **Settings → Pages → Custom domain** (which creates a `CNAME` file).
- Because all links and assets use **relative paths**, nothing in the HTML/CSS/JS needs to be rewritten—and switching to another host (Cloudflare Pages, Netlify, Vercel) later only requires connecting this same repo and updating DNS.

---

## Contributing & Next Field Steps

- Capture high-resolution photos of the village temples and any stone inscriptions (*shilashasanas*) in slanted morning or late-afternoon sunlight.
- Log each stone inside [`docs/inscriptions-log.md`](docs/inscriptions-log.md) and update its decipherment status as epigraphists confirm readings.
- Add travel updates and seasonal notes inside [`docs/field-notes-and-travel-updates.md`](docs/field-notes-and-travel-updates.md).