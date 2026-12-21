import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Compass, Car, Bike, ArrowRight, ShieldCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { MountainDivider } from "@/components/MountainDivider";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about N E Wonder Wheels — a self-drive car and bike rental service based in Silpukhuri, Guwahati, Assam for travellers exploring Northeast India.",
};

export default function AboutPage() {
  const waHref = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to know more about your self-drive car and bike rental service in Guwahati.`
  );

  return (
    <>
      {/* Banner */}
      <section className="relative bg-brand-gradient text-white pt-14 pb-20 sm:pt-18 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-[#0b1f33]/35" />
        <div className="relative max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/80 mb-4">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white hover:underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-semibold">About Us</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] mb-4">
              <Compass className="w-3.5 h-3.5 text-[#7BE043]" aria-hidden="true" />
              Guwahati, Assam
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              About N E Wonder Wheels
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Your local starting point in Guwahati for independent self-drive car and bike
              journeys across Northeast India.
            </p>
          </div>
        </div>
        <MountainDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0" />
      </section>

      {/* Main Story */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188B35]">
              Our Purpose
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight leading-tight">
              Built for Independent Exploration of Northeast India
            </h2>
            <p className="text-sm sm:text-base text-[#445B73] leading-relaxed">
              Based at <strong>{BUSINESS.address.full}</strong>,{" "}
              <strong>{BUSINESS.name}</strong> provides self-drive bike and car rental services for
              tourists, travellers, and local customers in Guwahati.
            </p>
            <p className="text-sm sm:text-base text-[#445B73] leading-relaxed">
              Northeast India is best experienced at your own rhythm — stopping by misty mountain
              overlooks, listening to cascading waterfalls, following crystal-clear blue rivers,
              and taking the scenic road whenever curiosity calls. We offer self-drive cars and
              Royal Enfield motorcycles so you can travel without rigid schedules.
            </p>
            <p className="text-sm sm:text-base text-[#445B73] leading-relaxed">
              Our communication is simple and direct: browse the exact vehicle models on our
              website, send your trip dates on WhatsApp, and confirm availability, rates, and
              requirements directly with our Guwahati team.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/cars"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-btn text-white text-sm font-bold shadow-sm"
              >
                <Car className="w-4 h-4" aria-hidden="true" />
                <span>Explore Cars</span>
              </Link>
              <Link
                href="/bikes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#188B35] text-white text-sm font-bold shadow-sm hover:bg-[#14752c] transition-colors"
              >
                <Bike className="w-4 h-4" aria-hidden="true" />
                <span>Explore Bikes</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-3xl border border-[#dce8f2] shadow-[0_14px_38px_-18px_rgba(16,43,69,0.22)]">
              <img
                src="/images/northeast-mountain-road.webp"
                alt="Winding scenic highway through emerald green mountains beside a turquoise river and waterfall in Northeast India"
                width={1344}
                height={756}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>

            <div className="bg-white rounded-3xl border border-[#dce8f2] p-5 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
              <img
                src="/images/logo-transparent.webp"
                alt="N E Wonder Wheels official logo"
                width={220}
                height={133}
                loading="lazy"
                className="h-20 w-auto object-contain shrink-0"
              />
              <div className="text-center sm:text-left">
                <p className="text-sm font-bold text-[#102B45]">{BUSINESS.name}</p>
                <p className="text-xs font-semibold text-[#188B35] mt-0.5">{BUSINESS.tagline}</p>
                <p className="text-xs text-[#526a82] mt-1.5 leading-relaxed">
                  {BUSINESS.address.full}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values / Fleet Overview */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f4f8fc] border-y border-[#e1ecf5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white border border-[#dce8f2] p-7">
              <div className="w-11 h-11 rounded-2xl bg-[#075A9C]/10 text-[#075A9C] flex items-center justify-center mb-4">
                <Car className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#102B45] mb-2">Listed Car Fleet</h3>
              <ul className="text-sm text-[#445B73] space-y-1.5">
                <li>• Tata Curvv</li>
                <li>• Hyundai Creta</li>
                <li>• Maruti Swift Dzire</li>
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-[#dce8f2] p-7">
              <div className="w-11 h-11 rounded-2xl bg-[#188B35]/10 text-[#188B35] flex items-center justify-center mb-4">
                <Bike className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#102B45] mb-2">Listed Bike Fleet</h3>
              <ul className="text-sm text-[#445B73] space-y-1.5">
                <li>• Royal Enfield 450</li>
                <li>• Royal Enfield 440</li>
                <li>• Royal Enfield 411</li>
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-[#dce8f2] p-7">
              <div className="w-11 h-11 rounded-2xl bg-[#0799D5]/12 text-[#075A9C] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#102B45] mb-2">Direct &amp; Transparent</h3>
              <p className="text-sm text-[#445B73] leading-relaxed">
                No fake instant-booking confirmations or hidden listings. Talk directly with our
                Guwahati team to confirm real availability and current pricing.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-3xl bg-[#102B45] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Planning a road trip from Guwahati?
              </h2>
              <p className="mt-2 text-sm text-white/80 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#65B82E] shrink-0" aria-hidden="true" />
                {BUSINESS.address.full}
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
                <span>Book on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/12 border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                <span>Contact Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
