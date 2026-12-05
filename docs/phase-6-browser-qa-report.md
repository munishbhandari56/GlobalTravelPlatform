# GlobalTravelPlatform — Phase 6B Browser QA Report

**Date:** 2026-12-05

**Environment:** Chrome in-app browser, `http://localhost:3000`

**Scope:** Read-only browser inspection. No application code or business data was changed. No enquiry or booking was submitted.

## Summary

The homepage and all eight existing destination detail routes rendered. All 86 local WebP files loaded in the browser when opened directly. The two previously rate-limited Wikimedia image URLs also rendered in the browser, so their earlier HTTP 429 responses were not evidence that the images were broken. Kasauli’s three missing-image cases display a photo-needed fallback.

The responsive checks found no horizontal overflow at any requested viewport. The trip planner, mobile navigation, and language toggle responded. There are still issues to review: a misleading “View all destinations” link, repeated Next.js development-console errors on detail navigation, and no visible photo attributions for the imported CC BY/CC BY-SA images.

## A. Homepage

### Passed

- Homepage rendered with the header, navigation, hero, search/planner, Popular Destinations, services, about/contact content, and footer.
- The four prominent destination cards (Shimla, Manali, Dharamshala, Dalhousie) and eight additional destination cards were present.
- The eight additional cards link to their corresponding `/destinations/...` routes.
- The homepage’s section targets for `#search`, `#destinations`, `#services`, `#about`, and `#contact` exist.
- Homepage images observed in the browser loaded after scrolling them into view.

### Failed

- **“View all destinations” points to `#contact`**, rather than `#destinations`. The link label and destination do not match.
- The four main destination cards’ “Explore destination” links go to `#search`. They open the trip planner, not destination detail pages. This is current behavior; confirm whether that is intended.

## B. Destination detail pages

All eight current routes loaded with the expected page heading and introductory content:

- `/destinations/kasol`
- `/destinations/kasauli`
- `/destinations/kullu`
- `/destinations/spiti-valley`
- `/destinations/kinnaur`
- `/destinations/chitkul`
- `/destinations/bir-billing`
- `/destinations/chamba`

Each page exposed its “All destinations” and “Plan your trip” links, nearby attraction content, and regional exploration content. No detail page showed horizontal overflow at the tested widths. The Kasauli page displayed all three missing-photo fallbacks with readable “Photograph needed” alt text and a short reason.

## C. Images, credits, and duplicate review

### Passed

- **86/86 local WebP files** were opened directly in the browser. Each produced a complete image with nonzero dimensions.
- The two URLs previously reported as HTTP 429 were opened using their exact current Wikimedia URLs and both rendered:
  - Sangla orchard photograph: 960 × 640.
  - Bhagsu waterfall photograph: 540 × 1170.
- The three pending Kasauli images use a visible fallback rather than a broken-image icon.
- The photo source register documents the image file names, source URLs, licences, attribution notes, and verification status in `docs/destination-image-sources.md`.

### Findings

- No photo-credit text was visible on the homepage cards or destination detail pages inspected. The source register contains the credits, but it is not displayed with the website images. The previous photo audit records CC BY and CC BY-SA licences among the imported images; review attribution and share-alike obligations before public release. This needs a product decision because the earlier preference was to keep source/licence text off the website.
- The duplicate-source audit identifies repeated photographs for shared physical locations: Hikkim, Kamru Fort, Batseri, Rakchham, Sherab Ling/Palpung Sherabling, and Kalatop. Most are repeated across overlapping destination groups/pages. Kalatop appears in two entries in the Chamba group and may be visibly repetitive. These repetitions are documented in the source register.
- I did not complete a manual, full-resolution visual comparison of every photograph against its destination. Browser loading and source-title/licence records were checked; visual relevance should receive a dedicated image-by-image review before launch.

## D. Functional testing

### Passed

