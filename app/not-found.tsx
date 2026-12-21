import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export default function NotFound() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-mountain-mesh">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#075A9C]/10 text-[#075A9C] mb-6">
          <Compass className="w-8 h-8" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#188B35] mb-3">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#102B45] tracking-tight mb-4">
          Looks like you took a scenic detour.
        </h1>
        <p className="text-base sm:text-lg text-[#445B73] mb-8">
          The page you are looking for could not be found. Let&apos;s get you back on the road with
          N E Wonder Wheels.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-btn text-white font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Link>
          <a
            href={BUSINESS.whatsappBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp-btn text-white font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
