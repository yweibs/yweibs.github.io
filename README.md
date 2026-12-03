# Yuhan Wei's Personal Website

Personal website for Yuhan Wei, a Computer Science undergraduate at HKUST.

- **Repository:** <https://github.com/yweibs/yweibs.github.io>
- **Website address:** <https://yweibs.github.io/>
- **Contact:** <yhcloud2026@163.com>

The website content is based on the CV included in this project. It covers education, research, professional experience, selected awards, activities, and skills.

## Files

| File | Purpose |
| --- | --- |
| `index.md` | English homepage content. |
| `_config.yml` | GitHub Pages settings and the Minimal Jekyll theme. |
| `CV.pdf` | Local reference for the homepage content; excluded from the generated website. |
| `README.md` | Repository documentation; excluded from the generated website. |

## Publish through the GitHub website

1. Open <https://github.com/yweibs/yweibs.github.io/tree/main>.
2. Choose **Add file → Upload files**.
3. Upload `index.md`, `_config.yml`, and this `README.md` directly to the repository root. Do not upload a containing folder. `CV.pdf` is a local reference and does not need to be uploaded. Review any existing files before replacing them.
4. Commit the changes to `main`.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/ (root)**, then click **Save**.
8. Once deployment succeeds, open <https://yweibs.github.io/>. The deployment result is also available in the repository's **Actions** tab.

GitHub Pages builds the Markdown and theme automatically; no local build is required for this workflow. The files have been prepared locally; publication still requires uploading them and enabling Pages.

## Update the website

- Edit `index.md` to update the homepage.
- Edit `_config.yml` to change the title, description, or theme.
- Commit changes to `main` to trigger another deployment.

The homepage currently uses the contact information and experience details in `CV.pdf`. Publication and project links can be added when their exact URLs are available.

## Official documentation

- [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart)
- [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
