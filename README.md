# Insight Buzz website

Responsive Next.js 16 / React 19 company homepage. Uses the existing TypeScript and Tailwind setup, with custom responsive CSS and no added runtime dependencies.

## Run

```sh
npm run dev
npm run lint
npm run build
npm run start
```

## Content and assets

- `lib/site.ts`: reusable company information, navigation, policies, solutions, products, partners and statistics.
- `app/page.tsx`: server-rendered homepage content.
- `components/`: intro, responsive navigation, product status dialog and footer.
- `public/media/` and `public/partners/`: optimized browser assets. Source assets remain untouched in their supplied folders.
- `docs/content-sources.md`: research, verified destinations, source discrepancies and integration boundaries.
- `docs/verification.md`: completed checks and remaining verification limits.

The intro uses sessionStorage to run once per browser-tab session. Open a fresh tab session to see it again. Escape and Skip intro dismiss it immediately; navigation and refresh in the same tab do not replay it. The page's complete content is prerendered and remains available without JavaScript.

Contact and demo actions use email/phone. EnterpriseAI shows an in-development dialog. BuzzConnect and BuzzServe open the supplied external destinations. Policies remain on the existing domain; retain those pages when changing production hosting.
