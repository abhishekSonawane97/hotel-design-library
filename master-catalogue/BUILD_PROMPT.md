# Coding Agent Brief: Build the Master Hotel Design Catalogue

You are building the **master catalogue website** for an independent hotel website design library.

Your task is to create a short, elegant, premium-feeling catalogue experience that presents a collection of hotel website designs. Think of it as a beautifully curated digital showroom: the visitor should feel they are being introduced to a collection of considered design experiences, not browsing a software dashboard.

Build the website inside this folder only:

`master-catalogue/`

Do not modify files outside this folder unless explicitly required.

---

## 1. Non-negotiable technology

Use only:

- HTML
- CSS
- Vanilla JavaScript

Do not use React, Vue, Angular, Next.js, Vite, TypeScript, npm, build tools, CSS frameworks, component libraries, icon packages or JavaScript frameworks.

The website must run by opening `index.html` directly and must also work when hosted as a static website on GitHub Pages.

Use semantic HTML, modern CSS and clean, readable JavaScript. Keep the implementation lightweight and easy to maintain.

Suggested structure:

```text
master-catalogue/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── catalogue-data.js
│   └── app.js
└── assets/
    ├── images/
    └── icons/
```

You may adjust the structure slightly if there is a clear reason, but do not introduce unnecessary files or complexity.

---

## 2. Purpose and audience

The catalogue will be used to present hotel website design options to hotel owners, operators and sales prospects.

A visitor should be able to:

1. Understand the collection at a glance.
2. Browse hotel design categories visually.
3. Discover individual website design concepts.
4. Open a live website preview inside the catalogue.
5. Open the full independent website in a new tab.

The catalogue is separate from the hotel websites themselves. Every individual hotel website will be developed and hosted independently, with its own GitHub Pages URL. The catalogue only presents and links to those websites.

Do not build hotel booking functionality, a CMS, an admin panel, user accounts, backend APIs or a hotel website builder.

---

## 3. Visual direction

Create a distinctive, premium editorial presentation.

The design should feel:

- Elegant, calm and confident.
- Visually rich without being crowded.
- Contemporary, but not like a generic SaaS dashboard.
- Premium through typography, spacing, imagery, composition and detail.
- Easy to browse, with very little explanatory text.

Use imagery as the primary storytelling tool. Let the hotel photography and design previews do most of the talking.

### Visual language

- Warm, restrained neutral background.
- Deep charcoal or dark olive typography.
- One subtle natural accent colour.
- Beautiful editorial typography pairing: refined serif display type with a clean sans-serif for interface text.
- Generous whitespace.
- Strong image compositions and carefully cropped photography.
- Fine borders, subtle separators and restrained shadows.
- Small labels and concise copy.
- Consistent image ratios and alignment.

Avoid:
- Bright gradients and neon colours.
- Excessive rounded cards.
- Generic dashboard layouts.
- Huge blocks of explanatory text.
- Too many buttons, badges or decorative icons.
- Emoji as interface icons.
- Fake ratings, testimonials, client logos or claims.

Use inline SVG for simple icons if needed. Do not add an icon library.

---

## 4. The presentation and reveal

The first screen should create a sense of discovery.

Design a beautiful opening section with:

- A restrained brand wordmark for the catalogue. Use a temporary text identity such as **STAYFORM** unless a better minimal identity is created.
- A concise editorial headline that introduces the collection.
- One short supporting sentence at most.
- A striking composition of hotel/resort imagery, arranged like a curated visual cover.
- A clear invitation to explore the collection.

The catalogue should reveal itself progressively as the visitor scrolls.

Use tasteful motion:
- A subtle entrance animation for the hero composition.
- Gentle image reveals as sections enter the viewport.
- Small staggered reveals for category items.
- Refined hover transitions on cards and links.
- Smooth scrolling where appropriate.

Motion must feel polished and deliberate, never distracting. Respect `prefers-reduced-motion`. The site must remain fully usable when animations are disabled.

