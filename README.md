This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# Image management

The article database is stored in `src/data/allPosts.json`. Image tooling uses the supported Bing Image Search API and never scrapes Bing search pages.

1. Copy `.env.example` to `.env` or export the variables in the deployment environment.
2. Set `BING_IMAGE_SEARCH_KEY` to a valid Azure Bing Image Search API key.
3. Run `python3 image_manager.py` for a non-destructive audit and CSV preview.
4. Review `image_reports/dry_run_preview.csv`.
5. Run `python3 image_manager.py --apply` only after reviewing the preview.
6. Use `python3 image_manager.py --check-broken --apply` to include broken-image validation in an assignment run.

Apply mode requires the API key, validates direct image responses, uses a 1200x675 minimum for Bing metadata, URL-normalizes existing assignments, and records every assignment in `image_usage.json`. Install optional perceptual-hash support with `python3 -m pip install -r requirements-images.txt`.
