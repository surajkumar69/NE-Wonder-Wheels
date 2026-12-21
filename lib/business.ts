export const BUSINESS = {
  name: "N E Wonder Wheels",
  tagline: "Bike & Car Rental | Self Drive",
  phone: "9435037043",
  phoneDisplay: "+91 94350 37043",
  phoneTel: "tel:+919435037043",
  whatsappNumber: "919435037043",
  whatsappBaseUrl: "https://wa.me/919435037043",
  email: "ne.wonderwheels@gmail.com",
  emailHref: "mailto:ne.wonderwheels@gmail.com",
  address: {
    line1: "R R Palace, Silpukhuri",
    line2: "Behind Hotel Rhino",
    city: "Guwahati",
    postalCode: "781003",
    district: "Kamrup (M)",
    state: "Assam",
    full: "R R Palace, Silpukhuri, Behind Hotel Rhino, Guwahati, 781003, Kamrup (M), Assam.",
  },
  siteUrl: "https://newonderwheels.com",
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=R+R+Palace+Silpukhuri+Behind+Hotel+Rhino+Guwahati+781003+Assam",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Silpukhuri,+Behind+Hotel+Rhino,+Guwahati,+781003,+Assam&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${BUSINESS.whatsappBaseUrl}?text=${encoded}`;
}

export function buildVehicleWhatsAppUrl(vehicleName: string, category: "Car" | "Bike"): string {
  const message = [
    `Hello ${BUSINESS.name}!`,
    `I would like to enquire about self-drive availability and rental pricing for:`,
    `- Category: ${category}`,
    `- Vehicle: ${vehicleName}`,
    ``,
    `Please confirm availability, current rates, and booking requirements. Thank you!`,
  ].join("\n");
  return buildWhatsAppUrl(message);
}

export function buildBookingWhatsAppMessage(input: {
  customerName: string;
  mobileNumber: string;
  category: "Car" | "Bike";
  vehicleName: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  message?: string;
}): string {
  const lines = [
    `Hello ${BUSINESS.name}, I would like to request a self-drive vehicle booking:`,
    ``,
    `Name: ${input.customerName}`,
    `Mobile: ${input.mobileNumber}`,
    `Category: ${input.category}`,
    `Vehicle: ${input.vehicleName}`,
    `Pickup Date: ${input.pickupDate}`,
    `Return Date: ${input.returnDate}`,
    `Pickup Location: ${input.pickupLocation}`,
  ];
  if (input.message && input.message.trim().length > 0) {
    lines.push(`Additional Message: ${input.message.trim()}`);
  }
  lines.push(``);
  lines.push(`Please confirm availability, rental tariff, and required documents.`);
  return lines.join("\n");
}
