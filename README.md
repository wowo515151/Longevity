# Longevity Science Ranker

An interactive educational directory and routine tracker exploring 50 popular longevity and healthspan concepts across cardiovascular health, strength, nutrition, sleep, diagnostics, pharmacology/supplements, lifestyle, and social well-being.

Literature reviewed **December 2026**.

## Live Site (GitHub Pages)

**[Open Longevity Science Ranker on GitHub Pages](https://<your-github-username>.github.io/<repository-name>/)**

> Replace `<your-github-username>` and `<repository-name>` above with your GitHub username and repository name after pushing and enabling GitHub Pages.

## ⚠️ Medical & Educational Disclaimer

**This project is strictly for educational and informational purposes only and does NOT constitute qualified medical advice, diagnosis, treatment, or professional healthcare counseling.**

- This application and its content have **not** been authored, reviewed, verified, or endorsed by a licensed physician, accredited medical institution, or qualified healthcare practitioner.
- Information summarized here reflects publicly available scientific literature and guidelines as of **December 2026** and may become outdated, incomplete, or inapplicable to your individual health situation.
- Do **not** disregard professional medical advice or delay seeking it because of anything in this repository or web app.
- Always consult a qualified physician or licensed healthcare provider before starting, stopping, or changing any medication, supplement, screening test, diet, or exercise program.
- Use of this application and its contents is solely at your own risk. The authors and contributors assume no liability for any actions taken based on this information.

## Features

- **50 Ranked Concepts**: Searchable and filterable across 8 pillars, intervention type (Medical / Non-Medical), evidence grade (Levels A–C), and difficulty.
- **Evidence & Guidelines**: Summaries covering major clinical studies and updated 2024–2026 clinical guidelines and regulatory milestones.
- **Routine Builder**: Select concepts to build a personal educational list with dynamic pillar count, target biomarkers, cumulative concept score, and print export.
- **Side-by-Side Comparison**: Compare up to 3 concepts at once in a comparison matrix.

## Local Development

```bash
npm install
npm run dev
```

To type-check and build for production:

```bash
npm run lint
npm run build
```

## Deploying to GitHub Pages

This repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically builds and deploys the app to GitHub Pages whenever changes are pushed to `main`.

1. Push this repository to GitHub.
2. In your repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Trigger or wait for the **Deploy to GitHub Pages** workflow in the **Actions** tab to finish.
5. Update the placeholder URL in the **Live Site (GitHub Pages)** section above with your published GitHub Pages URL.

## License

This project is licensed under the [MIT License](LICENSE).
