# Hotel Onboarding Schema

## Purpose

Collect the information required to customise a selected website design for a hotel. The onboarding process should be progressive: collect launch-critical information first and request optional content later.

## Property master

- Property ID
- Official property name
- Display name
- Property description
- Primary category
- Primary subcategory
- Secondary tags
- Property type and positioning
- Address
- City, region and country
- Map coordinates or map link
- Primary phone
- Reservations phone
- General email
- Reservations email
- WhatsApp contact
- Website and social links
- Check-in and checkout times
- Languages supported
- Content owner and approver

## Brand identity

- Logo files and approved variants
- Brand colours
- Typography guidance or font files
- Brand guidelines
- Preferred tone of voice
- Existing brand assets
- Restrictions on logo, photography or copy usage

## Rooms and accommodation

Each room type should be a separate record.

- Room ID
- Room name
- Short and long description
- Maximum occupancy
- Bed configuration
- Room size and unit
- View or location
- Key facilities
- Accessibility information
- Image gallery
- Floor plan, if available
- Booking or room-specific URL, if applicable

Do not assume rates or availability are static. Connect to an authoritative booking source when required.

## Dining

Each restaurant or bar should be a separate record.

- Name
- Type and cuisine
- Description
- Opening hours
- Meal services
- Location within the property
- Contact or reservation details
- Menu URL or file
- Images

## Amenities and facilities

For each facility:
- Name
- Description
- Category
- Availability or operating hours
- Location
- Additional conditions or fees, if applicable
- Images

Examples: pool, spa, gym, parking, business centre, conference rooms, kids' facilities.

## Experiences and activities

- Experience name
- Description
- Duration
- Seasonal availability
- Booking requirements
- Fees or pricing source
- Location
- Images

## Policies and practical information

- Check-in and checkout policy
- Cancellation policy
- Child and extra-bed policy
- Pet policy
- Accessibility information
- Payment information
- Parking details
- Other guest instructions

Policies must be supplied or approved by the property. Never invent them.

## Weddings, events and meetings

Where relevant:
- Venue name
- Capacity and seating configurations
- Venue dimensions
- Facilities and equipment
- Packages or enquiry details
- Event contact
- Images and floor plans

## Media library

For every asset:
- Asset ID
- File or URL
- Asset type
- Related room, facility or page
- Caption
- Alt text
- Photographer or source
- Usage rights and restrictions
- Approval status

## SEO and marketing

- Preferred property name for search
- Target locations and keywords
- Homepage title and description
- Page-specific SEO content
- Social sharing image
- Approved promotional claims

## Booking and integrations

- Booking engine provider
- Booking engine URL or property identifier
- Supported languages and currencies
- Tracking requirements
- Analytics IDs, supplied securely outside public content records
- Form destinations and notification recipients
- Third-party widgets and scripts
- Integration test status

Never commit secrets, API keys, passwords or private credentials to the repository.

## Content workflow fields

Apply these fields to repeatable content records where appropriate:
- Status: Not requested / Requested / Received / In review / Approved
- Owner
- Reviewer
- Last updated
- Notes
- Missing information flag

## Launch-critical minimum

A first content-ready draft generally requires:
- Approved property name and description.
- Logo or approved wordmark.
- Primary contact and location.
- Selected design ID.
- Approved hero imagery.
- Room names and descriptions.
- Confirmed amenities and dining information to be displayed.
- Booking destination or an agreed temporary enquiry path.
- Approved policies that are shown on the website.

Optional content can be progressively added after the first draft.
