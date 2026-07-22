# JSON Formatter — Roadmap

## Shipped (MVP)
- Format/beautify and minify JSON
- Real-time validation with line/column error reporting
- Collapsible tree view
- Copy, download, upload
- Dark mode
- Privacy Policy, Terms, About, Contact pages
- Blog with 3 seed articles (What Is JSON, Common Syntax Errors, Formatting Best Practices)
- Sitemap, robots.txt, JSON-LD structured data, OpenGraph/Twitter metadata
- Ad slot placeholder + Google Analytics wrapper (both no-op until env vars are set)

## Feature backlog (next)
- [ ] Sort object keys (asc/desc)
- [ ] JSON diff/compare (two-pane)
- [ ] Convert JSON ↔ YAML / CSV / XML
- [ ] Search/filter within the tree view
- [ ] Web Worker-based parsing for very large files (avoid blocking the UI thread)
- [ ] Shareable URL (encode content as a compressed query param)
- [ ] Keyboard shortcuts (Ctrl+Enter to format, etc.)
- [ ] Drag-and-drop file import onto the textarea
- [ ] JSON Schema validation mode

## Content backlog (for SEO + AdSense content depth)
- [ ] "JSON vs XML" comparison article
- [ ] "How to minify JSON and why it matters for API performance"
- [ ] "JSON Schema explained"
- [ ] "How to convert JSON to CSV" (ties into the conversion feature above)
- [ ] FAQ page targeting long-tail "how do I..." queries

## Launch checklist
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real production domain
- [ ] Replace placeholder email in `app/contact/page.tsx`
- [ ] Deploy to Vercel (or similar), verify in Google Search Console, submit sitemap.xml
- [ ] Set `NEXT_PUBLIC_GA_ID` once a GA4 property exists
- [ ] Let the site get indexed and gather some organic traffic
- [ ] Apply for Google AdSense
- [ ] Once approved: fill in `public/ads.txt` and set `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, then assign real ad slot IDs in `components/ads/AdSlot.tsx` usages
