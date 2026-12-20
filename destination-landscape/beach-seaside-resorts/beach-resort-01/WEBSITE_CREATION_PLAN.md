# First website creation plan

## 1. Scope and working assumptions

The first concept sits under **Destination & Landscape → Beach & Seaside Resorts → Beach Resort 01**. The folder name is a working identifier. The hotel name, location, brand identity and website copy remain unconfirmed.

The goal is a complete, standalone hotel website shaped by a real client's answers. Use the welcome-call MoM as the starting point for every property. Keep a consistent process while allowing each property to have its own design, content and page priorities.

The initial plan assumes HTML, CSS and vanilla JavaScript, matching the master catalogue's static-hosting approach. Confirm any required booking integration, hosting and additional functionality with the client before development. A static site can link to an approved booking engine or enquiry channel. It cannot process reservations or deliver form submissions by itself.

The source questionnaire covers welcome-call preparation and discovery. The stages below extend it into a proposed production and approval workflow.

## 2. Step-by-step workflow

### Step 1 — Prepare for the welcome call

1. Copy `CLIENT_BRIEF_TEMPLATE.md` into the property folder as the working brief and record the property, contact, meeting date and owner of each open item.
2. Review the hotel information sheet and list missing or conflicting details.
3. Check whether photographs are available, labelled and approved for use. Check the logo's clarity and file formats.
4. Review reference sites, including any recorded in Blackops. Note what the client likes about each reference.
5. Follow the MoM's internal instruction to create a WhatsApp group when MRR is above 10k, if applicable. Confirm the currency and internal policy if unclear.
6. Record asset gaps and questions for the call.

**Output:** preparation checklist, asset inventory and questions for the client.

### Step 2 — Conduct discovery and record the MoM

Complete the brief during the call. Capture the client's wording, decisions, approval status and follow-up owner.

- **Website priorities:** requested menu items and pages, reference sites, whether a Home menu item is needed, whether child properties need a Contact Us page when a parent page exists, and which child website should be previewed first.
- **Information sources:** ask whether Booking.com may be consulted. Record permission and verify any facts with the client before publication.
- **Landing priorities:** identify the sections visitors should notice first, such as room categories, offers or facilities.
- **Parent or brand site:** capture displayed phone numbers and emails, corporate address if applicable, and the alternative display address if the head-office address should not appear.
- **Story:** collect a one- or two-sentence overview, the name's meaning, founding idea, milestones, interior inspirations, historical anecdotes and guest traditions or gestures.
- **Audience:** identify current and desired guests, including relevant segments such as families, couples, leisure travellers or corporate guests.
- **USPs:** capture what differentiates the hotel, its most appealing features, experiences the client would recommend to a friend, and the three things guests should remember.
- **Feedback:** capture how the client wants guests to describe the stay, recurring compliments and distinctive services, packages or amenities. Obtain approval before quoting or attributing guest reviews.
- **Atmosphere:** record the desired mood, architectural influences, materials and distinctive details.
- **Additional information:** capture seasonal offers, events, facilities, concerns, goals and expectations.

**Output:** completed MoM with answered, pending and not-applicable items. Send the recap for client confirmation through the agreed channel.

### Step 3 — Validate the brief and assets

1. Resolve conflicting facts and flag claims that need proof. Avoid publishing assumptions about location, star rating, amenities, awards, rates or guest opinions.
2. Build an asset register with file name, category, subject, usage rights, approval and intended page. Separate hero, rooms, facilities, experiences, dining and location images where available.
3. Confirm room names, descriptions, occupancy and amenities if rooms are in scope. Request practical details such as check-in times, directions and booking links where required.
4. Identify the primary conversion action and its approved destination. Confirm contact details and any privacy requirements for enquiries.
5. Mark missing essentials as open. Agree whether to omit optional sections or wait for assets.

**Output:** approved facts and assets ready for planning. Maintain a list of unresolved items.

### Step 4 — Define the sitemap and page priorities

Propose the structure below and confirm it against the client's requested navigation. A parent or child site may need a different structure.

| Page | Purpose and content |
| --- | --- |
| Home | Strong property image, concise identity, primary action, priority experiences, room highlights and selected USPs. |
| Rooms and suites | Approved room categories, photography, amenities and an enquiry or booking action. Use individual detail pages when enough content exists. |
| Experiences and facilities | Beach access, activities, dining, wellness or other confirmed facilities. Group by the property's actual offerings. |
| Offers | Approved packages and validity terms when available. Omit the page if there are no current offers. |
| Our story | Origin, name, design inspirations, history and traditions supported by the brief. |
| Location and contact | Approved address, contact details, directions and an agreed contact method. |
| Parent or brand page | Include only when the property belongs to a group and the client approves the hierarchy and shared contact approach. |

