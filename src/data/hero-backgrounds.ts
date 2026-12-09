export type HeroBackgroundSlide = {
  destination: string;
  imagePath: string;
  photoCreditKey: string;
  displayOrder: number;
  isActive: boolean;
  displayDurationMs: number;
  overlayIntensity?: number;
};

export type HeroBackgroundRegion = {
  code: string;
  name: string;
  slides: HeroBackgroundSlide[];
};

// Keep image paths tied to entries in destination-photo-credits.json. New
// state collections can be added here when locally stored, credited images
// are added to public/images/destinations.
export const heroBackgroundRegions: Record<string, HeroBackgroundRegion> = {
  "himachal-pradesh": {
    code: "HP",
    name: "Himachal Pradesh",
    slides: [
      {
        destination: "Manali",
        imagePath: "/images/destinations/manali/old-manali.webp",
        photoCreditKey: "manali/old-manali.jpg",
        displayOrder: 1,
        isActive: true,
        displayDurationMs: 7000,
      },
      {
        destination: "Spiti Valley",
        imagePath: "/images/destinations/spiti-valley/key-monastery-spiti.webp",
        photoCreditKey: "spiti-valley/key-monastery-spiti.jpg",
        displayOrder: 2,
        isActive: true,
        displayDurationMs: 7000,
      },
      {
        destination: "Kasol",
        imagePath: "/images/destinations/kasol/manikaran-sahib.webp",
        photoCreditKey: "kasol/manikaran-sahib.jpg",
        displayOrder: 3,
        isActive: true,
        displayDurationMs: 7000,
      },
      {
        destination: "Shimla",
        imagePath: "/images/destinations/shimla/ridge.webp",
        photoCreditKey: "shimla/ridge.jpg",
        displayOrder: 4,
        isActive: true,
        displayDurationMs: 7000,
      },
      {
        destination: "Dharamshala",
        imagePath: "/images/destinations/dharamshala/mcleodganj.webp",
        photoCreditKey: "dharamshala/mcleodganj.jpg",
        displayOrder: 5,
        isActive: true,
        displayDurationMs: 7000,
      },
    ],
  },
};
