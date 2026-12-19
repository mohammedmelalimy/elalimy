# Mohammed Elalimy — Software Engineering Portfolio

Next.js App Router, TypeScript, Tailwind CSS 4, GSAP and Motion. The current project preserves the dark/cyan visual identity, light theme and original motion system.

## Run locally

1. Install the project's existing pinned dependencies: `pnpm install --frozen-lockfile`.
2. Copy `.env.example` to `.env.local` and set the existing Web3Forms access key if you want to enable contact submissions. The email, LinkedIn and WhatsApp links work without the key. Keep your real environment file out of source control.
3. `pnpm dev`
4. Production: `pnpm build` then `pnpm start`.

## Routes

- `/` — introduction, engineering projects and selected client work.
- `/projects` — StockFlow, Courses Management Platform and Moshtari.
- `/projects/stockflow` — architecture, authentication implementation and roadmap.
- `/work` — four detailed client projects, three additional client links.
- `/about` — experience, training, tools, education and languages.
- `/contact` — existing Web3Forms integration and direct contact options.

## Content updates

- Project links and descriptions: `lib/portfolio.ts`.
- Client screenshots: `public/projects/` (original supplied assets).
- Resume: `public/mohamedelalimy.pdf` (updated to the reviewed one-page CV).
- About content: `components/about/about-page-content.tsx`.
- SEO: page metadata, `app/sitemap.ts`, `app/robots.ts`, Person structured data.

StockFlow's deployed authentication is explicitly separated from planned inventory/tenant-level authorization. The architecture graphic is explanatory, not a screenshot of the application. The portfolio does not represent unconfirmed project features or private client artifacts.

## Deployment

Replace the source in your existing repository (keep your existing Vercel project and environment settings), then deploy as usual. No deployment or changes to external repositories are performed by this ZIP. If starting a fresh deployment, restore the environment variable above. Confirm live external demo links and contact delivery before publishing.
