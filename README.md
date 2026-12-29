# chaoyi-zhu.com

Personal website and engineering/research portfolio for Chaoyi Zhu, built with Jekyll and hosted on GitHub Pages (originally based on [AcademicPages](https://github.com/academicpages/academicpages.github.io) / [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/)).

## Local Development

```bash
./scripts/dev.sh
```

The helper script installs missing gems with Bundler and starts Jekyll with LiveReload at `http://127.0.0.1:4000`.

To run a production-equivalent static build locally:

```bash
bundle exec jekyll build
```

## Site Structure

- `_config.yml`: Site-wide settings, author metadata, SEO/OpenGraph defaults, and build exclusions.
- `_data/navigation.yml`: Top navigation bar links.
- `_data/selected_work.yml`: Shared data for the **Selected Work** section rendered on the homepage and CV via `_includes/selected-work.html`.
- `_pages/`: Top-level pages (`about.md` for `/`, `research.html`, `publications.md`, `talks.html`, `teaching.html`, `cv.md`, `sitemap.md`, `404.md`).
- `_research/`, `_talks/`, `_teaching/`: Jekyll collections for research topics, conference talks/posters, and teaching history.
- `files/`: Downloadable talk slides and posters.
- `images/`: Profile photo, organization logos, local brand icons, favicon, and research figures.
