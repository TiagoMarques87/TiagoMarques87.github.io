![Github](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white) ![Github Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white) ![Markdown](https://img.shields.io/badge/markdown-%23000000.svg?style=for-the-badge&logo=markdown&logoColor=white) ![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![NPM](https://img.shields.io/badge/NPM-%23CB3837.svg?style=for-the-badge&logo=npm&logoColor=white)

[![deploy](https://github.com/TiagoMarques87/TiagoMarques87.github.io/actions/workflows/deploy.yml/badge.svg?branch=master)](https://github.com/TiagoMarques87/TiagoMarques87.github.io//actions/workflows/deploy.yml)

# Personal SRE Knowledge Hub

A documentation-style personal website starter built with VitePress and designed to deploy to GitHub Pages.

## Requirements

- Node.js 20 or newer
- npm
- A GitHub account

## Run locally

```bash
npm install
npm run docs:dev
```

Open the local URL printed by VitePress (usually http://localhost:5173).

## Build and preview

```bash
npm run docs:build
npm run docs:preview
```

## Publish with GitHub Pages

1. Create a **public** GitHub repository named exactly `GITHUB_USERNAME.github.io`.
2. Replace `GITHUB_USERNAME` in `docs/.vitepress/config.mts` and in this README where applicable.
3. Keep `base: '/'` in the VitePress config for this special repository name.
4. Push this project to the repository's `master` branch.
5. In GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
6. The workflow at `.github/workflows/deploy.yml` will build and deploy the site after each push to `master`.
7. Once deployment completes, visit `https://GITHUB_USERNAME.github.io`.

### If you use a normal repository instead

If your repository is named `my-website` rather than `GITHUB_USERNAME.github.io`, set:

```ts
base: '/my-website/'
```

Your site URL will be `https://GITHUB_USERNAME.github.io/my-website/`.

## Customize the content

Start with these files:

- `docs/index.md` - homepage
- `docs/about.md` - introduction
- `docs/experience.md` - career history
- `docs/projects/` - project write-ups
- `docs/knowledge/` - technical notes

Search for `TODO` and replace the example text, links, and dates before publishing. Do not publish confidential employer information, internal architecture, credentials, private URLs, or non-public project details.

## Suggested workflow

1. Edit Markdown files in `docs/`.
2. Preview locally with `npm run docs:dev`.
3. Commit and push to `master`.
4. GitHub Actions deploys the updated static site.
