"use client";

import { useMemo, useState } from "react";
import { openingHours, services } from "@/lib/site";

type BookingSchedulerProps = {
  initialService?: string;
  initialTodayIso: string;
};

type DateOption = {
  isoDate: string;
  dayName: string;
  dayNumber: string;
  month: string;
  label: string;
  hours: (typeof openingHours)[number];
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseIsoDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function buildDateOption(date: Date): DateOption {
  const dayName = dayNames[date.getDay()];
  const hours =
    openingHours.find((item) => item.day === dayName) ??
    openingHours.find((item) => item.day === "Monday") ??
    openingHours[0];

  return {
    isoDate: toIsoDate(date),
    dayName,
    dayNumber: String(date.getDate()).padStart(2, "0"),
    month: monthNames[date.getMonth()],
    label: `${dayName} ${date.getDate()} ${monthNames[date.getMonth()]}`,
    hours,
  };
}

export function BookingScheduler({ initialService, initialTodayIso }: BookingSchedulerProps) {
  const defaultService =
    services.find((service) => service.name === initialService)?.name ?? services[0].name;
  const [service, setService] = useState(defaultService);
  const [weekOffset, setWeekOffset] = useState(0);

  const dateOptions = useMemo(() => {
    const today = parseIsoDate(initialTodayIso);
    today.setDate(today.getDate() + weekOffset * 7);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() + index);
      return buildDateOption(date);
    });
  }, [initialTodayIso, weekOffset]);

  const firstOpenDate = dateOptions.find((date) => date.hours.timeSlots.length) ?? dateOptions[0];
  const [selectedDate, setSelectedDate] = useState(firstOpenDate.isoDate);
  const activeDate = dateOptions.find((date) => date.isoDate === selectedDate) ?? firstOpenDate;
  const [selectedTime, setSelectedTime] = useState(activeDate.hours.timeSlots[0] ?? "");

  function chooseDate(date: DateOption) {
    setSelectedDate(date.isoDate);
    setSelectedTime(date.hours.timeSlots[0] ?? "");
  }

  function changeWeek(direction: "previous" | "next") {
    setWeekOffset((current) => {
      const nextOffset = direction === "previous" ? Math.max(0, current - 1) : current + 1;
      const today = parseIsoDate(initialTodayIso);
      today.setDate(today.getDate() + nextOffset * 7);
      const nextOptions = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() + index);
        return buildDateOption(date);
      });
      const nextOpenDate = nextOptions.find((date) => date.hours.timeSlots.length) ?? nextOptions[0];

      setSelectedDate(nextOpenDate.isoDate);
      setSelectedTime(nextOpenDate.hours.timeSlots[0] ?? "");

      return nextOffset;
    });
  }

  function continueToCheckout() {
    if (!selectedTime || !activeDate.hours.timeSlots.length) return;

    const params = new URLSearchParams({
      service,
      date: activeDate.isoDate,
      day: activeDate.dayName,
      label: activeDate.label,
      time: selectedTime,
    });

    window.location.href = `/book/checkout?${params.toString()}`;
  }

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="grid min-w-0 gap-8">
        <section className="min-w-0 rounded-3xl border border-[#d9ae5f]/25 bg-[#101010] p-5 shadow-2xl shadow-black/30 sm:p-7">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">Service</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {services.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setService(item.name)}
                className={`rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25 ${
                  service === item.name
                    ? "border-[#f8d98b] bg-[#251f13]"
                    : "border-[#d9ae5f]/20 bg-[#151515]"
                }`}
              >
                <span className="text-sm font-black text-[#d9ae5f]">{item.name}</span>
                <span className="mt-3 block text-sm leading-6 text-[#b9aa91]">
                  {item.duration} · price {item.price}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="min-w-0 overflow-hidden rounded-3xl border border-[#d9ae5f]/25 bg-[#101010] p-5 shadow-2xl shadow-black/30 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
                Select date
              </p>
              <h2 className="mt-2 font-serif text-4xl font-bold leading-none text-[#fff8ea]">
                Week {weekOffset + 1}
              </h2>
            </div>
            <div className="flex gap-2" aria-label="Week controls">
              <button
                type="button"
                onClick={() => changeWeek("previous")}
                disabled={weekOffset === 0}
                className="grid h-11 w-11 place-items-center rounded-full border border-[#d9ae5f]/30 bg-[#151515] text-2xl text-[#f8d98b] disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Previous week"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => changeWeek("next")}
                className="grid h-11 w-11 place-items-center rounded-full border border-[#d9ae5f]/30 bg-[#151515] text-2xl text-[#f8d98b]"
                aria-label="Next week"
              >
                ›
              </button>
            </div>
          </div>

          <div
            className="mt-6 grid w-full min-w-0 auto-cols-[8.5rem] grid-flow-col gap-3 overflow-x-auto pb-3 [scrollbar-color:#d9ae5f_#161616] [scrollbar-width:thin]"
            aria-label="Date selector"
          >
            {dateOptions.map((date) => {
              const isSelected = selectedDate === date.isoDate;
              const isClosed = !date.hours.timeSlots.length;

              return (
                <button
                  key={date.isoDate}
                  type="button"
                  onClick={() => chooseDate(date)}
                  className={`grid min-h-36 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25 ${
                    isSelected
                      ? "border-[#f8d98b] bg-[#251f13]"
                      : "border-[#d9ae5f]/20 bg-[#151515]"
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-[0.14em] text-[#d9ae5f]">
                    {date.dayName.slice(0, 3)}
                  </span>
                  <span className="font-serif text-5xl font-bold leading-none text-[#fff8ea]">
                    {date.dayNumber}
                  </span>
                  <span className="text-sm font-black text-[#c9bca4]">{date.month}</span>
                  <span className={isClosed ? "text-sm font-black text-[#a89470]" : "text-sm font-black text-[#f8d98b]"}>
                    {isClosed ? "Closed" : date.hours.hours}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="min-w-0 rounded-3xl border border-[#d9ae5f]/25 bg-[#101010] p-5 shadow-2xl shadow-black/30 sm:p-7">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">
            Available times
          </p>
          <h2 className="mt-2 font-serif text-4xl font-bold leading-none text-[#fff8ea]">
            {activeDate.label}
          </h2>

          {activeDate.hours.timeSlots.length ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {activeDate.hours.timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(slot)}
                  className={`min-h-12 rounded-xl border px-4 py-3 text-sm font-black transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25 ${
                    selectedTime === slot
                      ? "border-[#f8d98b] bg-[#d9ae5f] text-[#090806]"
                      : "border-[#d9ae5f]/20 bg-[#151515] text-[#fff8ea]"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-[#d9ae5f]/20 bg-[#151515] p-5 text-[#b9aa91]">
              Fouad Barber Shop is closed on this day. Move to another date to see available
              appointment times.
            </p>
          )}
        </section>
      </div>

      <aside className="h-fit rounded-3xl border border-[#d9ae5f]/25 bg-[#151515] p-5 shadow-2xl shadow-black/30 sm:p-7 lg:sticky lg:top-28">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9ae5f]">Summary</p>
        <dl className="mt-5 grid gap-4 text-sm font-bold text-[#b9aa91]">
          <div>
            <dt>Service</dt>
            <dd className="mt-1 text-xl font-black text-[#fff8ea]">{service}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd className="mt-1 text-xl font-black text-[#fff8ea]">{activeDate.label}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd className="mt-1 text-xl font-black text-[#fff8ea]">
              {selectedTime || "Choose another day"}
            </dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd className="mt-1 text-xl font-black text-[#f8d98b]">
              {services.find((item) => item.name === service)?.price ?? "$10"}
            </dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={continueToCheckout}
          disabled={!selectedTime || !activeDate.hours.timeSlots.length}
          className="mt-7 min-h-[52px] w-full rounded-full bg-gradient-to-r from-[#f8d98b] via-[#d9ae5f] to-[#a87323] px-6 py-3 text-base font-black text-[#090806] shadow-lg shadow-[#d9ae5f]/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Continue
        </button>
      </aside>
    </div>
  );
}
