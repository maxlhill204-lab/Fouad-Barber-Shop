import Image from "next/image";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ServiceSelector } from "@/components/ServiceSelector";
import { SiteHeader } from "@/components/SiteHeader";
import { business, openingHours, reviews, seoKeywords, services } from "@/lib/site";

const primaryButton =
  "inline-flex min-h-[52px] items-center justify-center rounded-full bg-gradient-to-r from-[#f8d98b] via-[#d9ae5f] to-[#a87323] px-6 py-3 text-base font-black text-[#090806] shadow-lg shadow-[#d9ae5f]/20 transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/30";

const secondaryButton =
  "inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#d9ae5f]/35 bg-[#161616]/80 px-6 py-3 text-base font-black text-[#fff8ea] transition hover:-translate-y-0.5 hover:border-[#f8d98b]/70 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Barbershop",
    name: business.name,
    image: ["/foaudinterior.jpg", "/foaudcustomerandowner.png"],
    telephone: business.phoneHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: "90 Second Ave",
      addressLocality: "Altona North",
      addressRegion: "VIC",
      postalCode: "3025",
      addressCountry: "AU",
    },
    areaServed: business.serviceArea,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "65",
    },
    priceRange: "$$",
    openingHoursSpecification: openingHours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.day,
      opens: item.timeSlots.length ? item.timeSlots[0] : undefined,
      closes: item.timeSlots.length ? item.hours.split("-")[1] : undefined,
    })),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: `${service.name} Williamstown`,
      },
    })),
    review: reviews.slice(0, 5).map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.name,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      reviewBody: review.quote,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader />

      <main id="top">
        <section className="relative isolate overflow-hidden px-5 pb-14 pt-32 sm:px-8 lg:min-h-[88vh] lg:pt-36">
          <Image
            src="/foaudinterior.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#070707_0%,rgba(7,7,7,0.88)_38%,rgba(7,7,7,0.56)_100%),linear-gradient(180deg,rgba(7,7,7,0.12)_0%,#070707_94%)]" />

          <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                Premium barber shop near Williamstown
              </p>
              <h1 className="max-w-5xl font-serif text-6xl font-bold leading-[0.88] text-[#fff8ea] sm:text-8xl lg:text-[7.5rem]">
                Fouad Barber Shop
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#ddd0b8] sm:text-2xl">
                Premium men&apos;s haircuts, skin fades and beard grooming for clients who want to
                leave looking sharp, clean and confident.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className={primaryButton} href="/book">
                  Book your haircut
                </a>
                <a className={secondaryButton} href={`tel:${business.phoneHref}`}>
                  {business.phoneDisplay}
                </a>
              </div>

              <dl className="mt-12 grid max-w-3xl grid-cols-3 gap-4 border-t border-[#d9ae5f]/25 pt-6">
                <div>
                  <dt className="font-serif text-4xl font-bold leading-none text-[#f8d98b] sm:text-5xl">
                    4.7
                  </dt>
                  <dd className="mt-1 text-xs font-black text-[#c9bca4] sm:text-sm">
                    Google rating
                  </dd>
                </div>
                <div>
                  <dt className="font-serif text-4xl font-bold leading-none text-[#f8d98b] sm:text-5xl">
                    65
                  </dt>
                  <dd className="mt-1 text-xs font-black text-[#c9bca4] sm:text-sm">
                    reviews
                  </dd>
                </div>
                <div>
                  <dt className="font-serif text-4xl font-bold leading-none text-[#f8d98b] sm:text-5xl">
                    5★
                  </dt>
                  <dd className="mt-1 text-xs font-black text-[#c9bca4] sm:text-sm">
                    service proof
                  </dd>
                </div>
              </dl>
            </div>

            <aside className="hidden rounded-2xl border border-[#d9ae5f]/25 bg-[#0d0d0d]/90 p-5 shadow-2xl shadow-black/40 lg:block">
              <p className="font-serif text-3xl font-bold leading-none text-[#fff8ea]">
                Ready for a clean result?
              </p>
              <div className="mt-5 grid gap-2">
                <a
                  className="flex min-h-12 items-center justify-between border-t border-[#d9ae5f]/20 text-sm font-black text-[#f8d98b]"
                  href="#services"
                >
                  Choose a service <span aria-hidden="true">→</span>
                </a>
                <a
                  className="flex min-h-12 items-center justify-between border-t border-[#d9ae5f]/20 text-sm font-black text-[#f8d98b]"
                  href="/book"
                >
                  Pick date and time <span aria-hidden="true">→</span>
                </a>
                <a
                  className="flex min-h-12 items-center justify-between border-t border-[#d9ae5f]/20 text-sm font-black text-[#f8d98b]"
                  href={business.mapsUrl}
                >
                  Get directions <span aria-hidden="true">→</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-y border-[#d9ae5f]/20 bg-[#101010]" aria-label="Booking steps">
          <div className="mx-auto grid max-w-7xl divide-y divide-[#d9ae5f]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {["Choose a service", "Pick date and time", "Complete booking"].map((step, index) => (
              <a
                key={step}
                href={index === 0 ? "#services" : "/book"}
                className="grid gap-2 px-5 py-6 transition hover:bg-[#171717] sm:px-8"
              >
                <span className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                  Step {index + 1}
                </span>
                <strong className="text-2xl font-black text-[#fff8ea]">{step}</strong>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_25rem]">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
              Custom-built for Fouad Barber Shop
            </p>
            <h2 className="max-w-4xl font-serif text-5xl font-bold leading-none text-[#fff8ea] sm:text-7xl">
              A premium barber experience that feels direct, trusted and easy to book.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#b9aa91]">
              Fouad Barber Shop is positioned for clients searching for Barber Williamstown,
              Skin Fade Williamstown, Men&apos;s Haircuts Williamstown and Barber Near Me, while
              making the Altona North shop location clear. The next action stays obvious at every
              point: pick a service, send a text, arrive.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#d9ae5f]/25 bg-[#151515] shadow-2xl shadow-black/35">
            <Image
              src="/foaudcustomerandowner.png"
              alt="A client after a premium barber appointment"
              width={448}
              height={596}
              className="aspect-[4/5] h-full w-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-xl border border-[#d9ae5f]/25 bg-[#080808]/85 p-4">
              <p className="font-black text-[#f8d98b]">Trusted local reputation</p>
              <p className="mt-1 text-sm text-[#c9bca4]">Haircuts, fades, service and value.</p>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-end">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                Services
              </p>
              <h2 className="font-serif text-5xl font-bold leading-none text-[#fff8ea] sm:text-7xl">
                Choose your finish.
              </h2>
            </div>
            <p className="text-lg leading-8 text-[#b9aa91]">
              Every service card leads straight to booking, reducing friction for visitors who are
              ready to convert.
            </p>
          </div>
          <ServiceSelector />
        </section>

        <ReviewCarousel />

        <section id="booking" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="relative isolate overflow-hidden rounded-3xl border border-[#d9ae5f]/25 bg-[#0f0f0f] p-7 shadow-2xl shadow-black/35 sm:p-10 lg:p-14">
            <Image
              src="/foaudinterior.jpg"
              alt=""
              fill
              sizes="100vw"
              className="-z-20 object-cover opacity-[0.16]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f0f0f] via-[#0f0f0f]/95 to-[#0f0f0f]/70" />
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                Book on a dedicated page
              </p>
              <h2 className="max-w-2xl font-serif text-5xl font-bold leading-none text-[#fff8ea] sm:text-7xl">
                Choose your appointment without leaving the booking flow.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#c9bca4]">
                Booking now opens in its own clean page. Pick a service, move week by week through
                available dates, choose a time, then complete your details and payment step.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className={primaryButton} href="/book">
                  Start booking
                </a>
                <a className={secondaryButton} href={business.mapsUrl}>
                  Directions
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="location"
          className="mx-auto grid max-w-7xl gap-8 border-t border-[#d9ae5f]/20 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
        >
          <div className="grid gap-7">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
              Visit Fouad Barber Shop
            </p>
            <h2 className="font-serif text-5xl font-bold leading-none text-[#fff8ea] sm:text-7xl">
              Premium barbering at {business.address}.
            </h2>
            <div className="rounded-2xl border border-[#d9ae5f]/20 bg-[#151515] p-5">
              <h3 className="text-sm font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                Opening hours
              </h3>
              <dl className="mt-5 grid gap-3 text-sm font-bold text-[#e7dbc3]">
                {openingHours.map((item) => (
                  <div
                    key={item.day}
                    className="grid grid-cols-[7rem_1fr] gap-4 border-t border-[#d9ae5f]/15 pt-3 first:border-t-0 first:pt-0"
                  >
                    <dt>{item.day}</dt>
                    <dd className={item.hours === "Closed" ? "text-[#a89470]" : "text-[#fff8ea]"}>
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-2xl border border-[#d9ae5f]/25 bg-[#151515] shadow-2xl shadow-black/30">
              <iframe
                title="Google map showing Fouad Barber Shop at 90 Second Ave, Altona North"
                src={business.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[22rem] w-full border-0"
                allowFullScreen
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <a
                className="rounded-2xl border border-[#d9ae5f]/20 bg-[#151515] p-5"
                href={`tel:${business.phoneHref}`}
              >
                <span className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                  Phone
                </span>
                <strong className="mt-3 block text-xl font-black text-[#fff8ea]">
                  {business.phoneDisplay}
                </strong>
              </a>
              <a
                className="rounded-2xl border border-[#d9ae5f]/20 bg-[#151515] p-5"
                href={business.mapsUrl}
              >
                <span className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                  Map
                </span>
                <strong className="mt-3 block text-xl font-black text-[#fff8ea]">
                  Get directions
                </strong>
              </a>
              <a
                className="rounded-2xl border border-[#d9ae5f]/20 bg-[#151515] p-5"
                href={business.instagramUrl}
              >
                <span className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                  Social
                </span>
                <strong className="mt-3 block text-xl font-black text-[#fff8ea]">
                  Instagram
                </strong>
              </a>
            </div>
          </div>
        </section>

        <section className="border-y border-[#d9ae5f]/20 bg-[#101010] px-5 py-8 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-3 text-sm font-bold text-[#b9aa91]">
            {seoKeywords.map((keyword) => (
              <span key={keyword} className="rounded-full border border-[#d9ae5f]/20 px-4 py-2">
                {keyword}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm font-bold text-[#7e7568] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>{business.name}</span>
        <span>Premium barber website built for Fouad Barber Shop.</span>
      </footer>
    </>
  );
}
