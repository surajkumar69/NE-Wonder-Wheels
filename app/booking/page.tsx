import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Phone, MapPin, Mail, ShieldCheck, MessageSquare, Clock } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { BookingFormClient } from "@/components/BookingFormClient";
import { MountainDivider } from "@/components/MountainDivider";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Book a Self-Drive Car or Bike in Guwahati",
  description:
    "Send your self-drive car or Royal Enfield bike booking request to N E Wonder Wheels, Guwahati via WhatsApp (9435037043). All booking requests require direct confirmation.",
};

export default function BookingPage() {
  const quickWa = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to quickly check self-drive vehicle availability in Guwahati.`
  );

  return (
    <>
      {/* Page Banner */}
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
              <li className="text-white font-semibold">Booking</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] mb-4">
              <CalendarCheck className="w-3.5 h-3.5 text-[#7BE043]" aria-hidden="true" />
              WhatsApp Booking Request
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Book Your Self-Drive Ride
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Submit your preferred vehicle and trip dates to prepare a ready-to-send WhatsApp
              request. Our team confirms availability, tariff, and required documents directly.
            </p>
          </div>
        </div>
        <MountainDivider fill="#f4f8fc" className="absolute bottom-0 inset-x-0" />
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-18 px-4 sm:px-6 lg:px-8 bg-[#f4f8fc]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive Booking Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl bg-white border border-[#dce8f2] p-8 text-center text-sm text-[#4a6278]">
                  Loading booking form...
                </div>
              }
            >
              <BookingFormClient />
            </Suspense>
          </div>

          {/* Sidebar Info */}
          <aside className="lg:col-span-5 space-y-6">
            {/* Scenic visual anchor */}
            <div className="overflow-hidden rounded-3xl border border-[#dce8f2] bg-white shadow-sm">
              <img
                src="/images/northeast-river-valley.webp"
                alt="Crystal-clear blue river and green mountains along a winding road in Northeast India"
                width={1152}
                height={864}
                loading="lazy"
                className="w-full h-52 object-cover"
              />
              <div className="p-6">
                <h2 className="text-lg font-bold text-[#102B45]">
                  Direct WhatsApp Coordination
                </h2>
                <p className="mt-2 text-sm text-[#445B73] leading-relaxed">
                  Prefer a quick chat instead of filling out the form? Reach N E Wonder Wheels
                  directly on WhatsApp or call us for vehicle availability and current pricing.
                </p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={quickWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp-btn text-white text-sm font-bold shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Now</span>
                  </a>
                  <a
                    href={BUSINESS.phoneTel}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-sm font-semibold"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Key Notes */}
            <div className="rounded-3xl bg-white border border-[#dce8f2] p-6 space-y-4">
              <h2 className="text-base font-bold text-[#102B45]">Good to Know Before Pickup</h2>
              <ul className="space-y-3.5 text-sm text-[#445B73]">
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#075A9C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#102B45]">Confirmation required:</strong> Submitting a
                    request does not lock a booking until our team replies with confirmation.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-4 h-4 text-[#188B35] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#102B45]">Valid documents:</strong> Ask our team on
                    WhatsApp for the exact driving licence and ID documents required at pickup.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MessageSquare
                    className="w-4 h-4 text-[#0799D5] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#102B45]">Tariff &amp; terms:</strong> Rental prices,
                    deposits, and fuel terms are shared clearly upon enquiry.
                  </span>
                </li>
              </ul>
            </div>

            {/* Address Summary */}
            <div className="rounded-3xl bg-[#102B45] text-white p-6 space-y-3">
              <h2 className="text-base font-bold text-white">Pickup Hub Address</h2>
              <p className="text-sm text-white/80 flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#65B82E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.address.full}</span>
              </p>
              <p className="text-sm text-white/80 flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0799D5] shrink-0" aria-hidden="true" />
                <a href={BUSINESS.phoneTel} className="hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p className="text-sm text-white/80 flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0799D5] shrink-0" aria-hidden="true" />
                <a href={BUSINESS.emailHref} className="hover:underline break-all">
                  {BUSINESS.email}
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
