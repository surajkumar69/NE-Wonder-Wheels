import Link from "next/link";
import { ArrowRight, MapPin, Tag } from "lucide-react";
import type { Vehicle } from "@/lib/vehicles";
import { buildVehicleWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function VehicleCard({
  vehicle,
  priority = false,
}: {
  vehicle: Vehicle;
  priority?: boolean;
}) {
  const isCar = vehicle.category === "car";
  const whatsappUrl = buildVehicleWhatsAppUrl(vehicle.name, isCar ? "Car" : "Bike");

  return (
    <article className="group flex flex-col h-full bg-white rounded-3xl border border-[#dce8f2] overflow-hidden shadow-[0_6px_28px_-16px_rgba(16,43,69,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0799D5]/60 hover:shadow-[0_18px_38px_-18px_rgba(7,90,156,0.3)]">
      {/* Vehicle Image */}
      <Link
        href={`/vehicles/${vehicle.slug}`}
        className={`relative block aspect-[4/3] w-full overflow-hidden ${
          vehicle.imageFit === "contain" ? "bg-[#102B45]" : "bg-[#eaf2f8]"
        }`}
        aria-label={`View details for ${vehicle.name}`}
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
          loading={priority ? undefined : "lazy"}
          className={`relative w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
            vehicle.imageFit === "contain" ? "object-contain" : "object-cover"
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#102B45]/55 via-[#102B45]/10 to-transparent"
        />
        <span
          className={`absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm ${
            isCar
              ? "bg-[#075A9C] text-white"
              : "bg-[#188B35] text-white"
          }`}
        >
          {vehicle.categoryLabel}
        </span>
        {vehicle.isRealPhoto && (
          <span className="absolute top-4 right-4 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/92 text-[#102B45] shadow-sm">
            Actual Photo
          </span>
        )}
        <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/95 drop-shadow-sm">
          <MapPin className="w-3.5 h-3.5 text-[#65B82E]" aria-hidden="true" />
          Pickup: Guwahati
        </span>
      </Link>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="mb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0799D5]">
            {vehicle.brand}
          </p>
          <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#102B45] tracking-tight">
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="hover:text-[#075A9C] transition-colors"
            >
              {vehicle.name}
            </Link>
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-[#445B73] mb-4">{vehicle.idealFor}</p>

        {/* Editable specs preview — honestly reflects un-supplied values */}
        <div className="rounded-2xl bg-[#f4f8fc] border border-[#e3edf5] px-4 py-3 mb-5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#102B45] inline-flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#188B35]" aria-hidden="true" />
              Rental Rate
            </span>
            <span className="font-semibold text-[#075A9C] text-right">
              {vehicle.pricing.dailyRate ?? "On Request"}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#556d84]">
            {vehicle.pricing.dailyRate
              ? "Contact us on WhatsApp to confirm trip dates."
              : "Exact tariff & vehicle specs shared directly on WhatsApp."}
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-sm font-semibold hover:bg-[#075A9C]/5 hover:border-[#075A9C] transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-whatsapp-btn text-white text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Book Now</span>
          </a>
        </div>
      </div>
    </article>
  );
}
