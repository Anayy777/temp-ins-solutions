# Content sources and decisions

Reviewed 20 October 2026.

- `services-ref/services.jpeg` is authoritative for the three service groups, all 18 offerings, product names and category descriptions. The live homepage has older advertising-only categories; those were superseded by the supplied service reference.
- `assets/image-1.jpeg`, `image-2.jpeg`, and `image-3.jpeg` are supplied product artwork, used with independent readable HTML headings, descriptions and offering lists. The illustrations are not presented as actual product screenshots or performance evidence. The adtech artwork contains a small existing “Lorem ipsum” artifact; the original is preserved.
- The introduction is 10.048 seconds, 16:9. Frames around the opening, 3s, 6s and 9.8s were visually inspected. Its pale background, purple branding and fine circuit lines inform the design. The closing frame is the poster. Original assets are untouched; public derivatives are optimized.
- `partners/insight-buzz-logo.png` is the company logo. Transparent surrounding padding was trimmed in its public derivative, with logo proportions retained. The other 10 supplied logos are displayed under “Our partners”; no certification, exclusivity or partnership scope has been added.
- `assets/image-4.png` supplies 4.9 Ratings Achieved, 100+ Solutions Delivered, 50+ Satisfied Clients, 10+ Countries Served, and the advertising CTA. These match the current homepage. No rating platform or denominator is provided; none is invented. These are company-published figures, not independently audited.
- https://www.insightbuzz.in/ supplies company/about text and statistics. About copy is lightly adapted, preserving its meaning.
- https://www.insightbuzz.in/contact-us.html confirms +91 9971933677, info@insightbuzz.in, Delhi and Mumbai. No full street address is supplied.
- The contact HTML contains a button/form but no action; its linked `scripts/index.js` contains no working contact submission handler. The rebuild uses `mailto:` and `tel:`. Demo and campaign CTAs open email requests, not a booking system.
- https://buzzconnect.insightbuzz.in/ verified by HTTP: 302 to `/buzzconnect/`, then 200. https://buzzserve.ai/ verified HTTP 200. These supplied URLs are preserved.
- EnterpriseAI is not deployed, per the project brief. Its buttons open an accessible “in development” dialog with a contact action.
- Existing policy destinations resolve and retain their published content: https://www.insightbuzz.in/cookies.html, https://www.insightbuzz.in/privacy.html, https://www.insightbuzz.in/termsCondition.html. They remain external links. The privacy page contains an unfilled contact placeholder, and the terms page contains example payment/notice values; these need owner review rather than invented replacements.
- https://www.linkedin.com/company/insightbuzz/ was linked by the current site and verified as the company profile. Other social icons have empty/unverified URLs and were omitted. LinkedIn lists Noida, while the company contact page says Delhi, Mumbai; the contact page takes precedence and this discrepancy is recorded here.
- The footer reference's hierarchy, pale background, divider rules and four columns are reproduced in HTML/CSS. Career and Insight links on the live site are placeholders; they are replaced by relevant homepage links instead of nonfunctional destinations.

## Integration boundaries

No contact backend, analytics, authentication, booking integration or tracking cookies have been added. Intro state uses tab-scoped sessionStorage. Existing policy pages remain hosted on the current website; preserve these URLs or migrate their approved content when replacing that site's hosting.

## Revision notes (dev branch)

- Intro video plays automatically on arrival (per manager request), always muted, with a Skip button, Escape to skip, and a fade into the home page. Audio was stripped from `intro-v3.mp4`/`intro-v3.webm` (1080p, interpolated from 24 to 60fps, web encodes of the 4K source kept locally in `assets/`, which is git-ignored). It is shown once per tab session and skipped for `prefers-reduced-motion` users. The video is visual-only, so no captions are required.
- Contact form posts to a Server Action. Delivery uses Resend when `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (optionally `CONTACT_TO_EMAIL`) are set; otherwise visitors get a prefilled `mailto:` link.
- The faint "Lorem ipsum" in the adtech artwork was blurred out of `public/media/solution-3.webp`; regenerate the artwork when possible.
- Owner review needed: the 4.9 rating (no source), partner logo usage/permissions, and the "Why us" differentiators copy. `caseStudies` in `lib/site.ts` is empty; the section appears once approved entries are added.
- Solutions showcase (`components/sections/showcase.tsx`) sits between the hero and About. On desktop (≥900px wide, ≥560px tall) a pinned stage scrolls Enterprise AI → Communication Tech → Adtech with right-to-left masked wipes; on smaller screens or with reduced motion it becomes stacked cards with HTML copy beside right-hand crops of the artwork. The source images are flattened JPEGs (copy baked in), so the scenes animate as whole compositions; animating the robot, phone or icons on their own would need layered/transparent artwork.
- Product descriptions (`components/sections/product-briefs.tsx`, `#solutions`) replace the old "What we do" section and follow the image showcase. Order logic lives in `lib/product-order.ts` (default BuzzServe → EnterpriseAI → BuzzConnect; a chosen product leads) and is shared through `components/product-selection.tsx` by the hero hub, showcase, briefs and footer links. `/#adtech`, `/#enterprise-ai` and `/#communication` still work as shareable links and pick that product.
