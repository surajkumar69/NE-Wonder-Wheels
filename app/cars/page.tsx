import type { Metadata } from "next";
import Link from "next/link";
import { Car, ArrowRight, Bike } from "lucide-react";
import { CARS } from "@/lib/vehicles";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { VehicleCard } from "@/components/VehicleCard";
import { MountainDivider } from "@/components/MountainDivider";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Self-Drive Car Rental in Guwahati",
  description:
    "Rent self-drive cars in Guwahati with N E Wonder Wheels. Explore Tata Curvv, Hyundai Creta, and Maruti Swift Dzire for Northeast India road trips. Book on WhatsApp: 9435037043.",
  openGraph: {
    title: "Self-Drive Car Rental in Guwahati | N E Wonder Wheels",
    description:
      "Tata Curvv, Hyundai Creta, and Maruti Swift Dzire available for self-drive enquiries in Silpukhuri, Guwahati.",
    images: [{ url: "/images/car-tata-curvv.webp", width: 1152, height: 864 }],
  },
};

export default function CarsPage() {
  const waHref = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to enquire about self-drive car rental availability and pricing in Guwahati.`
  );

  return (
    <>
      {/* Page Banner */}
      <section className="relative bg-brand-gradient text-white pt-14 pb-20 sm:pt-18 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0b1f33]/35"
        />
        <div className="relative max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/80 mb-4">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-semibold">Car Rental</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] mb-4">
              <Car className="w-3.5 h-3.5 text-[#7BE043]" aria-hidden="true" />
              Self-Drive Cars • Guwahati
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Self-Drive Car Rental
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Explore Assam and Northeast India at your own pace. Choose from our three listed
              self-drive car models — displayed individually below. Rental rates and exact
              specifications are shared directly on WhatsApp.
            </p>
          </div>
        </div>
        <MountainDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0" />
      </section>

      {/* Cars Grid */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CARS.map((car, index) => (
              <VehicleCard key={car.id} vehicle={car} priority={index < 2} />
            ))}
          </div>

          {/* Transparent Pricing & Booking Note */}
          <div className="mt-14 rounded-3xl bg-[#f4f8fc] border border-[#dce8f2] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-[#102B45]">
                Need current car rental pricing or date availability?
              </h2>
              <p className="mt-2 text-sm text-[#445B73] leading-relaxed">
                Message us on WhatsApp with your travel dates and preferred model (Tata Curvv,
                Hyundai Creta, or Maruti Swift Dzire). All booking requests require confirmation
                from N E Wonder Wheels.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp-btn text-white text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>
              <Link
                href="/booking?category=car"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-sm font-semibold hover:bg-[#075A9C]/5 transition-colors"
              >
                <span>Open Booking Form</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Cross-link to Bikes */}
          <div className="mt-10 text-center">
            <Link
              href="/bikes"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#188B35] hover:text-[#075A9C] transition-colors"
            >
              <Bike className="w-4 h-4" aria-hidden="true" />
              <span>Looking for Royal Enfield motorcycles instead? Explore Bike Rental</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
