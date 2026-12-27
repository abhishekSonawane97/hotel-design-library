/** @typedef {import("./room-types").RoomDetail} RoomDetail */
(function () {
  "use strict";
  const photo = (src, alt, caption) => ({ src, alt, caption });
  const feature = (art, title, description) => ({ art, title, description });
  const packages = [
    { title: "Included in package", description: "Meal inclusions have not been confirmed for this room. Ask which meals are included for your dates." },
    { title: "Available at additional cost", description: "Ask whether selected water activities carry an additional charge." },
    { title: "Requires confirmation", description: "Confirm breakfast, lunch, dinner, evening snacks, tea and coffee, and any water activities before booking." }
  ];
  const policies = [
    { title: "Check-in and check-out", description: "Ask the property for the current check-in and check-out times when you enquire." },
    { title: "Occupancy and extra guests", description: "Confirm the maximum occupancy and any extra person charges for your chosen dates." },
    { title: "Children and child policy", description: "Ask about the current child policy and any applicable charges." },
    { title: "Cancellation", description: "Request the cancellation terms for your booking and dates before confirming." },
    { title: "Meal arrangements", description: "Confirm meal timings, dietary arrangements and package inclusions with the property." },
    { title: "Booking information", description: "Send your dates and guest count to the property for availability and booking terms." }
  ];
  const superImages = [
    photo("super-main.webp", "Super Deluxe Room with two beds and curtains", "Room interior"),
    photo("super-balcony.webp", "Balcony seating overlooking the hills and lake", "Private balcony"),
    photo("super-room.webp", "Another view of the Super Deluxe Room interior", "Room arrangement"),
    photo("super-bath.webp", "Bathroom in the Super Deluxe Room", "Bathroom")
  ];
  const deluxeImages = [
    photo("deluxe-main.webp", "Deluxe Room interior with beds and warm curtains", "Room interior"),
    photo("deluxe-balcony.webp", "Lake and greenery viewed from the Deluxe Room balcony", "Balcony view"),
    photo("deluxe-room.webp", "Another view of the Deluxe Room", "Room arrangement"),
    photo("deluxe-bath.webp", "Bathroom in the Deluxe Room", "Bathroom")
  ];
  const cottageImages = [
    photo("cottage-room.webp", "Cottage Room interior with beds and wood finishes", "Cottage interior"),
    photo("cottage-view.webp", "Another Cottage Room interior with a view through the opening", "Room arrangement"),
    photo("cottage-bath.webp", "Bathroom in the Cottage Room", "Bathroom")
  ];
  const common = { packageInformation: packages, policies };
  /** @type {Record<string, RoomDetail>} */
  window.ROOM_DETAILS = {
    "super-deluxe-room": {
      ...common,
      slug: "super-deluxe-room", name: "Super Deluxe Room", bookingName: "Superior Deluxe Room",
      descriptor: "Private balcony and mountain views",
      description: "Enjoy spacious interiors, French windows and a private balcony overlooking the mountains and lake surroundings of Tapola.",
      introductionTitle: "Wake Up to a View Worth Staying For.",
      heroImages: superImages, introductionImage: superImages[1],
      highlights: [
        feature("window", "Natural light", "Large French windows bring daylight into the room."),
        feature("window", "Mountain and lake views", "Look out towards the hills and lake from the balcony."),
        feature("chair", "Your private balcony", "Take a quiet moment outside in your own seating area.")
      ],
      amenities: [
        feature("bed", "Bedding", "A spacious room with comfortable beds."),
        feature("window", "Balcony", "A private balcony is listed for this room."),
        feature("tv", "Television", "Television is listed on the property booking page."),
        feature("wifi", "Wi-Fi", "Wi-Fi is listed on the property booking page."),
        feature("bath", "Bathroom", "See the room bathroom in the photo gallery.")
      ],
      gallery: [superImages[2], superImages[1], superImages[0], superImages[3]],
      experience: { title: "Slow Mornings Begin Here.", description: "Open the French windows and step onto the balcony. Take in the hills and lake as the morning unfolds.", image: superImages[1], art: "tea" },
      bookingUrl: "https://shivshrushtiagro.com/accommodations/?view=roomdetails&roomid=5"
    },
    "deluxe-room": {
      ...common,
      slug: "deluxe-room", name: "Deluxe Room", bookingName: "Deluxe Room",
      descriptor: "Warm interiors and a balcony",
      description: "Settle into a warm interior with a balcony overlooking the hills. Spend an unhurried morning between the room and the view.",
      introductionTitle: "A Warm Room with a View.",
      heroImages: deluxeImages, introductionImage: deluxeImages[1],
      highlights: [
        feature("bed", "Warm interiors", "A comfortable room with space to rest after exploring Tapola."),
        feature("window", "Balcony view", "The balcony looks out towards the hills and lake surroundings."),
        feature("lamp", "Quiet evenings", "Return to a peaceful interior at the end of the day.")
      ],
      amenities: [
        feature("bed", "Bedding", "Comfortable beds for a restful stay."),
        feature("window", "Balcony", "The property lists a balcony for the Deluxe Room."),
        feature("tv", "Television", "Television is listed on the property booking page."),
        feature("wifi", "Wi-Fi", "Wi-Fi is listed on the property booking page."),
        feature("bath", "Bathroom", "See the room bathroom in the photo gallery.")
      ],
      gallery: [deluxeImages[2], deluxeImages[1], deluxeImages[0], deluxeImages[3]],
      experience: { title: "A Quiet Pause on the Balcony.", description: "Spend a little time looking across the greenery from the balcony, then return to the warmth of your room.", image: deluxeImages[1], art: "tea" },
      bookingUrl: "https://shivshrushtiagro.com/accommodations/?view=roomdetails&roomid=3"
    },
    "cottage-room": {
      ...common,
      slug: "cottage-room", name: "Cottage Room", bookingName: "Quadruple Cottage Room",
      descriptor: "A peaceful cottage style stay",
      description: "Share a comfortable cottage style room with family or friends, surrounded by the greenery of the Tapola hills.",
      introductionTitle: "A Quiet Corner to Share.",
      heroImages: cottageImages, introductionImage: cottageImages[1],
      highlights: [
        feature("bed", "Room to rest", "A cottage style room with beds for a shared stay."),
        feature("window", "Mountain surroundings", "The property lists mountain views for this room."),
        feature("plant", "Green surroundings", "Enjoy the greenery around the retreat during your stay.")
      ],
      amenities: [
        feature("bed", "Bedding", "The cottage room has comfortable beds."),
        feature("ac", "Air conditioning", "Air conditioning is listed for the cottage room."),
        feature("tv", "Television", "Television is listed on the property booking page."),
        feature("wifi", "Wi-Fi", "The property describes Wi-Fi for its family rooms. Confirm availability when booking."),
        feature("bath", "Bathroom", "See the cottage bathroom in the photo gallery.")
      ],
      gallery: [cottageImages[1], cottageImages[0], cottageImages[2]],
      experience: { title: "Time Together in the Hills.", description: "Settle into the cottage after a day outdoors. Take your time enjoying the greenery and the quiet of the retreat.", image: cottageImages[1], art: "plant" },
      bookingUrl: "https://shivshrushtiagro.com/accommodations/?view=roomdetails&roomid=1"
    }
  };
})();