- The trip planner accepted “Manali” and generated a suggested itinerary and enquiry draft.
- Mobile navigation opened and exposed its destination, services, about, and contact links.
- The English/Hindi toggle changed the hero copy to Hindi and back to English.
- The enquiry form’s empty-submit validation displayed the required-field message. No contact details were entered and no request was sent.

### Not available or not submitted

- No booking controls or booking flow were present in the inspected interface. The page describes the result as a planning suggestion, not a confirmed booking.
- No AI assistant interface was visible, so assistant conversations and API configuration were not tested.
- No real enquiry or booking was submitted, as requested.
- No category/filter controls were present. Planner preferences (travellers, trip length, interests, pace, traveller type, and optional budget) are available; only the planner’s basic Manali outline flow was exercised.

## E. Responsive layouts

The requested viewport dimensions were checked. `document.documentElement.scrollWidth` did not exceed the viewport width in these observations.

| Viewport | Result | Notes |
|---|---|---|
| 1920 × 1080 | Pass | Desktop layout rendered; four destination columns observed. |
| 1366 × 768 | Pass | Four destination columns; no horizontal overflow. |
| 1280 × 720 | Pass | Four destination columns; no horizontal overflow. |
| 375 × 812 | Pass | Single-column destination cards; mobile menu opened; no horizontal overflow. |
| 390 × 844 | Pass | Single-column destination cards; no horizontal overflow. |
| 430 × 932 | Pass | Single-column destination cards; no horizontal overflow. |

Text and form controls fit within the tested mobile viewports. The hamburger navigation was usable at 375 px.

## F. Development-console observations

The pages remained usable, but repeated navigation to `/destinations/[slug]` produced a Next.js development-console error about route `params`/URL data being accessed outside a `<Suspense>` boundary. The message warns that this can prevent instant navigation. Detail routes still rendered after their loading state.

The browser also logged image LCP warnings for remote hero images, recommending eager loading for above-the-fold images. These are development-console findings; production behavior was not rechecked as part of this browser-only phase.

## Severity and recommended fixes

### Critical

- None observed.

### High

- **Photo attribution visibility:** Decide how to meet the relevant image-credit and share-alike terms while respecting the preference not to show source details in the main UI. Options to review include a compact, accessible photo-credit surface or replacing affected images with suitable CC0/public-domain assets. No change was made.

### Medium

- **Misleading destination link:** Point “View all destinations” to the destination section, or change its label to match the contact destination.
- **Next.js navigation warning:** Review the detail route’s URL/`params` access against the installed Next.js 16.4.6 guidance and confirm intended streaming behavior.
- **Contact placeholder:** The footer contact link points to `mailto:travel@example.com`. Replace it with the real business contact address before publishing, if this is not intentional.

### Low

- **Partial Hindi coverage:** The hero and some actions translate, but the planner labels and much of the remaining page content stay in English. Decide whether the toggle promises full-page translation or only selected copy.
- **Image LCP warnings:** Review loading priority for above-the-fold remote hero images.
- **Repeated location images:** Consider distinct, properly licensed photos for repeated entries where the same place appears twice in the same group, especially Kalatop.

## Tests not performed

- A real enquiry, booking, email, or external API call was not submitted.
- The AI assistant could not be tested because no assistant UI was visible.
- The full set of 14 existing image references was not independently reloaded one by one; the two previously rate-limited references were explicitly rechecked and loaded.
- A manual visual relevance review of all 86 full-resolution photographs was not completed.
- Accessibility testing with assistive technology and production-server browser testing were not performed.
- `npm run lint`, `npx tsc --noEmit`, and `npm run build` were not rerun in this browser-only QA phase.

## Screenshots

Browser screenshots were captured during the session for the homepage and a mobile Kasol detail page. They were displayed in the QA session but were not exported as standalone files in the project.

## Change summary

Only this report was created for Phase 6B. No application source, destination data, styling, or functionality was edited. No package was installed, and nothing was deployed or pushed.
