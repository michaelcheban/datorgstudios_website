# Datorg Studios Website

Static-first official website for Datorg Studios, built with Astro 7 and TypeScript. Public pages are pre-rendered, have no database dependency, and work without JavaScript (search suggestions and the mobile menu are progressive enhancements). There are no decorative animations or external font requests.

## Requirements

- Node.js 22.23.4+ (Astro 7)
- npm
- GitHub repository and OAuth backend if a browser-based CMS is configured later

## Local development

```powershell
npm install
npm run dev
```

## Content management

Products, documentation records, and published announcements are maintained in `src/content/products.ts`. The product array is the authoritative structured catalog; adding a product requires a corresponding page route (Gather and Shift are explicit routes). Empty news and docs are intentional until verified content is supplied.

The `/admin` page reports that browser-based content management is **not connected yet**. Before enabling a CMS, an owner must choose a maintained editor, configure administrator-only authentication, connect the actual source repository, and implement and verify a collection adapter for the structured content files. Until that work is complete, edit content in Git and deploy through the normal review process.

## Search

`src/pages/search-index.json.ts` generates a public-content index at build time. The full `/search?q=...` page and navigation dialog use real content from the structured data. No remote search or third-party index is required.

## Contact and security reporting

The contact form remains disabled because no support inbox or form delivery provider was supplied. Do not enable it until server-side validation, spam controls, delivery credentials in environment variables, and success/error handling have been implemented and verified. The security page explains responsible disclosure but does not invent a reporting email.

## Build and preview

```powershell
npm run build
npm run preview
```

The production build creates `dist/`. The sitemap uses `https://datorgstudios.com`; update `site` in `astro.config.mjs` if the production canonical domain changes.

## Deployment

For Cloudflare Pages, connect the Git repository and set:

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: 22.23.4 or later

`public/_headers` contains common security response headers. Validate the host's header syntax and confirm HTTPS before launch. DNS, the `support.datorgstudios.com` support subdomain, domain ownership, and GitHub OAuth are not configured. The static support routes live under `/support` and may be mapped to the support subdomain by host routing later.

Do not deploy publicly until the owner reviews the legal drafts, supplies the official company logo and product assets, verifies contact details and domain ownership, and configures required integrations.

## Adding a product

1. Add confirmed product metadata to `products` in `src/content/products.ts`.
2. Add a product page and availability/docs routes under `src/pages/` following Gather or Shift.
3. Add product support content and verified documentation.
4. Include only confirmed product status, platform, download, and feature data.
5. Run `npm run build` and review generated links.

## Current configuration still needed

- Official Datorg Studios logo and approved product icons/screenshots.
- GitHub repository, administrator authentication, and CMS content adapter/workflow.
- Support delivery address/provider and security contact.
- Legal owner review and verified privacy/business details.
- Domain/DNS setup, hosting account, and production owner review.
- Actual product release information, URLs, supported formats, and documentation as available.

## Notes

The privacy policy and terms are drafts. This website does not implement a CMS authentication service, form submission backend, analytics, user accounts, or product download hosting. Do not represent those features as active until configured and validated.

datorgstudios.com is currently offline. To view the website, go to https://datorgstudios-website.pages.dev/
