# Spec: case study content

## Goal

Each of the three projects has a complete case study page, in English and Japanese, with real images and no empty placeholder.

## Current state

- Pages exist at `/case/rep-plate`, `/case/jp-verb-quiz` and `/case/photo-framer`.
- One template (`src/components/case-study.tsx`) reads `src/content/projects.ts`.
- Text comes from the repos. Empty fields are hidden: key prompt, quote, lesson.
- Every image is a labelled placeholder (`Slot`).
- The home page has a portrait placeholder and a CV button with `href="#"`.

## Rules

1. Facts only. The owner supplies any prompt, quote, lesson or number that the repos do not show.
2. Every text field has an English and a Japanese version.
3. Rep & Plate has no GitHub link and no live link, because the repo is private.
4. A field with no data stays empty. The page hides it.
5. Images need alt text in both languages.

## Requirements

| # | Requirement | Needs from owner |
|---|-------------|------------------|
| R1 | Hero image and final-product image on each case page | 3 hero images, 3 final images |
| R2 | Process images on each case page (two per project) | 6 images with captions |
| R3 | Cover image on each home-page Work card | 3 cover images |
| R4 | Key prompt and response excerpt per project | 3 prompts and replies |
| R5 | Reflection quote and lesson per project | 3 quotes and lessons |
| R6 | Check every page in a browser, both languages, mobile and desktop | none |
| R7 | Home portrait and CV download link | 1 photo, 1 PDF |

## Out of scope

- New projects.
- A CMS.
- Changes to the visual design.

## Done when

- No `Slot` placeholder shows on a case page or a Work card.
- No bracketed `[text]` shows anywhere on the site.
- `npm run build` and `npx tsc --noEmit` pass.
