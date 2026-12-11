# SEO Principles and Checklist for Next.js

This guide translates the useful parts of Rank Math's SEO Analyzer and content checks into practices for this Next.js monorepo. It focuses on the Next.js App Router and separates actionable SEO work from plugin scoring heuristics.

## Core principles

1. **Serve people first.** Each indexable page should answer a real need with accurate, useful, original content. Do not publish thin, duplicated, or mass-generated pages just to target search terms.
2. **Make intended pages crawlable and indexable.** Correct metadata cannot compensate for a page blocked by authentication, `noindex`, robots rules, errors, or inaccessible client-only content.
3. **Give each page a distinct purpose and metadata.** Titles, descriptions, canonical URLs, and visible page content should describe the same page accurately.
4. **Build discoverable site structure.** Important pages should be reachable through descriptive links and sensible navigation. A sitemap supports discovery; it does not guarantee crawling or indexing.
5. **Use structured data honestly.** Add only schema that accurately describes visible page content and follows Google's rules. Valid schema does not guarantee a rich result.
6. **Measure and iterate.** Use Google Search Console and real-user performance data; do not treat a Rank Math-style score as a Google ranking score.

## Next.js implementation principles

- Use the **App Router Metadata API**: static `export const metadata: Metadata` for static routes and `generateMetadata()` for dynamic routes. Prefer these over manually maintaining duplicate `<title>` and description tags.
- Set a verified production `metadataBase` in the relevant public app's root layout. Use the canonical production origin for generated URLs; do not accidentally create canonical or Open Graph URLs from a preview hostname.
- In the root layout, define a concise title template, a meaningful default description, the site name, and default social metadata. Override these on individual pages where page-specific values are available.
- Use `app/robots.ts` and `app/sitemap.ts` (or equivalent metadata routes) for crawl policy and sitemap generation. Include only public, canonical, indexable URLs in the sitemap.
- Generate dynamic metadata from the same authoritative record used to render the page. Return `notFound()` for missing records rather than emitting generic metadata for a nonexistent page.
- Keep core page content and crawlable links available in server-rendered HTML where practical. Next.js can render server components; do not make search engines depend on client-side actions to discover the main content or route links.
- Add JSON-LD only where a supported schema type genuinely applies. Render it server-side and ensure every claim is also represented accurately in visible content.
- Treat user-generated URLs, query strings, and filters deliberately. Avoid generating an indexable URL for every arbitrary parameter combination.
- Keep metadata configuration in one consistent pattern per app. In this monorepo, public landing pages and public merchant/product pages are SEO candidates; admin, driver, merchant-management, account, checkout, and other private or transactional routes generally are not.

## Metadata fields: what to put

| Field | What to enter | Next.js location / notes |
|---|---|---|
| `title` | A unique, concise, accurate page title. Put the page's main subject first when it reads naturally; add the brand where useful. Avoid repeated keywords and boilerplate across every route. | `metadata.title` or the page's `generateMetadata()`. Use a root `title.template` for consistent branding. Google may rewrite or truncate the displayed title. |
| `description` | A unique, human-readable summary of this page and its useful differentiator. For a service page, explain the service and relevant location; for a merchant page, summarize that merchant; for an article, summarize its answer. | `metadata.description`. Google may generate the result snippet from page content instead. There is no guaranteed character-count target. |
| `metadataBase` | The canonical public origin for this app, such as `https://www.example.com`. | Set once in the root layout with Next.js `Metadata`. Use the actual domain for each independently deployed app. |
| `alternates.canonical` | The one preferred, absolute URL for this page, with consistent protocol, host, and trailing-slash policy. | Set using `metadata.alternates.canonical`. Canonicalize duplicates; do not point distinct useful pages at a generic homepage. Keep internal links and sitemap URLs consistent with it. |
| `robots` | `index, follow` for public pages intended in search; `noindex` for private, staging, duplicate utility, or otherwise excluded pages where appropriate. | Set `metadata.robots` per route or route group. Do not set `noindex` sitewide accidentally. A `robots.txt` disallow is not a substitute for `noindex`. |
| `openGraph.title` / `openGraph.description` | Accurate social-share copy. It can match the SEO title/description or use a natural social variant without misleading the user. | `metadata.openGraph`. Set page-specific values for important shareable routes. |
| `openGraph.images` | An absolute, publicly accessible, representative image with suitable dimensions and crop. | `metadata.openGraph.images`; use a real page/merchant image when available, otherwise a legitimate branded fallback. |
| `twitter.card` / `twitter.images` | `summary_large_image` when a suitable share image is available; otherwise use the appropriate simpler card. | `metadata.twitter`. Keep it consistent with the page's Open Graph metadata. |
| `applicationName` / `openGraph.siteName` | The correct user-facing product or brand name. | Root metadata for each app; avoid mixing brands across deployments. |
| `keywords` | Usually omit. If maintained for internal editorial workflow, do not expect the HTML meta-keywords tag to improve Google rankings. | Google's search documentation says it does not use the keywords meta tag. Rank Math's focus keyword is an editor-side analysis input, not a Google ranking field. |
| `authors` / publisher | Accurate author or organization details when relevant to the page. Link to real author/about information where appropriate. | `metadata.authors` and suitable schema. Do not fabricate author credentials or identities. |
| `category` / tags | Useful content classification for the application and its navigation. | Keep these as actual content taxonomy and page structure, not a list stuffed into metadata. |