Do not make the visitor wait for a long intro animation. Content should appear quickly.

---

## 5. Catalogue information architecture

Use these six primary categories:

1. **Destination & Landscape**
   - Beach & Seaside Resorts
   - Island & Tropical Resorts
   - Mountain & Hill Resorts
   - Lakeside & Riverside Resorts
   - Desert & Wilderness Resorts

2. **Nature & Adventure**
   - Jungle & Wildlife Safari Lodges
   - Forest Retreats
   - Eco Resorts
   - Adventure & Outdoor Stays
   - Farm & Village Stays

3. **Heritage & Culture**
   - Palace & Royal Heritage Hotels
   - Fort & Historical Stays
   - Traditional Indian Architecture
   - Cultural & Ethnic Resorts
   - Colonial & Vintage Boutique Hotels

4. **Luxury & Wellness**
   - Ultra-Luxury Resorts
   - Spa & Wellness Retreats
   - Private Villas & Pool Resorts
   - Romantic & Honeymoon Resorts
   - Premium Lifestyle Resorts

5. **City & Business**
   - Business & Corporate Hotels
   - City Boutique Hotels
   - Airport & Transit Hotels
   - Convention & MICE Hotels
   - Extended-Stay Hotels

6. **Leisure & Experiential**
   - Family & Theme Resorts
   - Golf & Sports Resorts
   - Waterpark Resorts
   - Wedding & Event Destinations
   - Glamping & Unique Stays

Do not display all 30 subcategories as a dense wall of links. Present the six main categories first, with imagery and concise labels. Subcategories can appear as a secondary filter or within the selected category view.

Categories may overlap in real life. The catalogue should allow a design to have one primary category and optional tags such as Luxury, Spa, Family, Wedding, Beachfront or Boutique. Do not force every property into an overly rigid classification system.

---

## 6. Recommended page experience

Build this as a polished single-page catalogue with these sections:

### A. Opening / Hero

- Premium visual introduction.
- Strong imagery.
- Clear title and short copy.
- A scroll cue or explore link.

### B. Category collection

- Present the six primary categories as large visual tiles or editorial image panels.
- Each category should have a distinctive image, name and small index number.
- Use an elegant grid or varied editorial layout.
- Make each category selectable.

### C. Selected category view

When a visitor selects a category:

- Clearly show the selected category name.
- Display its subcategories as compact chips or a clean horizontal list.
- Show available design entries for that category.
- Make the active selection visually obvious.
- Keep navigation intuitive and avoid a full page reload.

### D. Design cards

Each design card should contain:

- A large visual preview image.
- Design name.
- Category or subcategory.
- A small number of relevant tags.
- A clear action to explore the design.

Keep text minimal. Images should dominate.

For now, there may be no real hotel websites connected. Do not invent live websites or claim a concept is live. Use clearly identified placeholder design entries or an elegant empty state such as **New designs are being curated**. The data structure must make it easy to add real designs later.

### E. Website preview

When a real design has a URL, allow the visitor to open an elegant preview overlay or dedicated preview panel.

The preview should:
- Display the actual independent website using an iframe.
- Include a visible close action.
- Include an **Open full website** link that opens the same URL in a new tab.
- Be responsive and usable on smaller screens.
- Clearly handle missing preview URLs.
- Never render an iframe for an empty or placeholder URL.

Individual websites may need to allow iframe embedding. Do not attempt to bypass browser security restrictions.

### F. Closing section / Footer

Keep it minimal:
- Catalogue identity.
- Short closing statement.
- Simple navigation back to collections.
- No invented contact details or social links.

---

## 7. Interaction requirements

Implement these interactions in vanilla JavaScript:

- Category selection.
- Subcategory filtering.
- Design card selection.
- Preview overlay open and close.
- Escape key closes the preview.
- Clicking the overlay backdrop closes it.
- The full website link opens in a new tab using safe link attributes.
- Mobile navigation and menu behaviour if needed.
- Search only if it can be implemented cleanly without cluttering the design.

