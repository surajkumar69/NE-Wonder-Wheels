import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone, Tag, CalendarCheck, CheckCircle2, Info } from "lucide-react";
import { VEHICLES, getVehicleBySlug } from "@/lib/vehicles";
import { BUSINESS, buildVehicleWhatsAppUrl } from "@/lib/business";
import { VehicleCard } from "@/components/VehicleCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function generateStaticParams() {
  return VEHICLES.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return { title: "Vehicle Not Found" };

  return {
    title: `${vehicle.name} — Self-Drive ${vehicle.category === "car" ? "Car" : "Bike"} Rental in Guwahati`,
    description: `${vehicle.name} self-drive rental from N E Wonder Wheels, Silpukhuri, Guwahati. Contact us on WhatsApp (${BUSINESS.phone}) for availability, current rates, and specifications.`,
    openGraph: {
      title: `${vehicle.name} | N E Wonder Wheels`,
      description: `Self-drive ${vehicle.name} rental in Guwahati, Assam. Enquire on WhatsApp: ${BUSINESS.phone}.`,
      images: [{ url: vehicle.image, width: 1152, height: 864, alt: vehicle.imageAlt }],
    },
  };
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const isCar = vehicle.category === "car";
  const categoryHref = isCar ? "/cars" : "/bikes";
  const whatsappUrl = buildVehicleWhatsAppUrl(vehicle.name, isCar ? "Car" : "Bike");
  const related = VEHICLES.filter((v) => v.category === vehicle.category && v.id !== vehicle.id);

  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#526a82] mb-6">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#075A9C]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={categoryHref} className="hover:text-[#075A9C]">
                {vehicle.categoryLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#102B45] font-semibold">{vehicle.name}</li>
          </ol>
        </nav>

        <Link
          href={categoryHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075A9C] hover:text-[#188B35] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to {vehicle.categoryLabel}
        </Link>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Image */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className={`relative overflow-hidden rounded-3xl border border-[#dce8f2] shadow-[0_12px_36px_-18px_rgba(16,43,69,0.22)] ${
                vehicle.imageFit === "contain" ? "bg-[#102B45]" : "bg-[#eaf2f8]"
              }`}
            >
              {vehicle.imageFit === "contain" && (
                <img
                  src={vehicle.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-45"
                />
              )}
              <img
                src={vehicle.image}
                alt={vehicle.imageAlt}
                width={1152}
                height={864}
                fetchPriority="high"
                className={`relative w-full aspect-[4/3] ${
                  vehicle.imageFit === "contain" ? "object-contain" : "object-cover"
                }`}
              />
              {vehicle.isRealPhoto && (
                <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/92 text-[#102B45] shadow-sm">
                  Actual Fleet Photo
                </span>
              )}
            </div>
            <p className="text-xs text-[#60778e]">
              {vehicle.isRealPhoto
                ? `Actual photograph of the ${vehicle.name} provided by N E Wonder Wheels.`
                : `Illustrative AI-generated photograph of ${vehicle.name} against a Northeast India mountain landscape. Actual vehicle colour/variant availability is confirmed upon enquiry.`}
            </p>

            {vehicle.secondaryImage && (
              <div className="pt-2 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#075A9C]">
                  Scenic Mountain-Route Preview
                </p>
                <div className="overflow-hidden rounded-2xl border border-[#dce8f2] bg-[#eaf2f8] max-w-md">
                  <img
                    src={vehicle.secondaryImage}
                    alt={vehicle.secondaryImageAlt ?? `${vehicle.name} scenic preview`}
                    width={1152}
                    height={864}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <p className="text-[11px] text-[#60778e]">
                  Illustrative AI-generated mountain-road preview of {vehicle.name}.
                </p>
              </div>
            )}
          </div>

          {/* Info & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide mb-3 ${
                  isCar ? "bg-[#075A9C]/10 text-[#075A9C]" : "bg-[#188B35]/10 text-[#188B35]"
                }`}
              >
                {vehicle.categoryLabel}
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#0799D5]">
                {vehicle.brand}
              </p>
              <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight">
                {vehicle.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#445B73] leading-relaxed">
                {vehicle.summary}
              </p>
            </div>

            {/* Editable Pricing Box */}
            <div className="rounded-3xl bg-[#f4f8fc] border border-[#dce8f2] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B45]">
                  <Tag className="w-4 h-4 text-[#188B35]" aria-hidden="true" />
                  <span>Rental Price</span>
                </div>
                <span className="text-lg font-extrabold text-[#075A9C]">
                  {vehicle.pricing.dailyRate ?? "Available on Enquiry"}
                </span>
              </div>
              {vehicle.pricing.securityDeposit && (
                <div className="flex items-center justify-between gap-4 mt-2 pt-2 border-t border-[#e1ecf5] text-sm">
                  <span className="text-[#4a6278]">Security Deposit</span>
                  <span className="font-semibold text-[#102B45]">
                    {vehicle.pricing.securityDeposit}
                  </span>
                </div>
              )}
              <p className="mt-2.5 text-xs text-[#556d84]">{vehicle.pricing.rateNote}</p>
            </div>

            {/* Editable Specs Table */}
            <div className="rounded-3xl border border-[#dce8f2] bg-white overflow-hidden">
              <div className="px-5 py-3.5 bg-[#f8fbfe] border-b border-[#e5eef6]">
                <h2 className="text-sm font-bold text-[#102B45]">Vehicle Specifications</h2>
              </div>
              <dl className="divide-y divide-[#edf3f8] text-sm">
                <div className="px-5 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#526a82]">Model</dt>
                  <dd className="font-semibold text-[#102B45] text-right">{vehicle.name}</dd>
                </div>
                <div className="px-5 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#526a82]">Category</dt>
                  <dd className="font-semibold text-[#102B45] text-right">
                    {vehicle.vehicleType}
                  </dd>
                </div>
                {vehicle.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-5 py-3 flex items-center justify-between gap-4"
                  >
                    <dt className="text-[#526a82]">{spec.label}</dt>
                    <dd
                      className={`text-right ${
                        spec.value
                          ? "font-semibold text-[#102B45]"
                          : "text-xs font-medium text-[#6b8197]"
                      }`}
                    >
                      {spec.value ?? "Shared upon enquiry"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Ideal For */}
            <div className="flex items-center gap-2.5 text-sm text-[#35516c]">
              <CheckCircle2 className="w-4 h-4 text-[#188B35] shrink-0" aria-hidden="true" />
              <span>
                <strong>Best suited for:</strong> {vehicle.idealFor}
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="space-y-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-whatsapp-btn text-white text-base font-bold shadow-[0_10px_28px_-10px_rgba(24,139,53,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Book {vehicle.name} on WhatsApp</span>
              </a>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href={`/booking?category=${vehicle.category}&vehicle=${vehicle.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-btn text-white text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Booking Form</span>
                </Link>
                <a
                  href={BUSINESS.phoneTel}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-sm font-semibold hover:bg-[#f2f7fb] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BUSINESS.phone}</span>
                </a>
              </div>
            </div>

            {/* Honest Confirmation Notice */}
            <div className="flex items-start gap-2.5 rounded-2xl bg-[#f2f7fb] border border-[#d6e5f2] p-3.5 text-xs text-[#3b5670]">
              <Info className="w-4 h-4 text-[#075A9C] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Booking requests require direct confirmation from N E Wonder Wheels regarding dates,
                rental tariff, and required documents. Pickup at{" "}
                <strong className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#188B35]" aria-hidden="true" />
                  Silpukhuri, Guwahati
                </strong>
                .
              </span>
            </div>
          </div>
        </div>

        {/* Related Vehicles */}
        {related.length > 0 && (
          <div className="mt-20 pt-14 border-t border-[#e5eef6]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B45] tracking-tight mb-8">
              More {vehicle.categoryLabel} Options
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl">
              {related.map((item) => (
                <VehicleCard key={item.id} vehicle={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