### Example: static route metadata

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Service Areas | Example',
  description: 'Explore the locations served and check whether appointments are available in your area.',
  alternates: {
    canonical: '/service-areas',
  },
  openGraph: {
    title: 'Service Areas | Example',
    description: 'Explore the locations served and check whether appointments are available in your area.',
    type: 'website',
    images: ['/images/service-areas-og.jpg'],
  },
};
```

Set `metadataBase` in the app's root layout so relative canonical and image URLs resolve against the intended production origin. Replace the example content and URLs with verified project values.

### Example: dynamic route metadata

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const record = await getPublicRecordBySlug(slug);

  if (!record || !record.isPublished) {
    notFound();
  }

  const title = `${record.name} | Example`;
  const description = record.seoDescription || record.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `/directory/${record.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      images: record.socialImage ? [record.socialImage] : undefined,
    },
  };
}
```

Use the real public slug for the canonical path. Do not derive a public canonical from an internal database ID or a URL that contains tracking parameters.

## Content brief and publishing fields

Complete these fields before publishing a meaningful public page or article:

| Editorial field | What to record |
|---|---|
| Page purpose | The specific user task or question this page serves. |
| Intended audience | Who the page is for and what they already know. |
| Search intent | Informational, local/service discovery, comparison, or transaction—choose the closest user goal, not a Rank Math label for its own sake. |
| Primary topic | One clear subject. Use this to keep the page focused; do not force exact-match repetition. |
| Related questions/topics | Useful subtopics the page should answer naturally. Do not turn these into doorway pages. |
| Unique value/evidence | First-hand experience, accurate details, original information, sources, or functionality that makes this page worth visiting. |
| Location/service facts | Verified service locations, availability, hours, pricing, and contact details, if applicable. Never invent locations or claims for search coverage. |
| Author/reviewer | Real person or organization responsible, with relevant background where readers need it. |
| Update policy | What changes would make the page stale and who should review it. Do not change dates without meaningful updates. |
| Internal links | A few relevant, working links to related canonical pages, using descriptive anchor text. Link where helpful; there is no required count or ratio. |
| External sources | Reliable sources that support important claims. Add citations for usefulness and trust, not to pass a plugin check. |
| Images/media | Relevant, quality assets; descriptive alt text for informative images, empty alt for decorative images where appropriate. |
| SEO title | Unique title accurately describing this page. |
| Meta description | Unique summary that gives a useful reason to visit and matches the actual page. |
| Canonical URL | Preferred production URL for this page. |
| Indexing choice | Explicitly decide whether this route belongs in public search results. |
| Social image | Representative image with suitable crop and accessible absolute URL. |
| Structured data type | Applicable schema, or “none”; schema must match visible content and Google feature guidelines. |

## Sitewide and route-level checklist

### Crawl and index controls

- [ ] Production site is reachable over HTTPS and important routes return the intended HTTP status.
- [ ] Public routes are not behind authentication and do not have unintended `noindex`.
- [ ] Private, transactional, staging, and user-specific routes are intentionally excluded from indexing.
- [ ] `robots.txt` allows crawling of public pages and required rendering resources; it does not expose private content as a security mechanism.
- [ ] `robots.txt` does not block a page that relies on a `noindex` directive being crawled and seen.
- [ ] Each important page is linked through normal `<a href>` navigation or in-content links.
- [ ] `app/sitemap.ts` includes only published, canonical, indexable URLs; it does not include admin pages, preview URLs, or arbitrary query parameters.
- [ ] The sitemap URL is valid and submitted/monitored through Google Search Console where appropriate.
- [ ] Redirects, host variants (`www`/non-`www`), trailing slashes, and canonical URLs agree.
- [ ] Duplicate or near-duplicate routes have a deliberate strategy: consolidate, redirect, canonicalize, or keep distinct because they meet different needs.

### Page-level content and metadata

- [ ] Every indexable route has a unique, accurate title and page-specific summary.
- [ ] Visible page heading, title, description, canonical URL, and content all describe the same subject.
- [ ] Dynamic metadata comes from the same published data as the page itself.
- [ ] Missing, unpublished, or invalid records return a real not-found response and are not listed in the sitemap.
- [ ] Content has a useful main heading and organized sections; headings aid scanning, not keyword stuffing.
- [ ] Main content is substantive enough for the page's purpose, fact-checked, readable, and not copied or spun.
- [ ] Focus phrases and synonyms are used naturally. Remove wording that exists only to hit a density target.
- [ ] Internal links use descriptive text and point to canonical, live routes.
- [ ] Images are relevant, optimized, accessible, and have context-appropriate alt text.
- [ ] Open Graph/Twitter preview metadata is appropriate for important shareable pages.
- [ ] Schema, if present, accurately represents information visible on the page and passes the relevant validation.

### UX, performance, and quality

- [ ] Page works on small screens; main content is not obscured by ads, dialogs, or sticky UI.
- [ ] Important content and links are present in rendered HTML and do not require a click to be discoverable.
- [ ] Images, fonts, and scripts are sized and loaded appropriately; avoid performance optimizations that break the page.
- [ ] Measure Core Web Vitals using field data where available. Google's current good thresholds are LCP <= 2.5 seconds, INP < 200 ms, and CLS < 0.1 at the 75th percentile.
- [ ] Site uses HTTPS, receives security updates, and has no hacked content or unsafe redirects.
- [ ] Any SEO-affecting change is tested on representative static and dynamic routes before release.

## Rank Math-style checks to treat as heuristics, not rules

Do **not** make a page worse merely to earn a green check for any of the following:

- Fixed word count or “longer is better.” Google says there is no preferred word count; write enough to serve the purpose.
- Exact keyword-density percentages or repeating a focus phrase in every heading.
- A mandatory keyword in every URL, or changing established URLs just to add one. Prefer stable, descriptive URLs and redirect correctly if a URL must change.
- A fixed meta-title or description character count. Google truncates based on context and can rewrite title links or snippets.
- Minimum internal links, a fixed internal/external link ratio, or an external link on every page.
- Numbers, “power words,” or emotional language in every title. Avoid clickbait and keep promises accurate.
- A required H2 on every page, a specific heading count, or headings added purely for SEO.
- Schema on every route, or a claim that schema guarantees enhanced search results.
- Perfect plugin SEO score. Use checks to find real problems, then prioritize user value and technical correctness.

## How to measure results

1. Verify ownership of each public production domain in Google Search Console.
2. Use URL Inspection to test representative static and dynamic pages, review rendered content, and request recrawling after significant changes when appropriate.
3. Monitor index coverage, sitemap processing, security issues, and structured-data reports.
4. Review Search performance by query and page: impressions, clicks, click-through rate, and average position. Compare meaningful periods and account for seasonality.
5. Investigate traffic changes and fix the underlying content, indexing, rendering, or availability issue before making broad changes.
6. Reassess after enough time for crawling and reprocessing; a metadata or content change does not guarantee a ranking change.

## Applying this to this repository

- The repo uses **Next.js 16 App Router** across multiple apps. Apply metadata and crawl settings per app and route group, not globally without checking whether the app is public.
- Public-facing candidates include `apps/web-landing` and selected public customer-facing routes in `apps/web`. Dynamic merchant and product pages should use their published public data, stable slugs, route-specific metadata, and appropriate canonical URLs.
- Authentication, admin, driver, merchant operations, checkout, order history, and other user-specific routes should generally not be discoverable in public search. Ensure this matches actual access behavior and don't rely on `robots.txt` to protect private data.
- The repo already contains an SEO helper at `apps/web/src/server/utils/seo-utils.ts` and page-level metadata in some routes. When implementing this guide, check that helper's output against Next.js `Metadata` types and Google guidance; a `keywords` meta tag is not a Google ranking input.
- Each independently deployed app must use its own correct production canonical origin and brand. Do not reuse one app's metadata defaults or host for another.
- Before adding sitemap or robots routes, inspect existing deployment and routing behavior to avoid duplicate sitemap generators, conflicting hostnames, or accidentally exposing non-public app routes.

## References

### Rank Math

- [Rank Math: Analyzing Your Site's SEO](https://rankmath.com/kb/seo-analysis/)
- [Rank Math: Score 100/100 With Post Tests](https://rankmath.com/kb/score-100-in-tests/)
- [Rank Math: Configure Sitemaps](https://rankmath.com/kb/configure-sitemaps/)

### Google Search Central

- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Creating Helpful, Reliable, People-First Content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Spam Policies for Google Web Search](https://developers.google.com/search/docs/essentials/spam-policies)
- [Influencing Title Links](https://developers.google.com/search/docs/appearance/title-link)
- [Control Your Search Snippets](https://developers.google.com/search/docs/appearance/snippet)
- [Sitemaps Overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Robots.txt Introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Consolidate Duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [JavaScript SEO Basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Structured Data Introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Page Experience](https://developers.google.com/search/docs/appearance/page-experience)
- [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Get Started with Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start)

### Next.js

- [Next.js Metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Next.js `generateMetadata`](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- [Next.js `robots.ts`](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)
- [Next.js `sitemap.ts`](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
