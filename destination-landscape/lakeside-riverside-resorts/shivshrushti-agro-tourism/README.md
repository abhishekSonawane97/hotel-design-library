# Shivshrushti Agro Tourism

A responsive, multi-page website built with plain HTML, CSS and JavaScript. There are no framework, package installation or build requirements.

## Run locally

Open `index.html` in a browser, or serve the folder for the most consistent font loading.

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Edit

- `index.html` contains the page structure, navigation, original SVG illustrations and static copy.
- `css/styles.css` contains responsive layouts, design tokens, interaction states and reduced-motion styles.
- `css/landscape.css` adds the Living Landscape compositions, responsive layouts and motion.
- `css/fonts.css` loads the locally hosted typefaces.
- `js/content.js` contains room, activity, destination, gallery and review content, along with booking and WhatsApp links.
- `js/main.js` controls navigation, slides, tabs, dialogs, gallery and enquiries.
- `assets/images/` contains the photographs. Replace files here and update the corresponding content entries as needed.

## Booking

The enquiry form validates dates locally and opens a prefilled WhatsApp message. The official booking link opens the property's existing availability page. The site does not confirm reservations or check live inventory itself.

## Content and image notes

Property photos, room names, review excerpts and contact links were sourced from https://shivshrushtiagro.com/ and its accommodation page. Confirm permission to reuse the property photographs and verify the contact and WhatsApp numbers before publishing. The official site lists a phone number and a separate WhatsApp link.

The opening hills image is a regional landscape photograph, and the lake photograph shows Shivsagar Lake. The dining photograph illustrates Maharashtrian food and is labelled accordingly. Replace these with approved property-specific photography when available. The illustrated Tapola map is schematic and is not suitable for navigation. Destination previews without verified photographs use labelled original illustrations. Activities without verified photographs use the regional lake image with a labelled illustration. Add approved images to the relevant entries in `js/content.js` as they become available.

- Hills and cloud by Sam0204, https://commons.wikimedia.org/wiki/File:Hills_and_cloud.jpg, CC BY-SA 4.0.
- Shivasagar by Ameymodak, https://commons.wikimedia.org/wiki/File:Shivasagar.jpg, CC BY-SA 4.0.
- Homemade Thali, Maharashtrian Thali, https://commons.wikimedia.org/wiki/File:Homemade_Thali,_Maharashtrian_Thali.jpg, CC0.
- License terms for the first two photographs are at https://creativecommons.org/licenses/by-sa/4.0/. Images have been resized and converted to WebP and may be cropped in the layout. These photographs retain their original licenses.
- Cormorant Garamond and Manrope are locally hosted under the SIL Open Font License. License files are in `assets/fonts/`.

The hero and landscape use restrained parallax, and image reveals respect reduced-motion preferences. Select the numbered map markers or destination names to change the preview.

The homepage, Stay overview, room details and Location & Gallery pages are available as static routes.

## Stay and room pages

The Stay page is available at `/stay/`. Its three detail pages are at `/stay/super-deluxe-room/`, `/stay/deluxe-room/` and `/stay/cottage-room/`. Each directory has a static `index.html` so the routes work with a standard static host or the local Python server.

The new pages share `css/stay.css` and `js/stay.js`. Room photos, illustrations and page content are in the HTML and `assets/images/`. The property booking site calls the first category “Superior Deluxe Room”. The Stay page uses the requested “Super Deluxe Room” label and notes the booking name. The source photo for that room is limited to 366 pixels wide.

Package inclusions and activity access are presented as enquiries. The Stay page uses a full width balcony banner and omits guest reviews. Confirm photo publication rights and current amenities with the property before publishing.

## Room detail pages

All three room routes use the same `js/room-detail.js` component and `css/room-detail.css` styles. Edit room content in `js/room-data.js`. TypeScript declarations for editors live in `js/room-types.d.ts`. The site runs directly with HTML, CSS and JavaScript.

Each room page includes a photo slider with touch and keyboard controls, an enlarged gallery, room specific amenities, package enquiries, policies and links to the other rooms. The booking form includes the room name in its WhatsApp enquiry.

The property supplies the Super Deluxe photographs at 366 pixels wide. Higher resolution images can be substituted in the room data when available. The booking site calls this category Superior Deluxe Room. Confirm the package and policy details with the property before publishing.

## Location

The destination page is at `/location/`. Its layout and interactions live in `css/location.css` and `js/location.js`. The page uses the supplied Google Maps embed and links to Google Maps navigation. Photo credits are included in the footer.

## Travel Journal

The journal is available at `/journal/`. Five guides have static pages under `journal/`. Draft topics in `content/journal.json` do not generate public pages. Search and interest filters use the generated published article data.

Edit `content/journal.json` and run `python3 scripts/build-journal.py` to regenerate the journal pages and search data. Set `canonicalBase` to the final production journal URL before deployment. The source links in each guide point to the tourism or property pages used for its content. Regional photos in destination previews are labelled as such.

## About Us

The brand story is available at `/about/`. Its page styles and scroll effects are in `css/about.css` and `js/about.js`. The page uses existing property photos and an original illustration for campfire evenings. The story draws on the property’s public About and package pages.

## Contact Us

The contact page is at `/contact/`. The enquiry form validates details in the browser and prepares a WhatsApp message or email. The visitor must send it in the selected application. No enquiry is stored or sent by this static site. For automatic delivery or storage, connect a server endpoint and replace the preparation step in `js/contact.js`.

The phone and address come from the official contact page, the WhatsApp number from its chat link, and the email from the official terms page at https://shivshrushtiagro.com/terms-conditions/.

### Official logo

The header, footer and favicon use the logo published by Shivshrushti on its
[official website](https://shivshrushtiagro.com/). The original PNG is stored
locally in `assets/shivshrushti-official-logo.png`.

## Technical SEO

See [SEO-IMPLEMENTATION.md](SEO-IMPLEMENTATION.md) for validation results, deployment requirements and regeneration commands.

## Traveller Stories

The homepage collection is generated from `content/traveller-stories.json`.
Add verified YouTube IDs, titles, creators, thumbnail URLs, local thumbnail
paths, descriptions, categories and watch URLs there. Set `featured` to
prioritise a story. Store optimized thumbnail images in
`assets/traveller-stories/`, then run
`python3 scripts/build-traveller-stories.py` from the site directory.
The player is created only after a visitor selects Play. Changing stories or
closing the player removes the iframe. Video availability and embedding remain
subject to YouTube and the creator's settings.
