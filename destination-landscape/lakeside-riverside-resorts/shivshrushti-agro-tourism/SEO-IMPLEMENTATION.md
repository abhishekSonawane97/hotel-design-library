# Technical SEO implementation

## Scope and architecture

The project is a static HTML, CSS and JavaScript site. The existing GitHub Pages workflow copies each site into a repository-relative path. This implementation prepares the Shivshrushti site for a future deployment at the root of `https://shivshrushtiagro.com/`. It does not deploy or modify the live WordPress site.

The 15 indexable pages cover the homepage, Stay overview, three room details, Location, Offers, Journal, five published journal guides, About and Contact. Draft guides are excluded from the sitemap.

## Files

- Modified all 15 `index.html` files with unique titles and descriptions, canonical links, robots directives, Open Graph and X card tags, favicon links, JSON-LD and image attributes.
- Prerendered the existing room component into the three room HTML files. `js/room-detail.js` reuses the markup and attaches the existing controls.
- Modified `css/styles.css` to preserve natural image sizing with explicit image dimensions.
- Modified `scripts/build-journal.py` to run the SEO build after generating journal pages.
- Added `content/seo-pages.json`, `content/image-dimensions.json` and `content/responsive-images.json`.
- Added `scripts/build-seo.py`, `scripts/render-rooms.cjs`, `scripts/build-social-images.py`, `scripts/build-responsive-images.py` and `scripts/validate-seo.py`.
- Added `robots.txt`, `sitemap.xml`, `404.html`, `favicon.ico`, `assets/icons/`, `assets/social/` and `assets/images/responsive/`.

## Metadata and canonical URLs

Each page has one self-referencing HTTPS canonical on the non-www official domain, with a trailing slash and no query string. Open Graph URLs match the canonical. Sharing images are absolute 1200 × 630 JPEG derivatives of existing photographs. X cards use the large-image format. Some source room images are only 366 pixels wide, so their sharing derivatives have limited detail.

## Discovery and structured data

The XML sitemap contains the 15 canonical routes. Published journal entries use their recorded content dates for last modification. Other pages omit last modification because a reliable content date is unavailable. Robots permits public pages and assets, excludes the non-public build-data and script directories, and points to the sitemap. Robots directives do not control access to files.

JSON-LD includes WebPage on each page, WebSite and LodgingBusiness on the homepage, HotelRoom on room details, Blog on the journal index, and BlogPosting and visible BreadcrumbList data on articles. The property address and telephone are from the official contact page. No ratings, prices or social profiles were added.

## Images and performance

The official logo supplies ICO, 16 px and 32 px PNG favicons and the 180 px Apple touch icon. Existing photographs remain in place. Meaningful images retain descriptive alt text, decorative images retain empty alt text, and image dimensions are supplied. Hero images use high fetch priority, matching responsive preloads and available width variants. Below-the-fold images use lazy loading. The source photos and page composition are unchanged.

## Validation completed locally

- `python3 scripts/validate-seo.py` passed for 15 pages, including canonical paths, unique metadata, JSON-LD parsing, sitemap agreement, local assets, image candidates, internal links, anchors and page reachability.
- Browser layout comparison at 390 px and 1440 px found no differences across the 15 pages. Navigation, booking dialog, gallery, room controls, journal search and contact smoke checks passed.
- Local mobile Lighthouse SEO scores were 100 for the homepage, Deluxe Room and the Things to Do guide. Performance scores were 76, 73 and 93 respectively. Lab LCP was 6.4 s, 7.5 s and 2.9 s, with CLS of 0, 0 and 0.039. These are local simulated results, not field Core Web Vitals. LCP and render-blocking CSS remain improvement opportunities. INP requires real-user data.
- The live official domain was checked separately. Of the 15 planned routes, the homepage returned 200, About and Contact redirected to the existing WordPress URLs, and 12 returned 404. The live robots file currently points to the WordPress sitemap index. The new sitemap and sharing assets have not been deployed there.

## Deployment and manual actions

1. Decide the production URL migration with the property. The existing live site uses `/accommodations/`, `/about-shivshrushti/`, `/package/` and `/contact-us/`. Preserve these URLs or configure appropriate permanent redirects to their new equivalents at the production host. Confirm the room URL mapping before redirecting.
2. Deploy this site at the official domain root, or adapt the canonical and asset URL strategy to the final hosting arrangement. The repository's GitHub Pages preview is a nested path and does not replace the official domain or its root robots file.
3. After deployment, confirm HTTP 200 for every sitemap URL, the root robots and sitemap, social images and icons. Check real 404 responses and production redirects, HTTPS and any X-Robots-Tag headers.
4. Run Google Rich Results Test and Schema.org Validator against the deployed URLs. Use PageSpeed Insights and Search Console for field performance and indexing checks. No external account verification or submission was performed.
5. If needed, set `GOOGLE_SITE_VERIFICATION` or `BING_SITE_VERIFICATION` when running `python3 scripts/build-seo.py` for a deployment build. Do not commit verification values. Submit the sitemap through the respective webmaster accounts after ownership is verified.

## Regeneration

From the site directory, run `node scripts/render-rooms.cjs` after editing room data or the room template, then `python3 scripts/build-seo.py`. The journal builder invokes the SEO builder automatically. Run `python3 scripts/validate-seo.py` to validate the output.

The optional image derivative scripts require Pillow at build time. Existing derivatives are committed, so serving the website requires no packages. Regenerate them after changing source images, then run the SEO builder. If a published article is withdrawn, remove its old generated page and update its production response as appropriate.
