"use client";

import { useRouter } from "next/navigation";
import { services } from "@/lib/site";

export function ServiceSelector() {
  const router = useRouter();

  function selectService(serviceName: string) {
    router.push(`/book?service=${encodeURIComponent(serviceName)}`);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" role="list">
      {services.map((service, index) => (
        <button
          key={service.id}
          type="button"
          onClick={() => selectService(service.name)}
          className={`group grid min-h-64 rounded-2xl border p-6 text-left transition hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25 ${
            index === 1
              ? "border-[#f1ca7b]/70 bg-[#251f13]"
              : "border-[#d9ae5f]/20 bg-[#131313] hover:border-[#d9ae5f]/55"
          }`}
          role="listitem"
        >
          <span className="text-sm font-black text-[#d9ae5f]">{service.number}</span>
          <span className="self-end font-serif text-3xl font-bold leading-none text-[#fff8ea]">
            {service.name}
          </span>
          <span className="mt-4 text-sm leading-6 text-[#b9aa91]">{service.description}</span>
        </button>
      ))}
    </div>
  );
}
