"use client";

import { FormEvent, useState } from "react";
import { business, services } from "@/lib/site";

type CheckoutFormProps = {
  service: string;
  dateLabel: string;
  time: string;
};

export function CheckoutForm({ service, dateLabel, time }: CheckoutFormProps) {
  const [status, setStatus] = useState("");
  const price = services.find((item) => item.name === service)?.price ?? "$10";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "Booking details captured. Connect Firebase and Stripe next to save this booking and take live payments.",
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#d9ae5f]/25 bg-[#101010] p-5 shadow-2xl shadow-black/30 sm:p-7"
      >
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
          Complete booking
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold leading-none text-[#fff8ea] sm:text-7xl">
          Your details and payment.
        </h1>

        <div className="mt-8 grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
              First name
              <input
                required
                name="firstName"
                className="min-h-12 w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 text-base text-[#f8f1e3] outline-none focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
              Last name
              <input
                required
                name="lastName"
                className="min-h-12 w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 text-base text-[#f8f1e3] outline-none focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
              Phone
              <input
                required
                name="phone"
                inputMode="tel"
                className="min-h-12 w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 text-base text-[#f8f1e3] outline-none focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
              Email
              <input
                required
                name="email"
                type="email"
                className="min-h-12 w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 text-base text-[#f8f1e3] outline-none focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
              />
            </label>
          </div>

          <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
            Notes
            <textarea
              name="notes"
              rows={4}
              placeholder="Anything the barber should know?"
              className="w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 py-3 text-base text-[#f8f1e3] outline-none placeholder:text-[#8d8272] focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
            />
          </label>

          <div className="rounded-2xl border border-[#d9ae5f]/20 bg-[#151515] p-5">
            <h2 className="text-sm font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
              Payment
            </h2>
            <div className="mt-5 grid gap-4">
              <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
                Card number
                <input
                  required
                  inputMode="numeric"
                  placeholder="1234 1234 1234 1234"
                  className="min-h-12 w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 text-base text-[#f8f1e3] outline-none placeholder:text-[#8d8272] focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
                  Expiry
                  <input
                    required
                    placeholder="MM / YY"
                    className="min-h-12 w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 text-base text-[#f8f1e3] outline-none placeholder:text-[#8d8272] focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#f8e6bd]">
                  CVC
                  <input
                    required
                    inputMode="numeric"
                    placeholder="123"
                    className="min-h-12 w-full rounded-lg border border-[#d9ae5f]/25 bg-[#1a1a1a] px-3 text-base text-[#f8f1e3] outline-none placeholder:text-[#8d8272] focus:border-[#f1ca7b] focus:ring-4 focus:ring-[#d9ae5f]/15"
                  />
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[52px] rounded-full bg-gradient-to-r from-[#f8d98b] via-[#d9ae5f] to-[#a87323] px-6 py-3 text-base font-black text-[#090806] shadow-lg shadow-[#d9ae5f]/20 transition hover:-translate-y-0.5"
          >
            Pay {price} and request booking
          </button>
          <p className="min-h-5 text-sm text-[#b9aa91]" aria-live="polite">
            {status}
          </p>
        </div>
      </form>

      <aside className="h-fit rounded-3xl border border-[#d9ae5f]/25 bg-[#151515] p-5 shadow-2xl shadow-black/30 sm:p-7 lg:sticky lg:top-28">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
          Booking summary
        </p>
        <dl className="mt-5 grid gap-4 text-sm font-bold text-[#b9aa91]">
          <div>
            <dt>Shop</dt>
            <dd className="mt-1 text-xl font-black text-[#fff8ea]">{business.name}</dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd className="mt-1 text-xl font-black text-[#fff8ea]">{service}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd className="mt-1 text-xl font-black text-[#fff8ea]">{dateLabel}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd className="mt-1 text-xl font-black text-[#fff8ea]">{time}</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd className="mt-1 text-3xl font-black text-[#f8d98b]">{price}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
