# Ania Adil — personal academic website

A single-page static site (`index.html` + `assets/profile.jpg`), ready for GitHub Pages. No build step.

## Publish on GitHub Pages

1. Sign in to GitHub and create a new **public** repository named exactly `<your-username>.github.io`.
2. On the empty repo page, click **uploading an existing file**, drag in `index.html`, `README.md` and the `assets` folder, then **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io`.

## Editing

- Edit `index.html` directly on GitHub (pencil icon) — each commit redeploys the site.
- Add Google Scholar / ORCID / LinkedIn buttons: uncomment the block marked `Add your profiles here` near the top and fill in your links.
- Add a downloadable CV: upload the PDF as `assets/cv.pdf` and uncomment the "Download CV" button.
- Swap the photo by replacing `assets/profile.jpg`.
