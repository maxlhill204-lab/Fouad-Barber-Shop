import type { Metadata } from "next";
import { BookingScheduler } from "@/components/BookingScheduler";
import { SiteHeader } from "@/components/SiteHeader";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: `Book Online | ${business.name}`,
  description: `Choose a service, date and available time to book with ${business.name}.`,
};

function getSydneyTodayIso() {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Sydney",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value ?? "2026";
  const month = parts.find((part) => part.type === "month")?.value ?? "01";
  const day = parts.find((part) => part.type === "day")?.value ?? "01";

  return `${year}-${month}-${day}`;
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#070707] px-5 pb-8 pt-28 text-[#fff8ea] sm:px-8">
      <SiteHeader />
      <div className="mx-auto max-w-7xl">
        <section className="py-12 sm:py-16">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
            Online booking
          </p>
          <h1 className="max-w-4xl font-serif text-6xl font-bold leading-[0.9] text-[#fff8ea] sm:text-8xl">
            Pick your service, day and time.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#c9bca4]">
            Dates start from today and move forward week by week. Select an available appointment
            time, then continue to enter your details and payment.
          </p>
        </section>

        <BookingScheduler initialService={params.service} initialTodayIso={getSydneyTodayIso()} />
      </div>
    </main>
  );
}
