import type { Metadata } from "next";
import Link from "next/link";
import { Bike, ArrowRight, Car } from "lucide-react";
import { BIKES } from "@/lib/vehicles";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { VehicleCard } from "@/components/VehicleCard";
import { MountainDivider } from "@/components/MountainDivider";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Self-Drive Bike Rental in Guwahati | Royal Enfield",
  description:
    "Rent Royal Enfield self-drive bikes in Guwahati with N E Wonder Wheels — Royal Enfield 450, Royal Enfield 440, and Royal Enfield 411 for Northeast India mountain roads.",
  openGraph: {
    title: "Self-Drive Bike Rental in Guwahati | N E Wonder Wheels",
    description:
      "Royal Enfield 450, 440, and 411 available for self-drive booking enquiries from Silpukhuri, Guwahati.",
    images: [{ url: "/images/bike-royal-enfield-450.webp", width: 1152, height: 864 }],
  },
};

export default function BikesPage() {
  const waHref = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to enquire about Royal Enfield self-drive bike rental availability and pricing in Guwahati.`
  );

  return (
    <>
      {/* Page Banner */}
      <section className="relative bg-gradient-to-br from-[#102B45] via-[#075A9C] to-[#188B35] text-white pt-14 pb-20 sm:pt-18 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0b1f33]/28"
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
              <li className="text-white font-semibold">Bike Rental</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] mb-4">
              <Bike className="w-3.5 h-3.5 text-[#7BE043]" aria-hidden="true" />
              Royal Enfield Fleet • Guwahati
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Self-Drive Bike Rental
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Ride the winding mountain roads, misty valleys, and green forests of Northeast India
              on a Royal Enfield. Explore our three listed models below and message us directly on
              WhatsApp for availability and current rates.
            </p>
          </div>
        </div>
        <MountainDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0" />
      </section>

      {/* Bikes Grid */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BIKES.map((bike, index) => (
              <VehicleCard key={bike.id} vehicle={bike} priority={index < 2} />
            ))}
          </div>

          {/* Transparent Pricing & Booking Note */}
          <div className="mt-14 rounded-3xl bg-[#f1f8f3] border border-[#cde4d2] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-[#102B45]">
                Ready to ride from Guwahati into the hills?
              </h2>
              <p className="mt-2 text-sm text-[#3c5646] leading-relaxed">
                Send your travel dates and preferred model (Royal Enfield 450, Royal Enfield 440,
                or Royal Enfield 411) on WhatsApp. Tariff, gear availability, and required
                documents are confirmed directly by our team.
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
                href="/booking?category=bike"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#188B35]/30 bg-white text-[#188B35] text-sm font-semibold hover:bg-[#188B35]/5 transition-colors"
              >
                <span>Open Booking Form</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Cross-link to Cars */}
          <div className="mt-10 text-center">
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#075A9C] hover:text-[#188B35] transition-colors"
            >
              <Car className="w-4 h-4" aria-hidden="true" />
              <span>Prefer a self-drive car? Explore Car Rental</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
