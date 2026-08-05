# form-dashboard

Treningsdashboard for Roger — form (CTL/ATL/TSB) og treningsplan for de neste to ukene, generert fra Strava-data.

Statisk nettside, ingen build-steg. Tre filer:
- `index.html`
- `plan.js` — dagene i uke 5 og 6
- `chart.js` — formgrafen (Chart.js)

## Publisere på GitHub Pages

1. Opprett et nytt repo på github.com, f.eks. `form-dashboard`.
2. Last opp de tre filene (`index.html`, `plan.js`, `chart.js`) til repoet — enten via "Add file → Upload files" i nettleseren, eller via terminal:

   ```bash
   git init
   git add index.html plan.js chart.js README.md
   git commit -m "Form-dashboard"
   git branch -M main
   git remote add origin https://github.com/<brukernavn>/form-dashboard.git
   git push -u origin main
   ```

3. Gå til repoets **Settings → Pages**.
4. Under "Build and deployment", velg **Source: Deploy from a branch**, branch **main**, mappe **/ (root)**.
5. Lagre. Siden blir tilgjengelig på `https://<brukernavn>.github.io/form-dashboard/` etter ca. ett minutt.

## Oppdatere planen

Rediger `week5`/`week6`-listene i `plan.js` — hvert objekt har `date`, `title`, `desc`, `zone` (`rec`/`end`/`tem`/`ss`/`thr`/`vo2`) og `status` (`done`/`today`/`plan`).

For å oppdatere formgrafen, bytt ut `load`/`ctl`/`atl`-tallene i `chart.js` med ferske tall fra Strava.
