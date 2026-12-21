import Link from "next/link";
import {
  ArrowRight,
  Compass,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Car,
  Bike,
  MessageSquare,
  CalendarCheck,
  KeyRound,
  Mountain,
  ExternalLink,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { CARS, BIKES } from "@/lib/vehicles";
import { DESTINATIONS } from "@/lib/destinations";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { VehicleCard } from "@/components/VehicleCard";
import { DestinationCard } from "@/components/DestinationCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MountainDivider } from "@/components/MountainDivider";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const WHY_CHOOSE_ITEMS = [
  {
    icon: Compass,
    title: "True Self-Drive Freedom",
    description:
      "Travel at your own pace without fixed tour timetables. Pause at mountain viewpoints, waterfalls, and quiet river valleys whenever you wish.",
    accent: "bg-[#075A9C]/10 text-[#075A9C]",
  },
  {
    icon: Car,
    title: "Cars & Bikes Together",
    description:
      "Choose from self-drive cars (Tata Curvv, Hyundai Creta, Maruti Swift Dzire) and Royal Enfield motorcycles (450, 440, 411) under one roof.",
    accent: "bg-[#188B35]/10 text-[#188B35]",
  },
  {
    icon: MapPin,
    title: "Central Guwahati Pickup",
    description:
      "Conveniently situated at R R Palace, Silpukhuri, Behind Hotel Rhino, Guwahati — an accessible gateway for Assam and Northeast road trips.",
    accent: "bg-[#0799D5]/12 text-[#075A9C]",
  },
  {
    icon: MessageSquare,
    title: "Direct WhatsApp Booking",
    description:
      "Speak directly with our Guwahati team on WhatsApp (9435037043) to confirm real-time availability, rates, and handover details — no middlemen.",
    accent: "bg-[#65B82E]/15 text-[#188B35]",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    description:
      "Clear communication on pricing, security terms, and required documents before you confirm your ride — zero hidden surprises.",
    accent: "bg-[#075A9C]/10 text-[#075A9C]",
  },
  {
    icon: Mountain,
    title: "Built for Northeast Roads",
    description:
      "Curated vehicle choices tailored for city drives in Guwahati as well as scenic hill highways and valley journeys across the region.",
    accent: "bg-[#188B35]/10 text-[#188B35]",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Pick Your Vehicle",
    description:
      "Browse our exact self-drive cars and Royal Enfield motorcycles to find the right ride for your trip.",
    icon: Car,
  },
  {
    step: "02",
    title: "Send Booking Request",
    description:
      "Share your pickup date, return date, and preferred model via our booking form or WhatsApp button.",
    icon: CalendarCheck,
  },
  {
    step: "03",
    title: "Direct Confirmation",
    description:
      "Our team confirms availability, shares the current rental tariff, and clarifies required documents on WhatsApp.",
    icon: MessageSquare,
  },
  {
    step: "04",
    title: "Pick Up & Explore",
    description:
      "Collect your vehicle in Silpukhuri, Guwahati and set off to explore Northeast India independently.",
    icon: KeyRound,
  },
];

const NE_DESTINATIONS = [
  {
    title: "Meghalaya Hills & Waterfalls",
    note: "Scenic mountain roads towards Shillong, Sohra, and crystal-clear river valleys.",
  },
  {
    title: "Upper Assam & Wildlife Drives",
    note: "Open highway stretches connecting Guwahati with Assam's tea gardens and forests.",
  },
  {
    title: "Arunachal Mountain Passes",
    note: "Winding Himalayan corridors made for independent road-trip enthusiasts.",
  },
];

