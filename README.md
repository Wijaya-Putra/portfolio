# Portfolio

The portfolio website of I Gede Putra Wijaya: UI/UX design, AI engineering and graphic design. The site is in English and Japanese.

Built with Next.js, React, TypeScript, Tailwind CSS and Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

`npm run build` makes the production build. `npm run lint` checks the code.

## Change the content

| What | Where |
| --- | --- |
| Home page text, skills and experience | `src/content/home.ts` |
| Projects and their image descriptions | `src/content/projects.ts` |
| Labels on the project pages | `src/content/case.ts` |
| Images | `src/images` |
| Browser icon and link preview image | `src/app` |

Every text has an English and a Japanese version. An empty text field hides its element on the page.

`docs/SPEC.md` lists what the project pages still need.
