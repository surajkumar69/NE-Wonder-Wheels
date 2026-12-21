export type VehicleCategory = "car" | "bike";

export interface VehicleSpecField {
  label: string;
  /** Keep null until official specifications are supplied by N E Wonder Wheels */
  value: string | null;
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  categoryLabel: "Car Rental" | "Bike Rental";
  vehicleType: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  isRealPhoto?: boolean;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  /** Editable pricing fields — leave null until official rates are provided */
  pricing: {
    dailyRate: string | null;
    securityDeposit: string | null;
    rateNote: string;
  };
  /** Editable specifications — leave values null until supplied */
  specs: VehicleSpecField[];
  summary: string;
  idealFor: string;
  featured: boolean;
}

/**
 * Editable Vehicle Fleet Data — N E Wonder Wheels (Guwahati, Assam)
 *
 * To update pricing or specifications later, simply replace `null` values with
 * verified strings (e.g., dailyRate: "₹2,500 / day", value: "Manual").
 * Do not substitute or remove exact vehicle models.
 */
export const VEHICLES: Vehicle[] = [
  // =====================
  // SELF-DRIVE CARS
  // =====================
  {
    id: "car-tata-curvv",
    slug: "tata-curvv",
    name: "Tata Curvv",
    brand: "Tata Motors",
    category: "car",
    categoryLabel: "Car Rental",
    vehicleType: "Self-Drive Car",
    image: "/images/car-tata-curvv-real.webp",
    imageAlt:
      "Actual side-profile photograph of the red Tata Curvv coupe-SUV with gloss black cladding, rear spoiler, and machined alloy wheels available at N E Wonder Wheels in Guwahati",
    imageFit: "contain",
    isRealPhoto: true,
    secondaryImage: "/images/car-tata-curvv.webp",
    secondaryImageAlt:
      "Illustrative AI-generated Tata Curvv coupe-SUV parked on a scenic Northeast India mountain highway with lush green Himalayan mountains, waterfall, and turquoise blue river behind it",
    pricing: {
      dailyRate: null,
      securityDeposit: null,
      rateNote: "Pricing shared upon enquiry on WhatsApp.",
    },
    specs: [
      { label: "Transmission", value: null },
      { label: "Fuel Type", value: null },
      { label: "Seating Capacity", value: null },
      { label: "Model / Variant", value: null },
      { label: "Pickup Hub", value: "Silpukhuri, Guwahati" },
    ],
    summary:
      "Available for self-drive booking from Guwahati for independent journeys across Assam and Northeast India's scenic mountain routes.",
    idealFor: "Highway & hill drives across Northeast India",
    featured: true,
  },
  {
    id: "car-hyundai-creta",
    slug: "hyundai-creta",
    name: "Hyundai Creta",
    brand: "Hyundai",
    category: "car",
    categoryLabel: "Car Rental",
    vehicleType: "Self-Drive Car",
    image: "/images/car-hyundai-creta.webp",
    imageAlt:
      "Atlas white Hyundai Creta parked along a scenic curved mountain riverbank road in Northeast India surrounded by emerald green mountains, blue river, and cascading waterfall",
    pricing: {
      dailyRate: null,
      securityDeposit: null,
      rateNote: "Pricing shared upon enquiry on WhatsApp.",
    },
    specs: [
      { label: "Transmission", value: null },
      { label: "Fuel Type", value: null },
      { label: "Seating Capacity", value: null },
      { label: "Model / Variant", value: null },
      { label: "Pickup Hub", value: "Silpukhuri, Guwahati" },
    ],
    summary:
      "Available for self-drive rental from Guwahati for travellers, tourists, and local customers exploring mountain roads and valley highways.",
    idealFor: "Mountain trips, family drives & valley exploration",
    featured: true,
  },
  {
    id: "car-maruti-swift-dzire",
    slug: "maruti-swift-dzire",
    name: "Maruti Swift Dzire",
    brand: "Maruti Suzuki",
    category: "car",
    categoryLabel: "Car Rental",
    vehicleType: "Self-Drive Car",
    image: "/images/car-maruti-swift-dzire.webp",
    imageAlt:
      "Pearl white Maruti Swift Dzire compact sedan parked on a winding mountain road overlooking a green valley, waterfall, and crystal-clear blue river in Northeast India",
    pricing: {
      dailyRate: null,
      securityDeposit: null,
      rateNote: "Pricing shared upon enquiry on WhatsApp.",
    },
    specs: [
      { label: "Transmission", value: null },
      { label: "Fuel Type", value: null },
      { label: "Seating Capacity", value: null },
      { label: "Model / Variant", value: null },
      { label: "Pickup Hub", value: "Silpukhuri, Guwahati" },
    ],
    summary:
      "Available for self-drive rental from Guwahati for city travel, airport transfers by self-drive, and relaxed scenic road trips across the Northeast.",
    idealFor: "City drives, outstation travel & scenic touring",
    featured: true,
  },

  // =====================
  // SELF-DRIVE BIKES
  // =====================
  {
    id: "bike-royal-enfield-450",
    slug: "royal-enfield-450",
    name: "Royal Enfield 450",
    brand: "Royal Enfield",
    category: "bike",
    categoryLabel: "Bike Rental",
    vehicleType: "Self-Drive Bike",
    image: "/images/bike-royal-enfield-450.webp",
    imageAlt:
      "White Royal Enfield 450 adventure motorcycle parked on a scenic mountain road curve in Northeast India overlooking misty emerald green hills, waterfall, and turquoise blue river",
    pricing: {
      dailyRate: null,
      securityDeposit: null,
      rateNote: "Pricing shared upon enquiry on WhatsApp.",
    },
    specs: [
      { label: "Engine / Displacement", value: null },
      { label: "Transmission", value: null },
      { label: "Fuel Type", value: null },
      { label: "Riding Gear / Helmet", value: null },
      { label: "Pickup Hub", value: "Silpukhuri, Guwahati" },
    ],
    summary:
      "Available for self-drive bike rental from Guwahati for riders setting out across winding hill highways and mountain landscapes of Northeast India.",
    idealFor: "Long-distance mountain touring & adventure routes",
    featured: true,
  },
  {
    id: "bike-royal-enfield-440",
    slug: "royal-enfield-440",
    name: "Royal Enfield 440",
    brand: "Royal Enfield",
    category: "bike",
    categoryLabel: "Bike Rental",
    vehicleType: "Self-Drive Bike",
    image: "/images/bike-royal-enfield-440.webp",
    imageAlt:
      "Trail blue Royal Enfield 440 motorcycle parked beside a curved mountain asphalt road in Northeast India with lush green forests, cascading waterfall, and crystal-clear blue river",
    pricing: {
      dailyRate: null,
      securityDeposit: null,
      rateNote: "Pricing shared upon enquiry on WhatsApp.",
    },
    specs: [
      { label: "Engine / Displacement", value: null },
      { label: "Transmission", value: null },
      { label: "Fuel Type", value: null },
      { label: "Riding Gear / Helmet", value: null },
      { label: "Pickup Hub", value: "Silpukhuri, Guwahati" },
    ],
    summary:
      "Available for self-drive bike rental from Guwahati for agile hill rides, weekend getaways, and scenic valley routes.",
    idealFor: "Hill roads, weekend rides & regional exploration",
    featured: true,
  },
  {
    id: "bike-royal-enfield-411",
    slug: "royal-enfield-411",
    name: "Royal Enfield 411",
    brand: "Royal Enfield",
    category: "bike",
    categoryLabel: "Bike Rental",
    vehicleType: "Self-Drive Bike",
    image: "/images/bike-royal-enfield-411.webp",
    imageAlt:
      "Glacier white Royal Enfield 411 adventure motorcycle parked on a misty mountain pass road in Northeast India framed by green Himalayan peaks, waterfall, and blue river below",
    pricing: {
      dailyRate: null,
      securityDeposit: null,
      rateNote: "Pricing shared upon enquiry on WhatsApp.",
    },
    specs: [
      { label: "Engine / Displacement", value: null },
      { label: "Transmission", value: null },
      { label: "Fuel Type", value: null },
      { label: "Riding Gear / Helmet", value: null },
      { label: "Pickup Hub", value: "Silpukhuri, Guwahati" },
    ],
    summary:
      "Available for self-drive bike rental from Guwahati for classic mountain-road touring through green hills, misty passes, and river valleys.",
    idealFor: "Classic touring & Northeast mountain circuits",
    featured: true,
  },
];

export const CARS = VEHICLES.filter((v) => v.category === "car");
export const BIKES = VEHICLES.filter((v) => v.category === "bike");

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}

export function getVehiclesByCategory(category: VehicleCategory): Vehicle[] {
  return VEHICLES.filter((v) => v.category === category);
}
