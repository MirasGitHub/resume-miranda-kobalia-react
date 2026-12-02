# Miranda Kobalia — Resume

A simple React + Vite version of my resume, in English and Georgian.

## Run locally

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).
Add `#ka` to the URL, or click **ქა**, for the Georgian version.

## Edit the content

All text is in `src/data/content.js` (`en` and `ka`).
The photo is `src/assets/images/miranda.jpeg`. Styles are in `src/styles/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com/new, import the repository. Vercel detects Vite automatically
   (build command `npm run build`, output folder `dist`).
3. Click **Deploy**.
