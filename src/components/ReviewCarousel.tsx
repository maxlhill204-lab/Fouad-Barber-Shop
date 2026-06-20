"use client";

import { useRef } from "react";
import { reviews } from "@/lib/site";

export function ReviewCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const distance = Math.min(scroller.clientWidth * 0.88, 460);
    scroller.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  }

  return (
    <section id="reviews" className="overflow-hidden py-20 sm:py-28" aria-labelledby="reviews-title">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
            5-star reviews
          </p>
          <h2 id="reviews-title" className="max-w-3xl font-serif text-5xl font-bold leading-none text-[#fff8ea] sm:text-7xl">
            Proof from customers who care about the result.
          </h2>
        </div>
        <div className="hidden gap-3 sm:flex" aria-label="Review carousel controls">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="grid h-12 w-12 place-items-center rounded-full border border-[#d9ae5f]/35 bg-[#151515] text-2xl text-[#f8d98b] transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25"
            aria-label="Scroll reviews left"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="grid h-12 w-12 place-items-center rounded-full border border-[#d9ae5f]/35 bg-[#151515] text-2xl text-[#f8d98b] transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25"
            aria-label="Scroll reviews right"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="mt-10 grid auto-cols-[minmax(19rem,26rem)] grid-flow-col gap-4 overflow-x-auto px-5 pb-6 [scrollbar-color:#d9ae5f_#161616] [scrollbar-width:thin] sm:auto-cols-[minmax(22rem,28rem)] sm:px-8"
        tabIndex={0}
        aria-label="Scrollable list of five-star reviews"
      >
        {reviews.map((review) => (
          <article
            key={review.name}
            className="grid min-h-72 scroll-ml-5 rounded-2xl border border-[#d9ae5f]/25 bg-[#151515] p-6 shadow-xl shadow-black/20"
          >
            <div className="text-base tracking-[0.14em] text-[#d9ae5f]" aria-label="5 stars">
              ★★★★★
            </div>
            <p className="mt-6 font-serif text-3xl font-bold leading-tight text-[#fff8ea]">
              “{review.quote}”
            </p>
            <p className="mt-6 self-end text-sm font-black text-[#b9aa91]">{review.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
