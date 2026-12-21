import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink, CalendarCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { MountainDivider } from "@/components/MountainDivider";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Contact & Location in Guwahati",
  description:
    "Contact N E Wonder Wheels in Guwahati: Phone 9435037043, Email ne.wonderwheels@gmail.com, Address R R Palace, Silpukhuri, Behind Hotel Rhino, Guwahati, 781003, Kamrup (M), Assam.",
};

export default function ContactPage() {
  const waHref = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to enquire about self-drive vehicle rental in Guwahati.`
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
              <li className="text-white font-semibold">Contact</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] mb-4">
              <MapPin className="w-3.5 h-3.5 text-[#7BE043]" aria-hidden="true" />
              Silpukhuri, Guwahati
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Contact N E Wonder Wheels
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Reach us directly by WhatsApp, phone, or email for self-drive car and bike
              availability, current rental tariffs, and pickup directions in Guwahati.
            </p>
          </div>
        </div>
        <MountainDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0" />
      </section>

      {/* Contact Cards + Map */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <a
              href={BUSINESS.phoneTel}
              className="group rounded-3xl bg-[#f4f8fc] border border-[#dce8f2] p-7 transition-all hover:border-[#0799D5] hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#075A9C]/10 text-[#075A9C] flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-[#102B45]">Phone &amp; WhatsApp</h2>
              <p className="mt-1.5 text-lg font-extrabold text-[#075A9C] group-hover:underline">
                {BUSINESS.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-[#526a82]">Tap to call directly</p>
            </a>

            <a
              href={BUSINESS.emailHref}
              className="group rounded-3xl bg-[#f4f8fc] border border-[#dce8f2] p-7 transition-all hover:border-[#0799D5] hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0799D5]/12 text-[#075A9C] flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-[#102B45]">Email</h2>
              <p className="mt-1.5 text-base sm:text-lg font-extrabold text-[#075A9C] break-all group-hover:underline">
                {BUSINESS.email}
              </p>
              <p className="mt-1 text-xs text-[#526a82]">Send written enquiries anytime</p>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl bg-[#f1f8f3] border border-[#c8e4cf] p-7 transition-all hover:border-[#188B35] hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#188B35] text-white flex items-center justify-center mb-4">
                <WhatsAppIcon className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold text-[#102B45]">Book on WhatsApp</h2>
              <p className="mt-1.5 text-lg font-extrabold text-[#188B35] group-hover:underline">
                Chat Now
              </p>
              <p className="mt-1 text-xs text-[#3d5748]">Fastest way to check availability</p>
            </a>
          </div>

          {/* Address + Google Maps Embed */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#dce8f2] p-7 sm:p-9 shadow-[0_8px_28px_-16px_rgba(16,43,69,0.18)] flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#188B35] mb-2">
                  Office &amp; Pickup Address
                </p>
                <h2 className="text-2xl font-extrabold text-[#102B45] tracking-tight mb-4">
                  Find Us in Silpukhuri, Guwahati
                </h2>
                <address className="not-italic text-sm sm:text-base text-[#35516c] leading-relaxed space-y-1">
                  <p className="font-bold text-[#102B45]">{BUSINESS.name}</p>
                  <p>{BUSINESS.address.line1}</p>
                  <p>{BUSINESS.address.line2}</p>
                  <p>
                    {BUSINESS.address.city}, {BUSINESS.address.postalCode}
                  </p>
                  <p>
                    {BUSINESS.address.district}, {BUSINESS.address.state}
                  </p>
                </address>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={BUSINESS.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-btn text-white text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Open Location in Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/booking"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-sm font-semibold hover:bg-[#f2f7fb] transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Go to Booking Form</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#dce8f2] bg-[#f4f8fc] shadow-[0_8px_28px_-16px_rgba(16,43,69,0.18)] min-h-[380px] flex flex-col">
              <iframe
                title="Google Maps — N E Wonder Wheels, Silpukhuri, Behind Hotel Rhino, Guwahati, 781003, Assam"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[380px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
