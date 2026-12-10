"use client";

import React, { useState } from "react";

const CATEGORIES = [
  {
    name: "SSC",
    count: "3 Sub Categories",
    subcategories: ["CGL", "CHSL", "MTS"],
  },
  {
    name: "RRB",
    count: "2 Sub Categories",
    subcategories: ["NTPC", "Group D"],
  },
  {
    name: "UPSC",
    count: "2 Sub Categories",
    subcategories: ["Prelims", "Mains"],
  },
];

const PDF_UPLOADS = [
  {
    title: "SSC CGL 2023 (Tier-I) - Shift 1.pdf",
    meta: "SSC • CGL • 2023 • Shift 1",
    badge: "Premium",
    badgeClass: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "SSC CHSL 2022 - Shift 2.pdf",
    meta: "SSC • CHSL • 2022 • Shift 2",
    badge: "Free",
    badgeClass: "bg-sky-100 text-sky-700",
  },
  {
    title: "RRB NTPC 2021 - Shift 1.pdf",
    meta: "RRB • NTPC • 2021 • Shift 1",
    badge: "Premium",
    badgeClass: "bg-emerald-100 text-emerald-700",
  },
];

export default function BottomWidgets() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    SSC: true,
    RRB: false,
    UPSC: false,
  });

  const toggle = (name: string) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Category Overview */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-4">
        <div className="mb-3.5 flex items-center gap-2">
          <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          <h2 className="text-sm font-bold text-slate-800">Category Overview</h2>
        </div>

        <div className="space-y-2.5 text-xs">
          {CATEGORIES.map((cat) => {
            const isOpen = !!expanded[cat.name];
            return (
              <div key={cat.name}>
                <div className="flex items-center justify-between rounded-lg py-1 hover:bg-slate-50">
                  <button
                    type="button"
                    onClick={() => toggle(cat.name)}
                    className="flex items-center gap-2 font-bold text-slate-800"
                  >
                    <span className="text-slate-400">{isOpen ? "⌄" : "›"}</span>
                    <span>{cat.name}</span>
                    <span className="font-normal text-slate-400">
                      ({cat.count})
                    </span>
                  </button>
                  <div className="flex items-center gap-2 text-xs">
                    <button type="button" className="text-slate-500 hover:text-indigo-600">⊕</button>
                    <button type="button" className="text-indigo-600 hover:text-indigo-800">✎</button>
                    <button type="button" className="text-red-500 hover:text-red-700">🗑</button>
                  </div>
                </div>

                {isOpen && (
                  <ul className="mt-1 space-y-1.5 border-l border-slate-200 pl-4 ml-2">
                    {cat.subcategories.map((sub) => (
                      <li key={sub} className="flex items-center gap-2 text-slate-600">
                        <span className="text-blue-500">📁</span>
                        <span className="font-medium">{sub}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent PDF Uploads */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-4">
        <div className="mb-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-600">
              PDF
            </span>
            <h2 className="text-sm font-bold text-slate-800">Recent PDF Uploads</h2>
          </div>
          <button type="button" className="text-xs font-semibold text-indigo-600 hover:underline">
            View All →
          </button>
        </div>

        <div className="space-y-3">
          {PDF_UPLOADS.map((pdf) => (
            <div
              key={pdf.title}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/50 p-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-[10px] font-extrabold text-red-600">
                  PDF
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-800">
                    {pdf.title}
                  </p>
                  <p className="truncate text-[10px] text-slate-500">{pdf.meta}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${pdf.badgeClass}`}>
                  {pdf.badge}
                </span>
                <button type="button" className="text-xs text-slate-500 hover:text-indigo-600">👁</button>
                <button type="button" className="text-xs text-indigo-600 hover:text-indigo-800">✎</button>
                <button type="button" className="text-xs text-red-500 hover:text-red-700">🗑</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Users Growth Chart */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-4">
        <div className="mb-3 flex items-center gap-2">
          <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <h2 className="text-sm font-bold text-slate-800">Users Growth</h2>
        </div>

        <div className="w-full">
          <svg viewBox="0 0 320 155" className="h-auto w-full">
            <defs>
              <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.03" />
              </linearGradient>
            </defs>

            {/* Y-axis labels & grid */}
            {[
              { y: 20, label: "25K" },
              { y: 44, label: "20K" },
              { y: 68, label: "15K" },
              { y: 92, label: "10K" },
              { y: 116, label: "5K" },
              { y: 135, label: "0" },
            ].map((tick) => (
              <g key={tick.label}>
                <text x="24" y={tick.y + 3} textAnchor="end" className="fill-slate-400 text-[9px]">
                  {tick.label}
                </text>
                <line x1="32" y1={tick.y} x2="305" y2={tick.y} stroke="#e2e8f0" strokeWidth="1" />
              </g>
            ))}

            {/* Area */}
            <path
              d="M40 105 L82 93 L124 81 L166 68 L208 55 L250 40 L292 22 L292 135 L40 135 Z"
              fill="url(#growthFill)"
            />

            {/* Line */}
            <path
              d="M40 105 L82 93 L124 81 L166 68 L208 55 L250 40 L292 22"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Data points */}
            {[
              [40, 105],
              [82, 93],
              [124, 81],
              [166, 68],
              [208, 55],
              [250, 40],
              [292, 22],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
            ))}

            {/* X-axis labels */}
            {[
              { x: 40, label: "Nov 10" },
              { x: 82, label: "Nov 15" },
              { x: 124, label: "Nov 20" },
              { x: 166, label: "Nov 25" },
              { x: 208, label: "Nov 30" },
              { x: 250, label: "Dec 05" },
              { x: 292, label: "Dec 10" },
            ].map((tick) => (
              <text key={tick.label} x={tick.x} y="150" textAnchor="middle" className="fill-slate-400 text-[8.5px]">
                {tick.label}
              </text>
            ))}
          </svg>
        </div>
      </section>
    </div>
  );
}
