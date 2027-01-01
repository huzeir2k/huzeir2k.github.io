# huzeir2k.github.io

Portfolio of Huzeir Kurpejovic, designed as a carbonless form set. Each page is one copy: Home is
white, About canary, Projects pink, Contact goldenrod. Built with Vue 3, Vite and GSAP.

## Run

```sh
npm install
npm run dev
```

`npm run build` writes the site to `dist`. `npm run preview` serves that build.

Pushing to `main` publishes the site: GitHub Actions builds it, checks that the pages other sites
link to are there, and deploys `dist` to GitHub Pages ([workflow](.github/workflows/deploy.yml)).
Pull requests are built but not deployed.

## Change the content

| What | Where |
| --- | --- |
| Projects, screenshots, skills checklist | `src/data/projects.js` |
| Page names, titles and descriptions | `src/data/pages.js` |
| Résumé | `resume/resume.html`. Print it to `public/huzeir-kurpejovic-resume.pdf` from Chrome |
| The HK logo, as vector points | `src/data/logo.js` |
| The drawn signature | `src/data/signature.js` |
| Paper and ink colours | top of `src/styles.css` |
| Animations shared by all pages | `src/motion.js` |

The build writes an HTML file for each page, so direct links and refreshes work on GitHub Pages.

`public/demos/groupsplit` is a web build of the GroupSplit app. To update it, set
`expo.experiments.baseUrl` to `/demos/groupsplit` in that app's `app.json`, run
`npx expo export --platform web`, and copy its `dist` here. The workflow deploys every file in
`dist`, including the demo's `_expo` folder.

Keep `public/east-star-g1/privacy-policy.html` where it is. It is the privacy policy of the
East Star Android app.
