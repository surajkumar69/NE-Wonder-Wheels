"use client";

import { useSearchParams } from "next/navigation";
import { BookingForm } from "./BookingForm";
import type { VehicleCategory } from "@/lib/vehicles";

export function BookingFormClient() {
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category");
  const rawVehicle = searchParams.get("vehicle") ?? undefined;

  const initialCategory: VehicleCategory | undefined =
    rawCategory === "car" || rawCategory === "bike" ? rawCategory : undefined;

  return (
    <BookingForm
      initialCategory={initialCategory}
      initialVehicleSlug={rawVehicle}
    />
  );
}
