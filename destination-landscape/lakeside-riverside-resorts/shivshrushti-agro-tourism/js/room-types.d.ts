export interface RoomImage {
  src: string;
  alt: string;
  caption: string;
}

export interface RoomFeature {
  art: string;
  title: string;
  description: string;
}

export interface RoomPolicy {
  title: string;
  description: string;
}

export interface PackageStatus {
  title: string;
  description: string;
}

export interface RoomDetail {
  slug: string;
  name: string;
  bookingName: string;
  descriptor: string;
  description: string;
  introductionTitle: string;
  heroImages: RoomImage[];
  introductionImage: RoomImage;
  highlights: RoomFeature[];
  amenities: RoomFeature[];
  gallery: RoomImage[];
  experience: {
    title: string;
    description: string;
    image: RoomImage;
    art: string;
  };
  packageInformation: PackageStatus[];
  policies: RoomPolicy[];
  bookingUrl: string;
}
