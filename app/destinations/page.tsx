import type { Metadata } from "next";
import Link from "next/link";
import { Mountain, Car, Bike, ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/lib/destinations";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { DestinationCard } from "@/components/DestinationCard";
import { MountainDivider } from "@/components/MountainDivider";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Northeast India Road-Trip Destinations",
  description:
    "Explore iconic self-drive destinations from Guwahati with N E Wonder Wheels: Anini (Chigu Camp), Mechuka, Tawang (Madhuri Lake), Sikkim (Gurudongmar Lake), Umrangso Golf Field, Cherrapunji Falls, Shillong, Dawki River, Kaziranga National Park, and Manas National Park.",
  openGraph: {
    title: "Northeast India Destinations | N E Wonder Wheels",
    description:
      "Plan your self-drive car or bike journey from Guwahati to Anini, Mechuka, Tawang, Sikkim, Umrangso, Cherrapunji, Shillong, Dawki River, Kaziranga & Manas.",
    images: [{ url: "/images/dest-dawki-river.webp", width: 1152, height: 864 }],
  },
};

export default function DestinationsPage() {
  const waHref = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I am planning a Northeast India self-drive road trip from Guwahati. Please help me check vehicle availability.`
  );

  return (
    <>
      {/* Page Banner */}
      <section className="relative bg-gradient-to-br from-[#102B45] via-[#075A9C] to-[#188B35] text-white pt-14 pb-20 sm:pt-18 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-[#0b1f33]/32" />
        <div className="relative max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/80 mb-4">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-semibold">Destinations</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] mb-4">
              <Mountain className="w-3.5 h-3.5 text-[#7BE043]" aria-hidden="true" />
              From Guwahati Across Northeast India
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Iconic Road-Trip Destinations
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Discover glacial Himalayan lakes, remote alpine valleys, cascading waterfalls, lush
              highland fields, and Assam&apos;s legendary wildlife sanctuaries — all on your own
              self-drive schedule from Guwahati.
            </p>
          </div>
        </div>
        <MountainDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0" />
      </section>

      {/* Destinations Grid */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {DESTINATIONS.map((dest, idx) => (
              <DestinationCard key={dest.slug} destination={dest} priority={idx < 3} />
            ))}
          </div>

          <p className="mt-8 text-xs text-[#60778e] text-center max-w-4xl mx-auto leading-relaxed">
            Please check current road conditions, permits (such as Inner Line Permits where
            applicable), and seasonal safari timings before planning your route. Anini (Chigu
            Camp), Umrangso (Golf Field), and Dawki River photos supplied by N E Wonder Wheels.
            Tawang (Madhuri Lake) and Sikkim (Gurudongmar Lake) images are illustrative
            AI-generated editorial visuals. Destination photographs for Mechuka (Quentin Talon &amp;
            Mario Geiger, CC BY-SA 3.0), Cherrapunji / Nohkalikai Falls (Vikramjit Kakati, CC BY-SA
            4.0), Shillong / Umiam Lake (Mohit28892, CC0), Kaziranga National Park (Joydeep
            Chakraborty, CC BY-SA 4.0), and Manas National Park (Devarshi.talukdar.9, CC BY-SA 4.0)
            are sourced from Wikimedia Commons.
          </p>

          {/* CTA Banner */}
          <div className="mt-14 rounded-3xl bg-[#102B45] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to pick your vehicle for the journey?
              </h2>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">
                Start from Silpukhuri, Guwahati with a self-drive car (Tata Curvv, Hyundai Creta,
                Maruti Swift Dzire) or Royal Enfield motorcycle (450, 440, 411). Message us directly
                to confirm availability for your travel route.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp-btn text-white text-sm font-bold shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Plan on WhatsApp</span>
              </a>
              <Link
                href="/cars"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/12 border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                <Car className="w-4 h-4" aria-hidden="true" />
                <span>Cars</span>
              </Link>
              <Link
                href="/bikes"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/12 border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                <Bike className="w-4 h-4" aria-hidden="true" />
                <span>Bikes</span>
              </Link>
              <Link
                href="/booking"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-brand-btn text-white text-sm font-bold"
              >
                <span>Booking Form</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
