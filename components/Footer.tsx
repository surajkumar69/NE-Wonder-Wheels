import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CARS, BIKES } from "@/lib/vehicles";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const year = new Date().getFullYear();
  const generalWa = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to enquire about self-drive rentals in Guwahati.`
  );

  return (
    <footer className="bg-[#102B45] text-white">
      {/* Subtle brand gradient accent bar */}
      <div className="h-1.5 w-full bg-brand-gradient" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-flex items-center bg-white rounded-2xl px-4 py-2.5 shadow-sm"
              aria-label="N E Wonder Wheels Home"
            >
              <img
                src="/images/logo-transparent.webp"
                alt="N E Wonder Wheels Logo"
                width={200}
                height={120}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              Self-drive bike and car rental service in Guwahati, Assam — built for travellers,
              tourists, and local drivers exploring the mountains, rivers, and roads of Northeast
              India.
            </p>
            <a
              href={generalWa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp-btn text-white text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Explore Links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#65B82E] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/cars" className="hover:text-white transition-colors">
                  Car Rental
                </Link>
              </li>
              <li>
                <Link href="/bikes" className="hover:text-white transition-colors">
                  Bike Rental
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-white transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-white transition-colors">
                  Booking Request
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Exact Fleet Links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#0799D5] mb-4">
              Our Vehicles
            </h2>
            <ul className="space-y-2 text-sm text-white/80">
              {CARS.map((car) => (
                <li key={car.id}>
                  <Link
                    href={`/vehicles/${car.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {car.name} <span className="text-white/45 text-xs">• Car</span>
                  </Link>
                </li>
              ))}
              {BIKES.map((bike) => (
                <li key={bike.id}>
                  <Link
                    href={`/vehicles/${bike.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {bike.name} <span className="text-white/45 text-xs">• Bike</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#65B82E] mb-4">
              Contact Guwahati
            </h2>
            <ul className="space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-[#0799D5] shrink-0" aria-hidden="true" />
                <div>
                  <p>{BUSINESS.address.full}</p>
                  <a
                    href={BUSINESS.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1 text-xs font-semibold text-[#65B82E] hover:text-white transition-colors"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0799D5] shrink-0" aria-hidden="true" />
                <a href={BUSINESS.phoneTel} className="hover:text-white transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0799D5] shrink-0" aria-hidden="true" />
                <a href={BUSINESS.emailHref} className="hover:text-white transition-colors break-all">
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Self-Drive Car &amp; Bike Rentals • Guwahati, Assam</p>
        </div>
      </div>
    </footer>
  );
}
