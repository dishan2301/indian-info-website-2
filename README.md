# Indian Infotech Website

Website for Indian Infotech, featuring workforce and access-control solutions, industry pages, product information, resources, and enquiry flows.

## Requirements

- Node.js 22.13 or newer
- npm

## Getting started

Install dependencies:

```bash
npm ci
```

Start the local development server on port 3001:

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Available commands

```bash
npm run dev             # Start the development server
npm run build           # Create a production build
npm run start           # Serve the production build
npm run lint            # Check TypeScript
npm test                # Run the unit and source-level QA suite
npm run check           # TypeScript, unit tests, and production build
npm run check:security  # Run security tests
```

## Project structure

- `app/` - Pages, layouts, metadata, and route handlers
- `components/` - Reusable UI and product components
- `public/` - Static images and other public assets
- `lib/` - Shared utilities and security helpers
- `tests/` - Unit, source-level, security, SEO, and readiness checks

## Production build

Use `website/` as the deployment root. Keep `app/`, `components/`, `lib/`,
`public/`, `proxy.ts`, the Next.js and TypeScript configuration, `package.json`,
`package-lock.json`, and `vercel.json`. Configure environment values using
`.env.example`; do not upload local environment files.

The attendance automation page reads HTML and CSS from `public/easytime/`
at runtime, so that directory is required. The separate `studio/` project
is the CMS editor and is maintained independently.

Run the checks and build before deployment:

```bash
npm ci
npm run lint
npm test
npm run build
```

Browser layout audits in `tests/` require a running server on port 3001 and a
local Chromium installation. Start the production build with `npm run start`,
then run the relevant `*.browser.mjs` or `*-audit.mjs` script with
`AUDIT_BASE_URL=http://localhost:3001`.

## License

This project is private and maintained for Indian Infotech.