Confirm navigation labels, Home visibility, child-property contact placement, footer links and the first property to preview. Record the approved sitemap and the reason for any omitted pages.

### Step 5 — Translate the brief into a content plan

For each page, record the source question, approved facts, draft copy, image IDs, primary action and approval owner.

For the homepage, propose this sequence and reorder it according to the client's priorities.

1. **Hero** — approved resort name, short positioning statement, distinctive coastal photography and primary action.
2. **Property introduction** — the approved overview and one or two verified USPs.
3. **Rooms or priority feature** — showcase the categories or facilities the client wants visitors to notice first.
4. **Experiences** — relevant coastal activities, dining or wellness using confirmed details.
5. **Story and atmosphere** — connect the property's origins, architecture and traditions with its visual identity.
6. **Offers or guest feedback** — include only if current, approved content is available.
7. **Location and contact** — help visitors plan a visit and reach the property.

Write concise, specific copy. Maintain a source trail for claims. Obtain permission for external references and quotes. Draft page titles and descriptions from verified details.

**Output:** page-by-page copy and image map ready for approval.

### Step 6 — Establish the design direction

1. Translate the approved atmosphere into a palette, typography pairing, spacing, image treatment and component style.
2. Use the logo and any brand guidelines. If no identity exists, propose a clearly labelled concept for approval.
3. Prepare a homepage composition and representative room or experience layout. Show desktop and mobile arrangements.
4. Explain how the design reflects the setting, audience, story and USPs.
5. Record the approved direction before producing all pages.

**Output:** design brief, key layouts and an approval record.

### Step 7 — Build the standalone website

When the brief and design direction are approved, create the website files inside `beach-resort-01/`.

Proposed structure

```text
beach-resort-01/
├── WEBSITE_CREATION_PLAN.md
├── CLIENT_BRIEF_TEMPLATE.md
├── client-brief.md
├── index.html
├── rooms.html
├── experiences.html
├── about.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── site.js
└── assets/
    ├── images/
    ├── fonts/
    └── icons/
```

The listed pages are a starting point. Add or remove pages according to the approved sitemap.

- Use semantic HTML, responsive CSS and lightweight vanilla JavaScript.
- Use relative local paths so the site works under a GitHub Pages repository subdirectory. Keep core navigation usable without JavaScript.
- Implement accessible navigation, visible focus, descriptive image alternatives, reduced-motion support and responsive layouts.
- Optimize images and use lazy loading below the fold. Load the hero promptly.
- Connect only approved booking and enquiry destinations. If a form needs a service, agree and verify the integration before enabling submission.
- Include page titles, descriptions and appropriate verified structured data. Avoid inventing hotel details for SEO.

### Step 8 — Review and validate

1. Compare every page against the approved sitemap, copy and asset register.
2. Test desktop, tablet and mobile layouts, keyboard navigation, links, menus and calls to action.
3. Check image loading, contrast, alternative text, reduced motion and browser console errors.
4. Verify contact information, booking destinations, offer dates and any form behavior with the client.
5. Test both local opening and hosting under a repository subdirectory.
6. Present the first preview, record feedback in the MoM and track each revision to closure.

**Output:** reviewed website and a list of resolved and outstanding issues.

### Step 9 — Approve and publish

1. Obtain explicit approval for copy, design, assets and functionality.
2. Publish the approved site using the agreed GitHub Pages configuration or other approved host.
3. Verify the actual public URL, assets, navigation and approved external actions.
4. Add the real design name, category IDs, image and URL to the master catalogue data. Set the entry to live only after verification.
5. Test the catalogue preview and the Open full website link. If embedding is blocked by hosting policy, use the independent link.

**Output:** published URL, approval record and working catalogue entry.

### Step 10 — Handover and maintain

Share the final URL, approved content, asset inventory and instructions for routine changes. Record the owner of future updates and any pending items. Keep private client contact details and internal MoM notes out of the public repository.

## 3. Decision points

- **Before design:** confirm the property identity, audience, priorities, sitemap and available assets.
- **Before development:** approve the page layouts, copy direction and integration choices.
- **Before launch:** approve final content and test the published destination.
- **For each new property:** reuse the process and brief, then tailor the design and pages to that property's verified information.

## 4. Current status

A reviewable visual concept has been built using the fictional working name Serein Coast. The welcome-call questionnaire contains no client answers, so all property copy and room concepts are sample material. The local stay planner does not submit bookings. No live hotel, address, contact details or published URL has been supplied. Before adapting this concept to a client, complete the client brief, replace sample content with approved facts and assets, and agree booking and enquiry destinations.
