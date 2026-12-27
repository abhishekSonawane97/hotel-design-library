/* Catalogue content. Keep IDs stable when adding or renaming entries. */
window.STAYFORM_CATALOGUE = {
  categories: [
    {
      id: 'destination',
      name: 'Destination & Landscape',
      description: 'Coastal, island and landscape-led stays.',
      image: 'assets/images/destination.webp',
      imageAlt: 'Palm-lined resort pool at sunset beside the Nile',
      subcategories: [
        { id: 'beach', name: 'Beach & Seaside Resorts' },
        { id: 'island', name: 'Island & Tropical Resorts' },
        { id: 'mountain', name: 'Mountain & Hill Resorts' },
        { id: 'riverside', name: 'Lakeside & Riverside Resorts' },
        { id: 'desert', name: 'Desert & Wilderness Resorts' }
      ],
      credit: { name: '2H Media on Unsplash', url: 'https://unsplash.com/photos/8dvES21K4ug' }
    },
    {
      id: 'nature',
      name: 'Nature & Adventure',
      description: 'Wild landscapes, forest retreats and outdoor stays.',
      image: 'assets/images/nature.webp',
      imageAlt: 'A timber cabin in a green meadow beneath a mountain',
      subcategories: [
        { id: 'safari', name: 'Jungle & Wildlife Safari Lodges' },
        { id: 'forest', name: 'Forest Retreats' },
        { id: 'eco', name: 'Eco Resorts' },
        { id: 'adventure', name: 'Adventure & Outdoor Stays' },
        { id: 'farm', name: 'Farm & Village Stays' }
      ],
      credit: { name: 'Yousef Salhamoud on Unsplash', url: 'https://unsplash.com/photos/j0M14wYc1_A' }
    },
    {
      id: 'heritage',
      name: 'Heritage & Culture',
      description: 'Historic architecture and culturally rooted hospitality.',
      image: 'assets/images/heritage.webp',
      imageAlt: 'Ornate historic Indian palace courtyard in warm sandstone',
      subcategories: [
        { id: 'palace', name: 'Palace & Royal Heritage Hotels' },
        { id: 'fort', name: 'Fort & Historical Stays' },
        { id: 'indian', name: 'Traditional Indian Architecture' },
        { id: 'cultural', name: 'Cultural & Ethnic Resorts' },
        { id: 'colonial', name: 'Colonial & Vintage Boutique Hotels' }
      ],
      credit: { name: 'Aditya Parikh on Unsplash', url: 'https://unsplash.com/photos/QDz1IHgGO18' }
    },
    {
      id: 'wellness',
      name: 'Luxury & Wellness',
      description: 'Private retreats, refined resorts and restorative spaces.',
      image: 'assets/images/wellness.webp',
      imageAlt: 'A tranquil indoor pool framed by warm timber and tall windows',
      subcategories: [
        { id: 'ultra-luxury', name: 'Ultra-Luxury Resorts' },
        { id: 'spa', name: 'Spa & Wellness Retreats' },
        { id: 'villa', name: 'Private Villas & Pool Resorts' },
        { id: 'romantic', name: 'Romantic & Honeymoon Resorts' },
        { id: 'lifestyle', name: 'Premium Lifestyle Resorts' }
      ],
      credit: { name: 'Antonio Araujo on Unsplash', url: 'https://unsplash.com/photos/1DKlZVunUNM' }
    },
    {
      id: 'city',
      name: 'City & Business',
      description: 'Urban hospitality for work and city exploration.',
      image: 'assets/images/city.webp',
      imageAlt: 'A contemporary hotel lobby with warm wood walls and lounge seating',
      subcategories: [
        { id: 'business', name: 'Business & Corporate Hotels' },
        { id: 'boutique', name: 'City Boutique Hotels' },
        { id: 'airport', name: 'Airport & Transit Hotels' },
        { id: 'mice', name: 'Convention & MICE Hotels' },
        { id: 'extended', name: 'Extended-Stay Hotels' }
      ],
      credit: { name: 'Frames For Your Heart on Unsplash', url: 'https://unsplash.com/photos/zSG-kd-L6vw' }
    },
    {
      id: 'leisure',
      name: 'Leisure & Experiential',
      description: 'Distinctive stays shaped by activities and occasions.',
      image: 'assets/images/leisure.webp',
      imageAlt: 'A canvas glamping tent on a timber deck among forest trees',
      subcategories: [
        { id: 'family', name: 'Family & Theme Resorts' },
        { id: 'golf', name: 'Golf & Sports Resorts' },
        { id: 'waterpark', name: 'Waterpark Resorts' },
        { id: 'wedding', name: 'Wedding & Event Destinations' },
        { id: 'glamping', name: 'Glamping & Unique Stays' }
      ],
      credit: { name: 'Glamping photography on Unsplash', url: 'https://unsplash.com/photos/oWAKjj19SFc' }
    }
  ],

  // Add real entries here. Use status "live" only once a real URL is available.
  // Example shape (leave URLs empty for concepts that are not yet published):
  // { id: 'unique-id', name: 'Design name', categoryId: 'destination',
  //   subcategoryId: 'beach', previewImage: 'assets/images/design.webp',
  //   previewUrl: '', liveUrl: '', tags: ['Beachfront'], status: 'concept' }
  designs: [
    {
      id: 'shivshrushti-agro-tourism',
      name: 'Shivshrushti Agro Tourism',
      categoryId: 'destination',
      subcategoryId: 'riverside',
      previewImage: '../destination-landscape/lakeside-riverside-resorts/shivshrushti-agro-tourism/assets/images/sahyadri.webp',
      previewUrl: '',
      liveUrl: '',
      tags: ['Lakeside', 'Agro tourism', 'Sahyadri'],
      status: 'concept'
    },
    {
      id: 'serein-coast',
      name: 'Serein Coast',
      categoryId: 'destination',
      subcategoryId: 'beach',
      previewImage: '../destination-landscape/beach-seaside-resorts/beach-resort-01/assets/images/evening-coast.webp',
      previewUrl: 'https://abhisheksonawane97.github.io/hotel-design-library/destination-landscape/beach-seaside-resorts/beach-resort-01/',
      liveUrl: 'https://abhisheksonawane97.github.io/hotel-design-library/destination-landscape/beach-seaside-resorts/beach-resort-01/',
      tags: ['Coastal', 'Beachfront', 'Editorial'],
      status: 'live'
    }
  ]
};
