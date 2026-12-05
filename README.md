# Zhiming Sun — Academic Pages

Personal academic website built from the official [Academic Pages template](https://github.com/academicpages/academicpages.github.io), downloaded on 2026-12-05. The original Jekyll layouts, styles, responsive navigation, and theme switcher are retained. The MIT license and template attribution are preserved.

## Profile

- Name: Zhiming Sun
- Affiliation: AutoNavi (Alibaba Group)
- Location: Beijing, China
- Research interest: Embodied Intelligence
- Email: mingming.szm@autonavi.com
- GitHub: https://github.com/szm88

English homepage: `_pages/about.md`. Chinese homepage: `_pages/zh.md`.

The `ZS` avatar is a neutral initials graphic. No portrait, publication, degree, award, or employment date has been invented. Template demonstration content and unrelated maintenance workflows have been removed.

## Publish to GitHub Pages

1. Use a public repository named `szm88.github.io` owned by `szm88`. If it already contains a website, review the existing contents before replacing anything.
2. Upload the contents of this source package to the repository root, including `.github/workflows/jekyll.yml`, `_config.yml`, and the template folders. Do not upload `node_modules`, local caches, or `_site`.
3. Open **Settings → Pages → Build and deployment → Source**, and select **GitHub Actions**.
4. Push to `main` or `master`, or run the **Deploy Zhiming Sun's Academic Pages site** workflow manually.
5. Wait for the workflow to succeed. Open the resulting URL in a private browser window and confirm that the name, affiliation, and complete email address are visible without logging in.

The intended address is `https://szm88.github.io/`. Its presence in configuration does not mean that publication has completed.

If you use a different account or a project repository, update `url`, `baseurl`, and `repository` in `_config.yml`. The workflow reads the Pages base path at build time.

## Local build

Requirements: Ruby 3.3 or newer and a supported Node.js release.

```sh
bundle install
npm ci --ignore-scripts --no-audit --no-fund
npm run build:js
bundle exec jekyll build
```

The generated site is in `_site`. For a local browser preview, run:

```sh
bundle exec jekyll serve --host 127.0.0.1
```

To add a real profile photo, place it in `images/` and update `author.avatar` in `_config.yml`. Update the Markdown pages for future research details and publications.
