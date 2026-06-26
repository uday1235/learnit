# NEET Physics — Concept Compendium (Web)

The full NEET-UG Physics syllabus as a Next.js site: 19 units + reference pages,
~190 practice problems, worked examples, formula sheet, and inline SVG figures
(Carnot cycle, Kirchhoff, transformer, Wheatstone, p–n junction, energy bands,
photoelectric I–V, and more). Content is stored in **Postgres** and served via
**Prisma**.

## Stack
- **Next.js 14** (App Router, React Server Components)
- **Prisma ORM** + **PostgreSQL** (Neon recommended for Vercel)
- **Tailwind CSS** for the shell; an editorial navy/gold theme for content
- Deploys to **Vercel**

## Local setup
```bash
npm install
cp .env.example .env            # paste your Postgres URL into DATABASE_URL
npx prisma db push              # create the tables
npm run db:seed                 # load all content from data/units.json
npm run dev                     # http://localhost:3000
```

## Deploy to Vercel + Neon
1. **Create a Postgres DB** on [Neon](https://neon.tech) (free tier is fine) and copy the
   pooled connection string.
2. **Push this repo** to GitHub (already wired to `learnit`):
   ```bash
   git push -u origin main
   ```
3. On **Vercel** → *New Project* → import the `learnit` repo.
4. Add env vars in Vercel (Project → Settings → Environment Variables):
   - `DATABASE_URL` = your Neon **pooled** URL (`...-pooler...?sslmode=require`)
   - `DIRECT_URL` = your Neon **direct** URL (optional, for migrations)
5. Deploy. The build runs `prisma generate && next build`.
6. **Seed the production DB once** (from your machine, with the Neon URL in `.env`):
   ```bash
   npx prisma db push
   npm run db:seed
   ```

That's it — the site reads everything from Postgres.

## Data model
```
Unit (slug, label, title, eyebrow, group, order, contentHtml)
  └─ Problem (order, question, answer)
```
`contentHtml` is pre-rendered HTML (sections, tables, formula boxes, callouts,
worked examples, and inline SVG figures). Problems are stored separately and
rendered by an interactive client component with reveal-on-click answers.

## Regenerating content
The dataset in `data/units.json` is generated from the source compendium
pipeline (Python → HTML → parsed to JSON). To refresh content, re-run the
exporter that produced `units.json`, then `npm run db:seed`.

## Project structure
```
prisma/schema.prisma     Unit + Problem models
prisma/seed.ts           seeds Postgres from data/units.json
data/units.json          all content (23 sections, 192 problems)
src/app/page.tsx         home (searchable unit grid)
src/app/n/[slug]/page.tsx unit page (content + sidebar + problems)
src/components/          Nav, UnitBrowser (search), ProblemList (reveal)
src/lib/prisma.ts        Prisma singleton
src/lib/data.ts          queries
src/app/globals.css      editorial navy/gold content theme
```

## Scripts
| command | what it does |
|---|---|
| `npm run dev` | local dev server |
| `npm run build` | `prisma generate && next build` |
| `npm run db:push` | create/update tables from the schema |
| `npm run db:seed` | load content into Postgres |
