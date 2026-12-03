# Machel Kassah — Personal Website

Professional portfolio for Machel Kassah, based in Accra, Ghana. Built with Astro as a static site and deployed to GitHub Pages.

## Development

```bash
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Node.js 22.12 or newer is required.

## Content and media

Public copy is maintained in `src/data/`. Only work approved for public disclosure should be added. Do not publish employer or client materials, operational details, personal data, or unapproved screenshots.

The site currently uses the supplied event photograph for its hero image. Add approved project screenshots under `public/images/projects/` and update `src/data/projects.ts`. Missing images are omitted from production output.

## Contact form

The static contact form uses Web3Forms. Its access key is visible in the public client code by design; restrict it to this site’s domain in the Web3Forms dashboard and enable the provider’s spam controls. Rotate the key if it has been abused.

## Deployment

Pushes to `master` run tests, build the site, and deploy it to GitHub Pages. `npm run build` writes static output to `dist/`.
