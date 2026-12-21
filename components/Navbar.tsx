"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Car Rental" },
  { href: "/bikes", label: "Bike Rental" },
  { href: "/destinations", label: "Destinations" },
  { href: "/booking", label: "Book Now" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to enquire about self-drive car/bike rentals in Guwahati.`
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 bg-white/95 backdrop-blur-md border-b ${
        scrolled
          ? "border-[#dce8f2] shadow-[0_6px_24px_-12px_rgba(16,43,69,0.18)]"
          : "border-[#edf3f8]"
      }`}
    >
      {/* Top thin brand strip */}
      <div className="hidden md:block bg-[#102B45] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <span className="text-white/85">
            Self-Drive Car &amp; Bike Rentals • Silpukhuri, Guwahati, Assam
          </span>
          <div className="flex items-center gap-5">
            <a
              href={BUSINESS.phoneTel}
              className="inline-flex items-center gap-1.5 hover:text-[#65B82E] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS.emailHref}
              className="hover:text-[#0799D5] transition-colors"
            >
              {BUSINESS.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] sm:h-20 gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 rounded-lg focus-visible:outline-[#0799D5]"
            aria-label="N E Wonder Wheels Home"
          >
            <img
              src="/images/logo-transparent.webp"
              alt="N E Wonder Wheels — Bike & Car Rental | Self Drive"
              width={220}
              height={133}
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#075A9C]/10 text-[#075A9C]"
                      : "text-[#102B45] hover:bg-[#f2f7fb] hover:text-[#075A9C]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp-btn text-white text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>
          </div>

          {/* Mobile actions */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={BUSINESS.phoneTel}
              aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#d5e4f0] text-[#075A9C] hover:bg-[#f2f7fb] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#d5e4f0] text-[#102B45] hover:bg-[#f2f7fb] transition-colors"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#e2edf6] bg-white px-4 pt-3 pb-6 shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#075A9C]/10 text-[#075A9C]"
                      : "text-[#102B45] hover:bg-[#f2f7fb]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#e8f0f6] flex flex-col gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-whatsapp-btn text-white font-semibold shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Book on WhatsApp
            </a>
            <a
              href={BUSINESS.phoneTel}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#075A9C]/25 text-[#075A9C] font-semibold"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
