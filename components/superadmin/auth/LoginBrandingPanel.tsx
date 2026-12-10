import React from "react";

const STATS = [
  {
    value: "50K+",
    label: "Active Learners",
    icon: (
      <svg className="h-5 w-5 text-sky-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    value: "10K+",
    label: "Practice Questions",
    icon: (
      <svg className="h-5 w-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    value: "5K+",
    label: "Study PDFs",
    icon: (
      <svg className="h-5 w-5 text-pink-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    value: "98%",
    label: "Student Satisfaction",
    icon: (
      <svg className="h-5 w-5 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8m-4-4v4m-4.5-9.5L5 9V5h3m8 7.5L19 9V5h-3M8 5h8v5a4 4 0 11-8 0V5z" />
      </svg>
    ),
  },
];

export default function LoginBrandingPanel() {
  return (
    <div className="relative flex flex-col justify-between px-6 py-8 text-white lg:px-12 lg:py-10">
      {/* Top Brand */}
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          {/* Graduation Cap Icon */}
          <div className="flex h-11 w-11 items-center justify-center">
            <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-md">
              <polygon points="24,6 4,16 24,26 44,16" fill="#38bdf8" />
              <path
                d="M12 21v9c0 4 5.4 7 12 7s12-3 12-7v-9l-12 6-12-6z"
                fill="#ffffff"
              />
              <path d="M40 18v12" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="40" cy="31" r="2.2" fill="#38bdf8" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Exam<span className="text-sky-400">Prep</span>
          </h1>
        </div>

        <p className="mt-2 text-sm text-indigo-100/90 sm:text-base">
          Your Complete Exam Preparation Platform
        </p>

        {/* Tagline */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xl font-bold tracking-tight sm:text-2xl lg:text-[26px]">
          <span>Practice</span>
          <span className="text-indigo-300">·</span>
          <span>Learn</span>
          <span className="text-indigo-300">·</span>
          <span>Analyse</span>
          <span className="text-indigo-300">·</span>
          <span className="relative inline-block bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text italic text-transparent">
            Succeed
            <svg
              viewBox="0 0 120 12"
              className="absolute -bottom-2 left-0 h-2.5 w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M2 9 Q 60 1 118 7"
                fill="none"
                stroke="#a855f7"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>

        {/* Sub-features */}
        <p className="mt-5 text-xs font-medium tracking-wide text-indigo-200/85 sm:text-sm">
          Mock Tests &nbsp;|&nbsp; Previous Year Questions &nbsp;|&nbsp; Study PDFs &nbsp;|&nbsp; Expert Content
        </p>
      </div>

      {/* Center Illustration */}
      <div className="relative mx-auto my-6 flex w-full max-w-md items-center justify-center">
        {/* Soft glow behind laptop */}
        <div className="absolute h-48 w-64 rounded-full bg-indigo-500/30 blur-3xl" />

        <svg
          viewBox="0 0 460 250"
          className="relative z-10 h-auto w-full drop-shadow-2xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Desk surface */}
          <ellipse cx="230" cy="222" rx="195" ry="12" fill="#1e1b4b" fillOpacity="0.55" />

          {/* Desk Lamp */}
          <path d="M72 216 L104 216 L96 208 L80 208 Z" fill="#4f46e5" />
          <path d="M88 208 L68 150 L98 112" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M92 104 L126 118 L112 136 L82 120 Z" fill="#7c3aed" />
          {/* Lamp light cone */}
          <polygon points="112,136 170,216 95,216" fill="url(#lampGlow)" fillOpacity="0.35" />

          {/* Stack of Books */}
          <rect x="44" y="196" width="84" height="18" rx="4" fill="#60a5fa" />
          <rect x="48" y="199" width="76" height="12" rx="2" fill="#dbeafe" />
          <rect x="52" y="178" width="74" height="18" rx="4" fill="#f472b6" />
          <rect x="56" y="181" width="66" height="12" rx="2" fill="#fce7f3" />
          <rect x="58" y="162" width="66" height="16" rx="4" fill="#818cf8" />

          {/* Pencil Cup */}
          <rect x="108" y="138" width="22" height="24" rx="4" fill="#a78bfa" />
          <line x1="114" y1="138" x2="111" y2="122" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="138" x2="121" y2="120" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <line x1="125" y1="138" x2="129" y2="125" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

          {/* Clipboard behind laptop right */}
          <g transform="rotate(6 320 150)">
            <rect x="284" y="88" width="86" height="118" rx="10" fill="#e0e7ff" />
            <rect x="310" y="82" width="34" height="12" rx="4" fill="#818cf8" />
            {/* Checkmarks */}
            <circle cx="304" cy="118" r="8" fill="#34d399" />
            <path d="M300 118 l3 3 l5 -6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="320" y="114" width="36" height="6" rx="3" fill="#94a3b8" />

            <circle cx="304" cy="144" r="8" fill="#34d399" />
            <path d="M300 144 l3 3 l5 -6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="320" y="140" width="36" height="6" rx="3" fill="#94a3b8" />

            <circle cx="304" cy="170" r="8" fill="#34d399" />
            <path d="M300 170 l3 3 l5 -6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="320" y="166" width="36" height="6" rx="3" fill="#94a3b8" />
          </g>

          {/* Laptop */}
          <rect x="148" y="106" width="160" height="104" rx="10" fill="#312e81" stroke="#6366f1" strokeWidth="3" />
          <rect x="156" y="114" width="144" height="88" rx="6" fill="#eff6ff" />
          {/* Video player area */}
          <rect x="164" y="122" width="76" height="48" rx="5" fill="#4f46e5" />
          <polygon points="196,137 196,155 212,146" fill="#ffffff" />
          {/* Right side lesson bars */}
          <rect x="248" y="124" width="44" height="8" rx="3" fill="#c7d2fe" />
          <rect x="248" y="138" width="44" height="8" rx="3" fill="#c7d2fe" />
          <rect x="248" y="152" width="44" height="8" rx="3" fill="#c7d2fe" />
          {/* Bottom progress bars */}
          <rect x="164" y="178" width="128" height="6" rx="3" fill="#cbd5e1" />
          <rect x="164" y="178" width="84" height="6" rx="3" fill="#38bdf8" />
          <rect x="164" y="189" width="90" height="5" rx="2.5" fill="#cbd5e1" />

          {/* Laptop Base */}
          <path d="M128 210 L328 210 L318 220 L138 220 Z" fill="#c7d2fe" />
          <rect x="206" y="212" width="44" height="3" rx="1.5" fill="#818cf8" />

          {/* Potted Plant */}
          <path d="M376 184 L406 184 L400 216 L382 216 Z" fill="#6366f1" />
          <path d="M391 184 C391 162 372 152 368 138 C382 142 392 156 391 184 Z" fill="#34d399" />
          <path d="M391 184 C391 158 408 144 416 132 C414 148 402 164 391 184 Z" fill="#10b981" />
          <path d="M391 184 C389 156 391 136 394 122 C398 138 397 160 391 184 Z" fill="#6ee7b7" />

          <defs>
            <linearGradient id="lampGlow" x1="112" y1="136" x2="132" y2="216" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c084fc" />
              <stop offset="1" stopColor="#c084fc" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom Stats */}
      <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <div className="flex items-center gap-1.5">
              {stat.icon}
              <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                {stat.value}
              </span>
            </div>
            <span className="mt-0.5 text-[11px] font-medium text-indigo-200/80 sm:text-xs">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
