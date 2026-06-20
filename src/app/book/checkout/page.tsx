import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";
import { SiteHeader } from "@/components/SiteHeader";
import { business, services } from "@/lib/site";

export const metadata: Metadata = {
  title: `Complete Booking | ${business.name}`,
  description: `Enter customer details and payment information to complete a booking request for ${business.name}.`,
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string;
    date?: string;
    day?: string;
    label?: string;
    time?: string;
  }>;
}) {
  const params = await searchParams;
  const service = services.find((item) => item.name === params.service)?.name ?? services[0].name;
  const dateLabel = params.label ?? params.date ?? "Selected date";
  const time = params.time ?? "Selected time";

  return (
    <main className="min-h-screen bg-[#070707] px-5 pb-8 pt-28 text-[#fff8ea] sm:px-8">
      <SiteHeader />
      <div className="mx-auto max-w-7xl">
        <section className="py-12 sm:py-16">
          <CheckoutForm service={service} dateLabel={dateLabel} time={time} />
        </section>
      </div>
    </main>
  );
}
