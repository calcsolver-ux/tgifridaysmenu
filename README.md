# TGI Fridays Menu Guide — tgifridaysmenu.co

Independent, non-affiliated guide to the TGI Fridays menu: every dish with
prices, calories and allergens, a nutrition calculator, an allergen menu
and an ordering guide. Next.js (App Router) + TypeScript + Tailwind.
Menu data lives in `src/data/menu.ts`; prices were last checked in
November 2026 and vary by franchise location.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build   # static export -> out/
```

## Deploy (shared hosting)

The site is a **static export** (`output: "export"` in
`next.config.ts`), so it runs on any shared hosting — no Node.js
server needed:

1. Run `npm run build`. This creates an **`out/`** folder containing
   plain HTML/CSS/JS (one folder per page, e.g.
   `out/apps/mozzarella-sticks/index.html`), plus `sitemap.xml`,
   `sitemap-blogs.xml`, `robots.txt` and all images.
2. Upload the **contents** of `out/` (not the `out` folder itself)
   into your hosting **`public_html`** folder — via the hosting file
   manager (upload a zip of the contents and extract it there) or FTP.
3. That's it. Folder URLs (`/apps/`, `/blog/<slug>/`) are served by
   Apache directly. The build also copies `public/.htaccess` into
   `out/` — it forces HTTPS + non-www, wires the custom 404 page, and
   sets compression/cache headers. **Before uploading, make sure SSL
   is active on the domain** (cPanel: SSL/TLS Status → run AutoSSL),
   otherwise the HTTPS redirect will break the site. Some file
   managers hide dotfiles — enable "Show Hidden Files" to confirm
   `.htaccess` landed in `public_html`.

### Honest limits of the static export

- Blog posts are fetched from the CMS **at build time** and baked
  into the HTML. Publishing a new post in WordPress does **not**
  change the live site by itself: run `npm run build` again and
  re-upload `out/` (or at least the changed files) to make the new
  post appear.
- `sitemap-blogs.xml` is likewise generated at build time from
  whatever the CMS returns then; it refreshes on the next build.
- If the CMS is unreachable during a build, the build still succeeds:
  the blog shows its empty state and `sitemap-blogs.xml` contains
  only the `/blog/` entry. Rebuild once the CMS is live to bake the
  posts in.
- Images are served as-is (`images.unoptimized`) because there is no
  image-optimization server on shared hosting.

## Blog / CMS setup

Blog posts are **not** stored in this repo. They are published in a CMS at
**cms.tgifridaysmenu.co** and rendered on the main domain:

- Blog index: `https://tgifridaysmenu.co/blog/`
- Post page: `https://tgifridaysmenu.co/blog/<slug>/`
- Blog sitemap: `https://tgifridaysmenu.co/sitemap-blogs.xml` —
  generated from the CMS **at build time** into `out/sitemap-blogs.xml`
  and referenced from `robots.txt` next to the main `/sitemap.xml`.
  Because the site is a static export for shared hosting, a newly
  published post appears on the index, gets its page, and enters
  `sitemap-blogs.xml` only after the next `npm run build` and
  re-upload of `out/` (see "Deploy (shared hosting)" above).

### What the CMS must provide

The integration (`src/lib/cms.ts`) expects **WordPress with the REST API
enabled** on the CMS subdomain:

1. Install WordPress at `cms.tgifridaysmenu.co` (public DNS + HTTPS).
2. Settings → Permalinks: choose "Post name".
3. Make sure `https://cms.tgifridaysmenu.co/wp-json/wp/v2/posts` returns
   JSON publicly (no login wall, no security plugin blocking REST).
4. Publish posts normally. Title, excerpt, content, dates and the
   featured image are picked up automatically. The post **slug** becomes
   the public URL: `tgifridaysmenu.co/blog/<slug>`.
5. To change the CMS origin (e.g. staging), set the `CMS_BASE_URL`
   environment variable; the default is `https://cms.tgifridaysmenu.co`.

Until the CMS is live, builds still succeed: the blog index shows a
graceful empty state and `sitemap-blogs.xml` contains only the
`/blog/` entry — nothing breaks.
(Checked 2026-12-15: the subdomain did not resolve/serve publicly yet.)

### Keep the CMS subdomain out of search indexes

The main site's `robots.txt` **cannot** control a subdomain. To stop
`cms.tgifridaysmenu.co` itself being indexed (posts are indexed on the
main domain instead), configure the CMS itself:

1. WordPress: Settings → Reading → tick **"Discourage search engines
   from indexing this site"**.
2. Serve a `robots.txt` on the CMS subdomain containing:

   ```text
   User-agent: *
   Disallow: /
   ```

3. Add an `X-Robots-Tag: noindex, nofollow` response header on the CMS
   host (server config / `.htaccess` / a headers plugin). This does not
   block the REST API — the main site fetches posts server-side, so
   crawlers never need to visit the subdomain.

### Old guide slugs to re-publish in the CMS

The previous static blog posts were removed from this repo on
2026-12-15. Internal links (homepage, category "Related Guides") now
point at `/blog/<slug>/`, so re-publish these guides in the CMS with the
**same slugs** to restore them:

- `tgi-fridays-vegetarian-menu`
- `tgi-fridays-family-meals`
- `tgi-fridays-catering-menu`
- `tgi-fridays-happy-hour-times-deals`
- `tgi-fridays-whiskey-glazed-ribs`
- `tgi-fridays-mozzarella-sticks`
- `tgi-fridays-loaded-potato-skins`
- `tgi-fridays-boneless-wings`
- `lowest-calorie-meals-at-tgi-fridays`
- `does-tgi-fridays-have-a-kids-menu`
- `who-owns-tgi-fridays`
- `what-does-tgi-fridays-mean`
- `what-happened-to-tgi-fridays`
- `tgi-fridays-whiskey-glaze-burger`
- `how-has-tgi-fridays-menu-changed-over-the-years`
- `tgi-fridays-menu-and-prices-in-philadelphia`

## Notes

- Canonical domain: `https://tgifridaysmenu.co` (`src/data/site.ts`).
- 21 dish pages are still data-pending re-verification; they say so on
  the page instead of showing guessed prices.
- This site is not affiliated with, endorsed by or operated by
  TGI Fridays.
