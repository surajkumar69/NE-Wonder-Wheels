"use client";

import { useState, useMemo, useRef, type FormEvent } from "react";
import { Calendar, MapPin, Copy, Check, ExternalLink, Info, User, Phone, Car, Bike } from "lucide-react";
import { VEHICLES, type VehicleCategory } from "@/lib/vehicles";
import { BUSINESS, buildBookingWhatsAppMessage, buildWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface BookingFormProps {
  initialCategory?: VehicleCategory;
  initialVehicleSlug?: string;
}

export function BookingForm({
  initialCategory,
  initialVehicleSlug,
}: BookingFormProps) {
  const initialVehicle = initialVehicleSlug
    ? VEHICLES.find((v) => v.slug === initialVehicleSlug)
    : undefined;

  const defaultCategory: VehicleCategory =
    initialVehicle?.category ?? initialCategory ?? "car";

  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [category, setCategory] = useState<VehicleCategory>(defaultCategory);
  const [vehicleSlug, setVehicleSlug] = useState<string>(
    initialVehicle?.slug ??
      VEHICLES.find((v) => v.category === defaultCategory)?.slug ??
      ""
  );
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState(
    "R R Palace, Silpukhuri, Guwahati"
  );
  const [message, setMessage] = useState("");
  const [dateError, setDateError] = useState("");
  const [prepared, setPrepared] = useState<{
    text: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const liveRegionRef = useRef<HTMLDivElement>(null);

  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const filteredVehicles = useMemo(
    () => VEHICLES.filter((v) => v.category === category),
    [category]
  );

  const selectedVehicle = useMemo(
    () =>
      VEHICLES.find((v) => v.slug === vehicleSlug) ?? filteredVehicles[0],
    [vehicleSlug, filteredVehicles]
  );

  const handleCategoryChange = (nextCategory: VehicleCategory) => {
    setCategory(nextCategory);
    const first = VEHICLES.find((v) => v.category === nextCategory);
    if (first) setVehicleSlug(first.slug);
    setPrepared(null);
  };

  const announce = (msg: string) => {
    if (liveRegionRef.current) {
      liveRegionRef.current.textContent = "";
      setTimeout(() => {
        if (liveRegionRef.current) liveRegionRef.current.textContent = msg;
      }, 60);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDateError("");

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      announce("Please complete all required booking details before continuing.");
      return;
    }

    if (pickupDate && returnDate && returnDate < pickupDate) {
      setDateError("Return date must be on or after the pickup date.");
      announce("Return date must be on or after the pickup date.");
      return;
    }

    const formattedMessage = buildBookingWhatsAppMessage({
      customerName: customerName.trim(),
      mobileNumber: mobileNumber.trim(),
      category: category === "car" ? "Car" : "Bike",
      vehicleName: selectedVehicle?.name ?? "",
      pickupDate,
      returnDate,
      pickupLocation: pickupLocation.trim() || "Silpukhuri, Guwahati",
      message,
    });

    const url = buildWhatsAppUrl(formattedMessage);
    setPrepared({ text: formattedMessage, url });
    announce(
      "WhatsApp booking request message prepared. Opening WhatsApp. Please note your booking requires confirmation from N E Wonder Wheels."
    );

    // Open WhatsApp in a new tab directly from the user gesture
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
      announce("Booking message copied to clipboard.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      announce("Could not copy automatically. Please select the message text.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Screen-reader live region for polite announcements */}
      <div ref={liveRegionRef} aria-live="polite" className="visually-hidden" />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-3xl border border-[#d6e4f0] p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(16,43,69,0.2)] space-y-6"
      >
        <div className="border-b border-[#eaf1f7] pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#102B45]">
            Request Your Self-Drive Vehicle
          </h2>
          <p className="mt-1 text-sm text-[#4a6278]">
            Fill in your trip details below. We will generate a formatted WhatsApp booking request
            to <strong className="text-[#102B45]">{BUSINESS.phoneDisplay}</strong>.
          </p>
        </div>

        {/* Vehicle Category Toggle */}
        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-[#102B45]">
            Vehicle Category <span className="text-[#d92d20]">*</span>
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleCategoryChange("car")}
              aria-pressed={category === "car"}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                category === "car"
                  ? "border-[#075A9C] bg-[#075A9C]/8 text-[#075A9C] shadow-sm"
                  : "border-[#dce8f2] bg-[#f8fbfe] text-[#445B73] hover:border-[#0799D5]/50"
              }`}
            >
              <Car className="w-4 h-4" aria-hidden="true" />
              Self-Drive Car
            </button>
            <button
              type="button"
              onClick={() => handleCategoryChange("bike")}
              aria-pressed={category === "bike"}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                category === "bike"
                  ? "border-[#188B35] bg-[#188B35]/8 text-[#188B35] shadow-sm"
                  : "border-[#dce8f2] bg-[#f8fbfe] text-[#445B73] hover:border-[#65B82E]/60"
              }`}
            >
              <Bike className="w-4 h-4" aria-hidden="true" />
              Self-Drive Bike
            </button>
          </div>
        </fieldset>

        {/* Vehicle Select */}
        <div className="booking-field">
          <label
            htmlFor="vehicle-select"
            className="block text-sm font-semibold text-[#102B45] mb-1.5"
          >
            Select Vehicle <span className="text-[#d92d20]">*</span>
          </label>
          <select
            id="vehicle-select"
            name="vehicle"
            required
            value={vehicleSlug}
            onChange={(e) => {
              setVehicleSlug(e.target.value);
              setPrepared(null);
            }}
            className="w-full rounded-xl border border-[#c7d9e8] bg-white px-4 py-3 text-sm text-[#102B45] focus:border-[#0799D5]"
          >
            {filteredVehicles.map((v) => (
              <option key={v.id} value={v.slug}>
                {v.name} ({v.categoryLabel})
              </option>
            ))}
          </select>
          <p className="field-error">Please select a vehicle from the list.</p>
        </div>

        {/* Name & Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="booking-field">
            <label
              htmlFor="customer-name"
              className="block text-sm font-semibold text-[#102B45] mb-1.5"
            >
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#075A9C]" aria-hidden="true" />
                Customer Name <span className="text-[#d92d20]">*</span>
              </span>
            </label>
            <input
              id="customer-name"
              name="customerName"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              placeholder="Your full name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full rounded-xl border border-[#c7d9e8] bg-white px-4 py-3 text-sm text-[#102B45] placeholder:text-[#869cb0]"
            />
            <p className="field-error">Please enter your name (at least 2 characters).</p>
          </div>

          <div className="booking-field">
            <label
              htmlFor="mobile-number"
              className="block text-sm font-semibold text-[#102B45] mb-1.5"
            >
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#075A9C]" aria-hidden="true" />
                Mobile Number <span className="text-[#d92d20]">*</span>
              </span>
            </label>
            <span className="block text-xs text-[#5d748b] mb-1.5">
              Format: 10-digit mobile number (e.g. 9435037043)
            </span>
            <input
              id="mobile-number"
              name="mobileNumber"
              type="tel"
              required
              autoComplete="tel"
              pattern="[0-9+\s\-]{10,15}"
              placeholder="Enter mobile number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full rounded-xl border border-[#c7d9e8] bg-white px-4 py-3 text-sm text-[#102B45] placeholder:text-[#869cb0]"
            />
            <p className="field-error">Please enter a valid 10-digit mobile number.</p>
          </div>
        </div>

        {/* Pickup & Return Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="booking-field">
            <label
              htmlFor="pickup-date"
              className="block text-sm font-semibold text-[#102B45] mb-1.5"
            >
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#188B35]" aria-hidden="true" />
                Pickup Date <span className="text-[#d92d20]">*</span>
              </span>
            </label>
            <input
              id="pickup-date"
              name="pickupDate"
              type="date"
              required
              min={todayIso}
              value={pickupDate}
              onChange={(e) => {
                setPickupDate(e.target.value);
                if (returnDate && e.target.value > returnDate) {
                  setReturnDate(e.target.value);
                }
                setDateError("");
              }}
              className="w-full rounded-xl border border-[#c7d9e8] bg-white px-4 py-3 text-sm text-[#102B45]"
            />
            <p className="field-error">Please choose a valid pickup date.</p>
          </div>

          <div className="booking-field">
            <label
              htmlFor="return-date"
              className="block text-sm font-semibold text-[#102B45] mb-1.5"
            >
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#188B35]" aria-hidden="true" />
                Return Date <span className="text-[#d92d20]">*</span>
              </span>
            </label>
            <input
              id="return-date"
              name="returnDate"
              type="date"
              required
              min={pickupDate || todayIso}
              value={returnDate}
              onChange={(e) => {
                setReturnDate(e.target.value);
                setDateError("");
              }}
              className="w-full rounded-xl border border-[#c7d9e8] bg-white px-4 py-3 text-sm text-[#102B45]"
            />
            <p className="field-error">Please choose a valid return date.</p>
            {dateError && (
              <p className="mt-1.5 text-xs font-medium text-[#b42318]" role="alert">
                {dateError}
              </p>
            )}
          </div>
        </div>

        {/* Pickup Location */}
        <div className="booking-field">
          <label
            htmlFor="pickup-location"
            className="block text-sm font-semibold text-[#102B45] mb-1.5"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0799D5]" aria-hidden="true" />
              Pickup Location <span className="text-[#d92d20]">*</span>
            </span>
          </label>
          <input
            id="pickup-location"
            name="pickupLocation"
            type="text"
            required
            placeholder="e.g., Silpukhuri, Guwahati"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            className="w-full rounded-xl border border-[#c7d9e8] bg-white px-4 py-3 text-sm text-[#102B45] placeholder:text-[#869cb0]"
          />
          <p className="field-error">Please enter your preferred pickup location.</p>
        </div>

        {/* Additional Message */}
        <div className="booking-field">
          <label
            htmlFor="additional-message"
            className="block text-sm font-semibold text-[#102B45] mb-1.5"
          >
            Additional Message <span className="text-[#698096] font-normal">(Optional)</span>
          </label>
          <textarea
            id="additional-message"
            name="message"
            rows={3}
            placeholder="Mention your planned route (e.g., Anini, Mechuka, Tawang, Sikkim, Umrangso, Cherrapunji, Shillong, Dawki, Kaziranga, Manas), preferred pickup time, or tariff questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-[#c7d9e8] bg-white px-4 py-3 text-sm text-[#102B45] placeholder:text-[#869cb0] resize-y"
          />
        </div>

        {/* Honest Confirmation Notice */}
        <div className="flex items-start gap-3 rounded-2xl bg-[#f2f7fb] border border-[#cde0ef] p-4 text-xs sm:text-sm text-[#2c4660]">
          <Info className="w-4 h-4 text-[#075A9C] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Please note:</strong> Submitting this form prepares a pre-filled WhatsApp
            booking request — it does <strong>not</strong> confirm a reservation automatically. All
            bookings require direct confirmation and tariff verification from{" "}
            <strong>{BUSINESS.name}</strong>.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-whatsapp-btn text-white text-base font-bold shadow-[0_10px_28px_-10px_rgba(24,139,53,0.55)] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Send Booking Request on WhatsApp
        </button>
      </form>

      {/* Transparent Prepared Message Preview (NO fake booking confirmation) */}
      {prepared && (
        <div
          role="region"
          aria-label="Prepared WhatsApp enquiry preview"
          className="rounded-3xl border border-[#188B35]/35 bg-[#f2faf4] p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#188B35] text-white flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#102B45]">
                WhatsApp Enquiry Ready (Awaiting Confirmation)
              </h3>
              <p className="text-sm text-[#355442] mt-0.5">
                If WhatsApp did not open automatically, click the button below to send your message
                to {BUSINESS.phoneDisplay}. Your booking will only be confirmed once our team
                replies.
              </p>
            </div>
          </div>

          <pre className="whitespace-pre-wrap rounded-2xl bg-white border border-[#cce4d3] p-4 text-xs sm:text-sm text-[#102B45] font-sans leading-relaxed">
            {prepared.text}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={prepared.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp-btn text-white text-sm font-semibold shadow-sm"
            >
              Open WhatsApp
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#188B35]/35 bg-white text-[#188B35] text-sm font-semibold hover:bg-[#188B35]/5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy Message
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