export default function HomePage() {
  const heroWhatsApp = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to book a self-drive vehicle in Guwahati.`
  );
  const reviewWhatsApp = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}! I would like to share feedback from my self-drive journey.`
  );

  return (
    <>
      {/* ==========================================
          1. HERO SECTION
          ========================================== */}
      <section className="relative overflow-hidden bg-[#102B45] min-h-[600px] lg:min-h-[680px] flex items-center">
        {/* LCP Hero Image — high priority, NOT lazy */}
        <img
          src="/images/hero-mountain-adventure.webp"
          alt="A white coupe-SUV and an adventure touring motorcycle parked at a scenic Northeast India mountain road overlook with emerald green hills, cascading waterfall, and crystal-clear turquoise river"
          width={1344}
          height={756}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[72%_center] sm:object-center"
        />

        {/* Subtle directional gradient overlay for crisp text legibility without hiding the landscape */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0b1f33]/92 via-[#0b1f33]/68 to-[#0b1f33]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b1f33]/65 to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-20 sm:pb-32">
          <div className="max-w-2xl">
            <div className="animate-hero-rise inline-flex items-center gap-2 rounded-full bg-white/14 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white mb-6">
              <MapPin className="w-4 h-4 text-[#65B82E]" aria-hidden="true" />
              <span>Silpukhuri, Guwahati • Assam</span>
            </div>

            <h1 className="animate-hero-rise text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-white tracking-tight leading-[1.08] drop-shadow-sm">
              Explore Northeast.{" "}
              <span className="text-[#7BE043]">Drive Your Own</span>{" "}
              <span className="text-[#56C8F7]">Adventure.</span>
            </h1>

            <p className="animate-hero-rise-delay-1 mt-5 text-lg sm:text-xl text-white/90 leading-relaxed max-w-xl">
              Premium Self-Drive Car &amp; Bike Rentals in Guwahati.
            </p>

            <p className="animate-hero-rise-delay-1 mt-3 text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
              Choose from Tata Curvv, Hyundai Creta, Maruti Swift Dzire, and Royal Enfield
              450, 440 &amp; 411 — ready for mountain roads, green forests, and river valleys.
            </p>

            <div className="animate-hero-rise-delay-2 mt-8 flex flex-col sm:flex-row gap-3.5 sm:items-center">
              <a
                href="#featured-vehicles"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-btn text-white text-base font-bold shadow-[0_12px_30px_-8px_rgba(7,153,213,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Vehicles</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={heroWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-whatsapp-btn text-white text-base font-bold shadow-[0_12px_30px_-8px_rgba(24,139,53,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Book on WhatsApp</span>
              </a>
            </div>

            {/* Compact fleet highlight pills */}
            <div className="animate-hero-rise-delay-2 mt-10 flex flex-wrap gap-2.5 text-xs font-semibold text-white/90">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1.5">
                <Car className="w-3.5 h-3.5 text-[#56C8F7]" aria-hidden="true" />
                3 Self-Drive Cars
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1.5">
                <Bike className="w-3.5 h-3.5 text-[#7BE043]" aria-hidden="true" />
                3 Royal Enfield Bikes
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1.5">
                <Phone className="w-3.5 h-3.5 text-[#56C8F7]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </span>
            </div>
          </div>
        </div>

        {/* Smooth mountain silhouette transition to crisp white */}
        <MountainDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0 z-10" />
      </section>

      {/* ==========================================
          2. FEATURED CAR RENTAL SECTION
          ========================================== */}
      <section
        id="featured-vehicles"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#075A9C] mb-2">
                <Car className="w-4 h-4 text-[#0799D5]" aria-hidden="true" />
                Self-Drive Car Rental
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight">
                Featured Cars for <span className="text-brand-gradient">Your Road Trip</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#445B73] max-w-2xl">
                Every car model is listed individually with mountain-route photography. Contact us
                on WhatsApp for current rental pricing and exact variant details.
              </p>
            </div>
            <Link
              href="/cars"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#075A9C] hover:text-[#188B35] transition-colors shrink-0"
            >
              <span>View Car Rental Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {CARS.map((car) => (
              <VehicleCard key={car.id} vehicle={car} />
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          3. FEATURED BIKE RENTAL SECTION
          ========================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#f4f8fc] border-y border-[#e1ecf5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#188B35] mb-2">
                <Bike className="w-4 h-4 text-[#65B82E]" aria-hidden="true" />
                Self-Drive Bike Rental
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight">
                Royal Enfield <span className="text-[#188B35]">Mountain Machines</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#445B73] max-w-2xl">
                Ride independently through emerald hills, winding highways, and valley passes.
                Enquire directly for tariff and availability on each Royal Enfield model.
              </p>
            </div>
            <Link
              href="/bikes"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#188B35] hover:text-[#075A9C] transition-colors shrink-0"
            >
              <span>View Bike Rental Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BIKES.map((bike) => (
              <VehicleCard key={bike.id} vehicle={bike} />
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          4. WHY CHOOSE N E WONDER WHEELS
          ========================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white bg-mountain-mesh">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#075A9C] mb-2">
              Why Choose Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight">
              Why Choose <span className="text-brand-gradient">N E Wonder Wheels?</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#445B73]">
              A straightforward, local Guwahati self-drive rental service designed around honest
              communication and independent Northeast exploration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white border border-[#dce8f2] p-6 sm:p-7 shadow-[0_6px_24px_-16px_rgba(16,43,69,0.16)] transition-all hover:border-[#0799D5]/55 hover:-translate-y-0.5"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-5 ${item.accent}`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#102B45] mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#445B73]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          5. NORTHEAST TRAVEL & MOUNTAIN ADVENTURE
          ========================================== */}
      <section className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#102B45] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(7,153,213,0.22),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(101,184,46,0.18),transparent_48%)]"
        />
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#65B82E]">
                <Mountain className="w-4 h-4" aria-hidden="true" />
                Northeast India Adventure
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Misty Peaks, Emerald Forests &amp; Crystal-Clear Blue Rivers
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Start your self-drive expedition right from Guwahati — the gateway to Northeast
                India. Whether you are drawn to cascading waterfalls, pine-lined hill curves, or
                quiet riverside highways, having your own wheel gives you complete freedom to
                discover the region.
              </p>

              <ul className="space-y-3.5 pt-1">
                {NE_DESTINATIONS.map((dest) => (
                  <li key={dest.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#65B82E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-white">{dest.title}</p>
                      <p className="text-xs sm:text-sm text-white/70">{dest.note}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-btn text-white text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>Plan Your Trip</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={heroWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/12 border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#65B82E]" />
                  <span>Ask About Availability</span>
                </a>
              </div>
            </div>

            {/* Dual Editorial AI-Generated Northeast Photos */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
              <div className="sm:col-span-12 overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="/images/northeast-mountain-road.webp"
                  alt="Scenic winding asphalt highway through emerald green terraced mountains beside a turquoise canyon river and multi-tiered waterfall in Northeast India"
                  width={1344}
                  height={756}
                  loading="lazy"
                  className="w-full h-64 sm:h-72 lg:h-80 object-cover"
                />
              </div>
              <div className="sm:col-span-7 overflow-hidden rounded-3xl border border-white/15 shadow-xl">
                <img
                  src="/images/northeast-river-valley.webp"
                  alt="Peaceful curved mountain road alongside a crystal-clear turquoise river bordered by white river stones and lush forested cliffs in Northeast India"
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="w-full h-48 sm:h-52 object-cover"
                />
              </div>
              <div className="sm:col-span-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#56C8F7] mb-2">
                  Start From Guwahati
                </p>
                <p className="text-sm font-medium text-white leading-relaxed">
                  &ldquo;Your road, your stops, your pace — from Silpukhuri straight into the green
                  hills of the Northeast.&rdquo;
                </p>
                <p className="mt-3 text-xs text-white/65">
                  R R Palace, Silpukhuri, Behind Hotel Rhino
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          5B. ICONIC NORTHEAST DESTINATIONS GALLERY
          ========================================== */}
      <section
        id="destinations"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#f4f8fc] border-b border-[#e1ecf5] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#075A9C] mb-2">
                <Mountain className="w-4 h-4 text-[#188B35]" aria-hidden="true" />
                Explore Destinations
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight">
                Where Will You <span className="text-brand-gradient">Drive Next?</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#445B73] max-w-2xl">
                Plan your self-drive expedition from Guwahati to Anini (Chigu Camp), Mechuka,
                Tawang (Madhuri Lake), Sikkim (Gurudongmar Lake), Umrangso Golf Field,
                Cherrapunji Falls, Shillong, Dawki River, Kaziranga, and Manas National Park.
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#075A9C] hover:text-[#188B35] transition-colors shrink-0"
            >
              <span>View All 10 Destinations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {DESTINATIONS.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>

          <p className="mt-7 text-xs text-[#60778e] text-center max-w-4xl mx-auto leading-relaxed">
            Anini (Chigu Camp), Umrangso (Golf Field), and Dawki River photos supplied by N E
            Wonder Wheels. Tawang and Sikkim visuals are AI-generated editorial illustrations.
            Photos for Mechuka (Quentin Talon &amp; Mario Geiger, CC BY-SA 3.0), Cherrapunji
            (Vikramjit Kakati, CC BY-SA 4.0), Shillong (Mohit28892, CC0), Kaziranga (Joydeep
            Chakraborty, CC BY-SA 4.0), and Manas (Devarshi.talukdar.9, CC BY-SA 4.0) are from
            Wikimedia Commons.{" "}
            <Link href="/destinations" className="text-[#075A9C] font-semibold hover:underline">
              Explore all destinations →
            </Link>
          </p>
        </div>
      </section>

      {/* ==========================================
          6. HOW IT WORKS
          ========================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188B35] mb-2">
              Simple Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight">
              How It Works
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#445B73]">
              From choosing your vehicle to collecting the keys in Guwahati — four clear steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-3xl bg-[#f7fafd] border border-[#dce8f2] p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-gradient text-white shadow-sm">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-3xl font-extrabold text-[#075A9C]/18 font-display">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#102B45] mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#445B73]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          7. CUSTOMER TESTIMONIALS (Honest — NO fake reviews)
          ========================================== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f1f8f3] border-y border-[#d8ebd9]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#188B35]/12 text-[#188B35] mb-5">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188B35] mb-2">
            Customer Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight">
            Verified Traveller Experiences
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#3d5748] leading-relaxed max-w-2xl mx-auto">
            We believe in keeping every review 100% genuine. Real stories and trip photos from
            N E Wonder Wheels customers will appear right here as travellers share their journeys
            across Northeast India.
          </p>

          <div className="mt-8 rounded-3xl bg-white border border-[#cce4d2] p-7 sm:p-9 shadow-[0_8px_28px_-16px_rgba(24,139,53,0.2)]">
            <p className="text-base sm:text-lg font-semibold text-[#102B45]">
              Already driven or ridden with us?
            </p>
            <p className="mt-2 text-sm text-[#4a6278]">
              Send us your honest feedback or road-trip experience on WhatsApp and help fellow
              travellers plan their Northeast adventure.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={reviewWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-whatsapp-btn text-white text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Share Your Review on WhatsApp</span>
              </a>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-sm font-semibold hover:bg-[#f2f7fb] transition-colors"
              >
                <span>Plan Your First Trip</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          8. FAQ SECTION
          ========================================== */}
      <section
        aria-labelledby="faq-heading"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#075A9C] mb-2">
              Questions &amp; Answers
            </p>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#102B45] tracking-tight"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* ==========================================
          9. CONTACT & LOCATION SECTION
          ========================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#f4f8fc] border-t border-[#e1ecf5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl border border-[#dce8f2] p-7 sm:p-9 shadow-[0_8px_28px_-16px_rgba(16,43,69,0.18)]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188B35] mb-2">
                  Visit or Reach Us
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B45] tracking-tight">
                  Ready to Start in Guwahati?
                </h2>
                <p className="mt-3 text-sm text-[#445B73] leading-relaxed">
                  Contact N E Wonder Wheels directly for vehicle availability, tariff enquiries, or
                  pickup directions in Silpukhuri.
                </p>

                <dl className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#075A9C]/10 text-[#075A9C] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="font-bold text-[#102B45]">Address</dt>
                      <dd className="text-[#445B73] mt-0.5 leading-relaxed">
                        {BUSINESS.address.full}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#188B35]/10 text-[#188B35] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="font-bold text-[#102B45]">Phone / WhatsApp</dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS.phoneTel}
                          className="text-[#075A9C] font-semibold hover:underline"
                        >
                          {BUSINESS.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#0799D5]/12 text-[#075A9C] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="font-bold text-[#102B45]">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS.emailHref}
                          className="text-[#075A9C] font-semibold hover:underline break-all"
                        >
                          {BUSINESS.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={heroWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-whatsapp-btn text-white text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BUSINESS.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#075A9C]/25 bg-white text-[#075A9C] text-sm font-semibold hover:bg-[#f2f7fb] transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Location Frame */}
            <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#dce8f2] bg-white shadow-[0_8px_28px_-16px_rgba(16,43,69,0.18)] min-h-[340px] flex flex-col">
              <iframe
                title="N E Wonder Wheels Location — Silpukhuri, Guwahati"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[340px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
