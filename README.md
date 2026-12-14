# Farhan Mendhro, DevSecOps Engineer: Portfolio

A static portfolio built with React, TypeScript, Vite and Tailwind CSS. There is no backend, database or API.
`npm run build` produces plain files in `dist/` that any static host can serve.

## Run it locally

You need Node.js 20.19 or newer (`node -v`).

```bash
npm ci            # install the exact versions from package-lock.json
npm run dev       # development server with live reload (http://localhost:5173)
```

## Check it before you publish

```bash
npm run typecheck    # TypeScript errors
npm run lint         # code-quality errors
npm run build        # typecheck + production build into dist/
npm run preview      # serve dist/ locally to see the real production result
npm run audit:deps   # known vulnerabilities in dependencies
npm run check:links  # lists every link in portfolio.ts that is still empty
```

`npm run check:links` must print "All links are filled in." before the site goes live.

## Update your content (no HTML needed)

Everything you can edit is in **`src/data/portfolio.ts`**:

- `links`: GitHub, LinkedIn, email, resume and Credly. An empty `''` shows a dashed "pending" button instead of a broken link.
- `about`: the About Me text.
- `techStackGroups`: tools split into `Active Tech Stack` and `Currently Developing`; each item has a name + brand-coloured icon file from `public/icons/`.
- `awsEducate.badges`: the earned AWS Educate badges.
- `plannedCertifications`: certifications you are working toward. Move one into an "earned" list only after you pass it.
- `projects`: title, description, tags and `repoUrl` (the project's own GitHub repository). When a real repository URL is added, the entire card becomes clickable; empty URLs do not show fake pending links.

Other places:

- **Resume PDF:** put the file in `public/` (for example `public/resume.pdf`) and set `resume: '/resume.pdf'`. Until then, the Resume button displays a short coming-soon message.
- **New technology logo:** add an authentic brand-coloured SVG to `public/icons/` (Simple Icons, https://simpleicons.org, is a good source) and reference its file name. On red hover, the logo is rendered white for contrast. Keep brand colours in the normal state.
- **Colors and fonts:** the `@theme` block at the top of `src/styles/index.css`.

## Folder structure

```text
public/        files copied as-is: fonts/, icons/, favicon, robots.txt, _headers
src/data/      portfolio.ts (all your content)
src/components/ Navbar, Hero, About, TechStack, Certifications, Projects, Footer (+ small helpers)
src/styles/    index.css (design tokens, animations)
scripts/       check-links.mjs (pre-launch check)
```

## Security headers

`public/_headers` holds a strict Content-Security-Policy and other headers. Cloudflare and Netlify read this file
automatically. On any other host, set the same headers in that host's settings. The policy allows only files from
the site itself (no external scripts, fonts or images), so do not add third-party scripts without updating it.

## Deploying

Build command: `npm run build`. Output directory: `dist`. Connect the host only after you approve the result.
