import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import type { Destination } from "@/lib/destinations";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function DestinationCard({
  destination,
  priority = false,
}: {
  destination: Destination;
  priority?: boolean;
}) {
  const tripWaUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I am planning a self-drive trip from Guwahati to ${destination.name} (${destination.landmark}, ${destination.state}). Please share available cars/bikes and rental pricing.`
  );

  return (
    <article className="group flex flex-col h-full bg-white rounded-3xl border border-[#dce8f2] overflow-hidden shadow-[0_6px_26px_-16px_rgba(16,43,69,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0799D5]/60 hover:shadow-[0_18px_38px_-18px_rgba(7,90,156,0.3)]">
      {/* Scenic Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaf2f8]">
        <img
          src={destination.image}
          alt={destination.imageAlt}
          width={1152}
          height={864}
          loading={priority ? undefined : "lazy"}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b1f33]/80 via-[#0b1f33]/25 to-transparent"
        />
        <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-white/92 text-[#075A9C] shadow-sm backdrop-blur-sm">
          {destination.state}
        </span>
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold drop-shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-[#7BE043] shrink-0" aria-hidden="true" />
            {destination.landmark}
          </span>
          <span className="text-[11px] font-medium text-white/85 hidden sm:inline">
            {destination.regionTag}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <h3 className="text-xl font-extrabold text-[#102B45] tracking-tight">
          {destination.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#445B73] mb-5">
          {destination.description}
        </p>

        <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-xs sm:text-sm font-semibold hover:bg-[#075A9C]/5 hover:border-[#075A9C] transition-colors"
          >
            <span>Plan Trip</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <a
            href={tripWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-whatsapp-btn text-white text-xs sm:text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}