All controls must work. Do not include decorative controls that do nothing.

Use accessible button elements for actions, meaningful link elements for navigation, visible keyboard focus styles and sensible ARIA labels where appropriate.

---

## 8. Data structure

Keep catalogue content separate from rendering logic in `js/catalogue-data.js`.

Use a simple JavaScript array/object structure. Each category should support:

- `id`
- `name`
- `description`
- `image`
- `subcategories`

Each design entry should support:

- `id`
- `name`
- `categoryId`
- `subcategoryId`
- `previewImage`
- `previewUrl`
- `liveUrl`
- `tags`
- `status`

Use empty strings or null values for URLs until actual websites exist. Do not fabricate URLs.

The catalogue should render from this data rather than hardcoding each card's markup into the HTML.

---

## 9. Imagery

Imagery is one of the most important parts of this task.

Use beautiful, relevant hotel and destination photography. Prioritise:
- Architectural compositions.
- Beautiful resort exteriors.
- Pools, coastlines and landscapes.
- Distinctive hotel interiors.
- Atmospheric destination photography.

Use suitable remote image URLs from reliable image sources for initial visual development if necessary. Keep image references centralised in the data file so they can be replaced easily.

Do not use random images that do not match their category. Do not use images with visible watermarks. Avoid repeating the same image across every category.

Use sensible image loading:
- Eager-load the hero image.
- Lazy-load images further down the page.
- Set explicit aspect ratios or dimensions to reduce layout shifts.
- Provide graceful fallbacks if an image fails.

---

## 10. Responsive behaviour

The experience must be excellent on:

- Large desktop screens.
- Standard laptops.
- Tablets.
- Mobile phones.

Do not simply shrink the desktop layout. Recompose the image grid and category layout for mobile.

On mobile:
- Keep the hero visually strong.
- Make category navigation easy to use.
- Avoid horizontal overflow.
- Ensure preview overlays fit the viewport.
- Keep text readable and controls comfortably tappable.

---

## 11. Performance and code quality

- Keep HTML semantic and accessible.
- Keep CSS organised with reusable variables.
- Keep JavaScript modular and readable.
- Avoid unnecessary DOM manipulation.
- Avoid global variables where practical.
- Do not use inline event handlers.
- Do not add dependencies.
- Do not add tracking scripts or analytics.
- Do not add backend functionality.
- Do not add a service worker or PWA features.
- Ensure all local paths work from a GitHub Pages subdirectory.
- Use relative asset paths where appropriate.
- Ensure there are no console errors.

The catalogue should load quickly even on average mobile connections.

---

## 12. Definition of done

The work is complete only when:

1. The catalogue opens directly from `master-catalogue/index.html`.
2. It works as a static GitHub Pages website.
3. The visual design feels like a premium editorial showroom, not a generic template.
4. All six categories are represented.
5. Category selection works.
6. Subcategory filtering works.
7. Design cards are rendered from the data file.
8. Empty categories and missing URLs are handled elegantly.
9. Preview overlay works with a real URL and never loads a fake one.
10. The full website link opens safely in a new tab.
11. Keyboard and mobile interactions work.
12. Reduced-motion preferences are respected.
13. No framework, package manager, build process or dependency is required.

---

## 13. How to approach the work

Before coding, inspect the existing repository and confirm the target folder is `master-catalogue/`.

Then:
1. Create the folder structure.
2. Build the complete first version.
3. Check every interaction and responsive breakpoint.
4. Review the visual hierarchy and remove unnecessary text or decoration.
5. Verify that only HTML, CSS and vanilla JavaScript are used.
6. Provide a concise summary of files created, features implemented and any image URLs that may need replacing.

Do not stop after creating a wireframe or static screenshot. Deliver a working, polished catalogue website.

**The final result should feel like opening a beautifully art-directed collection of hospitality experiences. The imagery should make people curious; the interface should make exploring effortless.**