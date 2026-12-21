"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function StickyWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to book a self-drive vehicle in Guwahati.`
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp with N E Wonder Wheels"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-whatsapp-btn text-white font-semibold shadow-[0_12px_30px_-8px_rgba(24,139,53,0.55)] ring-4 ring-white/80 transition-transform hover:-translate-y-1 hover:shadow-[0_16px_34px_-8px_rgba(24,139,53,0.65)]"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="text-sm">Book on WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        role="region"
        aria-label="Quick booking actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#d8e6f2] px-3 py-2.5 shadow-[0_-6px_24px_-12px_rgba(16,43,69,0.22)]"
      >
        <div className="flex items-center gap-2.5 max-w-md mx-auto">
          <Link
            href="/booking"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-[#075A9C]/25 bg-[#f2f7fb] text-[#075A9C] text-sm font-semibold"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Form</span>
          </Link>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-[1.35] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-whatsapp-btn text-white text-sm font-semibold shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp Book</span>
          </a>
        </div>
      </div>
    </>
  );
}
