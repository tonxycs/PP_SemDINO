# SemDINO — Academic project page

A self-contained, responsive static research page based on the supplied Academic Project Page Template (Bulma foundation), with presentation and information architecture inspired by ChangeJEPA. No build step, backend, CDN, trackers or external JavaScript are required.

## Preview locally

Unzip the archive and open `index.html` in a modern browser. For a local web preview, run the following in the extracted directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Deploy to GitHub Pages

1. Upload the **contents** of this folder (not a nested folder) to the root of your project website repository or to a `docs/` directory.
2. In the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)` (or `/docs` if you used that folder), and Save.
3. Visit the GitHub Pages URL shown in Settings. All asset paths are relative, so the page also works at a repository subpath. Keep `.nojekyll`.
4. Optional: once the actual public URL is confirmed, add a canonical link and change `og:image` and `twitter:image` to the absolute deployed URL of `static/images/social_preview.png` for reliable social previews.

## Contents and editing

- `index.html`: research narrative, final authors/affiliations, abstract, native HTML tables, figure captions, resources, citation.
- `static/css/index.css`: site-specific visual design; `bulma.min.css` comes from the supplied template.
- `static/js/index.js`: metric explorer, keyboard-accessible gallery tabs, figure zoom, BibTeX copy, mobile menu.
- `static/js/results-data.js`: the same SCD/BCD numbers used by the comparison tables and explorer.
- `static/images/`: actual research figures from the supplied `Final_TGRS.zip`, PNG renderings of source PDF figures, favicon and social preview. Original transparent method images are displayed on white.
- `static/pdfs/`: original PDF qualitative and semantic-transition figures, not the private manuscript.
- `static/data/`: SCD/BCD, temporal swap, selected efficiency and mechanism CSVs, plus BibTeX.

If you update metrics, update both the corresponding HTML table and `results-data.js`/CSV. The displayed ranking is calculated from the source values; best scores are green and bold, second-best scores are underlined. Figures open at full resolution and include a separate original-PDF link where available.

## Source and release notes

- Research basis: `MainFinal.tex`, `SuppFinal.tex` and the corresponding figure assets inside the supplied `Final_TGRS.zip`. Numerical tables are drawn from those materials, with selected supplementary diagnostics. The page uses the revised manuscript's bounded scientific claims: reciprocal cross-attention is not unconditional time-reversal equivariance, and the diagnostic evidence does not establish substantial suppression of observation-induced discrepancies.
- Public code: https://github.com/tonxycs/SemDINO (the README links the preprint and data/weights resources).
- Public preprint: https://arxiv.org/abs/2606.09772. The repository citation matches the six supplied manuscript authors. The public preprint may differ in content from the revised material summarized here; the page does not state that TGRS has accepted or published the paper. The arXiv page itself could not be directly opened during verification; its link/identifier were corroborated via the official repository and indexed records.
- No review correspondence, private submission IDs, cover letter, marked manuscript, LaTeX paper sources, or reviewer files are distributed in this website. Before making the page public, confirm that all authors approve release of the revised figures and results, and update the publication link/status only when appropriate.
- Reference: https://buddhi19.github.io/ChangeJEPA/ (reviewed its online section structure and interactive-result presentation; design is an independent SemDINO adaptation, not a byte-for-byte clone).

## Acknowledgments and licensing

The supplied [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) acknowledges [Nerfies](https://nerfies.github.io/) and is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Website template adaptations are attributed under that license. Bulma is provided with its original CSS header and is MIT licensed. Research content and figures retain their respective rights; this website does not grant additional rights over the paper, third-party data, or research assets.

## Validation

The delivered page was checked for duplicate IDs, broken local paths, missing anchor targets, numeric table/CSV agreement and rank annotations. Its CSS, JS and image resources were rendered together in headless Chromium at widths of 1440, 768, 390 and 320 pixels; all 13 metric combinations, sort, gallery keyboard selection, modal zoom/reset/close, copy citation, mobile navigation and expandable analysis were tested. The sandbox blocks direct HTTP and file URL navigation, so rendering used an in-memory copy of the exact page resources rather than a live deployed URL. GitHub Pages deployment and external link availability beyond the verified repository and indexed preprint record are not guaranteed by this local test.
