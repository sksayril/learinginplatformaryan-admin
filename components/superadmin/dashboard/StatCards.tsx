import React from "react";

const CARDS = [
  {
    title: "Total Active Users",
    value: "24,532",
    change: "+12.5%",
    bg: "bg-[#eaf2ff]",
    iconBg: "bg-blue-500/15 text-blue-600",
    watermarkColor: "text-blue-200/70",
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
  },
  {
    title: "Total Mock Tests",
    value: "392",
    change: "+8.3%",
    bg: "bg-[#f1ebff]",
    iconBg: "bg-violet-500/15 text-violet-600",
    watermarkColor: "text-violet-200/70",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Total PYQ Questions",
    value: "1,28,450",
    change: "+15.2%",
    bg: "bg-[#fff0e1]",
    iconBg: "bg-amber-500/15 text-amber-600",
    watermarkColor: "text-amber-200/70",
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
      </svg>
    ),
  },
  {
    title: "Total PDF Papers",
    value: "1,842",
    change: "+6.9%",
    bg: "bg-[#e6f8ec]",
    iconBg: "bg-emerald-500/15 text-emerald-600",
    watermarkColor: "text-emerald-200/70",
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM8 15h8v2H8v-2zm0-4h8v2H8v-2z" />
      </svg>
    ),
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {CARDS.map((card) => (
        <div
          key={card.title}
          className={`relative overflow-hidden rounded-2xl ${card.bg} p-5 shadow-xs transition hover:shadow-sm`}
        >
          <div className="relative z-10 flex items-center gap-3.5">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}>
              {card.icon}
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600">{card.title}</p>
              <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-slate-900">
                {card.value}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-100/90 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                ↑ {card.change}
              </span>
            </div>
          </div>

          {/* Subtle watermark icon on right */}
          <div className={`pointer-events-none absolute -bottom-2 -right-2 scale-[2.4] opacity-45 ${card.watermarkColor}`}>
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
