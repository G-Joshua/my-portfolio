# Joshua Backend Portfolio

Premium animated portfolio for Joshua, a Backend Engineer.

The Projects section is connected to GitHub user `G-Joshua` and fetches public repositories from:

```text
https://api.github.com/users/G-Joshua/repos?per_page=100&sort=updated
```

## Run the Next.js App

```powershell
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Static Preview

If npm registry access is unavailable, open `preview.html` directly in a browser. It uses the same copied Visily assets from `public/visily`.

## Notes

- The Next.js implementation lives in `src/app/page.tsx`.
- Portfolio data is centralized in `src/lib/portfolio-data.ts`.
- Shared styling, animations, and responsive behavior live in `src/app/globals.css`.
