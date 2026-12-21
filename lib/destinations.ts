export interface Destination {
  slug: string;
  name: string;
  landmark: string;
  state: string;
  regionTag: string;
  image: string;
  imageAlt: string;
  description: string;
  featured: boolean;
}

export const DESTINATIONS: Destination[] = [
  {
    slug: "anini",
    name: "Anini",
    landmark: "Chigu Camp",
    state: "Arunachal Pradesh",
    regionTag: "Dibang Valley",
    image: "/images/dest-anini-chigu-camp.webp",
    imageAlt:
      "Actual photograph of Chigu Camp in Anini, Dibang Valley, Arunachal Pradesh — iconic row of red A-frame wooden cottages and thatched pavilion beneath snow-dusted Himalayan mountain walls under a crisp blue sky",
    description:
      "Iconic red A-frame cottages, wooden boardwalks, and towering snow-dusted mountains at Chigu Camp nestled deep inside Arunachal's Dibang Valley.",
    featured: true,
  },
  {
    slug: "mechuka",
    name: "Mechuka",
    landmark: "Mechuka Valley",
    state: "Arunachal Pradesh",
    regionTag: "Shi Yomi",
    image: "/images/dest-mechuka.webp",
    imageAlt:
      "Real panoramic photograph of Mechuka Valley in Arunachal Pradesh showing rolling green meadows, the winding Siyom River, distant mountain town, and blue Eastern Himalayan peaks",
    description:
      "Sweeping green alpine pastures, the winding Siyom River, traditional wooden villages, and snow-dusted Himalayan horizons.",
    featured: true,
  },
  {
    slug: "tawang",
    name: "Tawang",
    landmark: "Madhuri Lake",
    state: "Arunachal Pradesh",
    regionTag: "Eastern Himalayas",
    image: "/images/dest-tawang-madhuri-lake.webp",
    imageAlt:
      "Madhuri Lake (Shonga-tser Lake) near Tawang, Arunachal Pradesh with weathered tree trunks rising from serene blue water framed by snow-dusted Himalayan mountains",
    description:
      "High-altitude mountain serenity at Madhuri Lake (Shonga-tser Lake), framed by glassy alpine waters, pine slopes, and rugged peaks.",
    featured: true,
  },
  {
    slug: "sikkim",
    name: "Sikkim",
    landmark: "Gurudongmar Lake",
    state: "Sikkim",
    regionTag: "North Sikkim",
    image: "/images/dest-sikkim-gurudongmar-lake.webp",
    imageAlt:
      "Gurudongmar Lake in North Sikkim — crystalline turquoise high-altitude glacial lake reflecting snow-capped Himalayan mountains with prayer flags along the shoreline",
    description:
      "Breathtaking high-altitude glacial scenery at Gurudongmar Lake, ringed by snow-covered Eastern Himalayan peaks and prayer flags.",
    featured: true,
  },
  {
    slug: "umrangso",
    name: "Umrangso",
    landmark: "Golf Field",
    state: "Assam",
    regionTag: "Dima Hasao",
    image: "/images/dest-umrangso-golf-field.webp",
    imageAlt:
      "Actual photograph of Umrangso Golf Field in Dima Hasao, Assam showing the sweeping lakeside golf ground overlooking the deep blue Kopili reservoir lake, distant hills, and cottages under a clear blue sky",
    description:
      "Rolling emerald highland fairways and breezy hillside panoramas overlooking the calm blue reservoir waters of Dima Hasao.",
    featured: true,
  },
  {
    slug: "cherrapunji",
    name: "Cherrapunji",
    landmark: "Cherrapunji Falls",
    state: "Meghalaya",
    regionTag: "East Khasi Hills",
    image: "/images/dest-cherrapunji-falls.webp",
    imageAlt:
      "Towering multi-tiered white waterfall cascading down steep emerald jungle cliffs into a misty turquoise plunge pool in Cherrapunji, Meghalaya",
    description:
      "Dramatic mist-draped canyons and towering waterfalls plunging down vibrant emerald cliffs across Sohra's rain-kissed highlands.",
    featured: true,
  },
  {
    slug: "shillong",
    name: "Shillong",
    landmark: "Pine Hills & Lake",
    state: "Meghalaya",
    regionTag: "Khasi Highlands",
    image: "/images/dest-shillong.webp",
    imageAlt:
      "Scenic misty pine-covered hills overlooking a serene blue highland lake near Shillong, Meghalaya under soft golden morning sunlight",
    description:
      "A classic weekend drive from Guwahati through winding hill highways, pine forests, cool mountain air, and tranquil blue lakes.",
    featured: true,
  },
  {
    slug: "dawki-river",
    name: "Dawki River",
    landmark: "Umngot River",
    state: "Meghalaya",
    regionTag: "West Jaintia Hills",
    image: "/images/dest-dawki-river.webp",
    imageAlt:
      "Boats gliding across the crystal-clear emerald-turquoise waters of the Umngot (Dawki) River in Meghalaya framed by rocky gorge cliffs and lush green forest",
    description:
      "Famous for its glass-like emerald waters, wooden country boats, and dramatic rocky gorges along the scenic drive from Shillong.",
    featured: true,
  },
  {
    slug: "kaziranga-national-park",
    name: "Kaziranga National Park",
    landmark: "One-Horned Rhinoceros",
    state: "Assam",
    regionTag: "Wildlife Highway",
    image: "/images/dest-kaziranga-rhino.webp",
    imageAlt:
      "Indian greater one-horned rhinoceros standing in sunlit tall elephant grass wetlands beside a calm reflecting pool in Kaziranga National Park, Assam",
    description:
      "Assam's iconic floodplain sanctuary — home to the majestic greater one-horned rhinoceros amid golden-green elephant grass wetlands.",
    featured: true,
  },
  {
    slug: "manas-national-park",
    name: "Manas National Park",
    landmark: "Wild Elephants",
    state: "Assam",
    regionTag: "Himalayan Foothills",
    image: "/images/dest-manas-elephant.webp",
    imageAlt:
      "Wild Asian elephants walking across misty tall grasslands along a crystal-clear riverbank in Manas National Park, Assam with forested Himalayan foothills behind",
    description:
      "Lush grasslands, clear foothill rivers, and serene wilderness sightings of wild Asian elephants along the Assam-Bhutan borderlands.",
    featured: true,
  },
];
