# Blog publishing workflow

Source: `_blog/posts/<slug>.json` (copy an existing post). Categories: `_blog/categories.json`. Public pages are generated static HTML. Do not edit generated HTML directly. Use Node.js 20+ (no dependencies).

1. Draft and fact-check an original article. Use a unique slug, real publication/update dates, a supported category, title, description, existing image and descriptive alt text. Put references inside the HTML body where needed. Do not add unverified exam notices or reviewer credentials.
2. Run `node scripts/build-blog.mjs` from repository root. This generates articles, active category pages, paginated listings, related links, SEO metadata, breadcrumbs, sitemap and information pages.
3. Run `node scripts/build-blog.mjs --check`. Review the diff and links; commit source and generated changes together. Existing GitHub Pages branch publishing serves generated files. Empty categories are not published.
4. Shared navigation/footer: assets/js/header.js and footer.js. Blog layout: assets/css/blog.css. Homepage styles remain independent.

Analytics and Search Console: add a real verified property and measurement ID only when supplied and authorised. No tracking script or fabricated ID is included. Check mobile and desktop in browser and use PageSpeed Insights after deploy; indexing is not guaranteed.

## Automated CI
The Blog SEO validation workflow checks generated outputs, internal links, anchors, sitemap canonical URLs and JSON-LD on pushes and pull requests. It does not change the existing GitHub Pages deployment source or silently publish unreviewed content. Run the generator before committing.
