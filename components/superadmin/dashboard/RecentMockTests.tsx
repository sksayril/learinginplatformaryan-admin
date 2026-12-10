import React from "react";

const MOCK_TESTS = [
  {
    name: "SSC CGL 2024 (Tier-I)",
    category: "SSC › CGL",
    categoryClass: "bg-indigo-100 text-indigo-700",
    questions: 100,
    status: "Published",
    statusClass: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "SSC CHSL 2024 (Tier-I)",
    category: "SSC › CHSL",
    categoryClass: "bg-violet-100 text-violet-700",
    questions: 100,
    status: "Published",
    statusClass: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "RRB NTPC 2023",
    category: "RRB › NTPC",
    categoryClass: "bg-sky-100 text-sky-700",
    questions: 120,
    status: "Unpublished",
    statusClass: "bg-red-100 text-red-600",
  },
];

export default function RecentMockTests() {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
          </svg>
          <h2 className="text-sm font-bold text-slate-800">Recent Mock Tests</h2>
        </div>
        <button type="button" className="text-xs font-semibold text-indigo-600 hover:underline">
          View All →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[460px] text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500">
              <th className="pb-2.5">Test Name</th>
              <th className="pb-2.5">Category</th>
              <th className="pb-2.5 text-center">Questions</th>
              <th className="pb-2.5 text-center">Status</th>
              <th className="pb-2.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_TESTS.map((test) => (
              <tr key={test.name} className="hover:bg-slate-50/70">
                <td className="py-3 font-semibold text-slate-800">{test.name}</td>
                <td className="py-3">
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${test.categoryClass}`}>
                    {test.category}
                  </span>
                </td>
                <td className="py-3 text-center font-medium text-slate-700">{test.questions}</td>
                <td className="py-3 text-center">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${test.statusClass}`}>
                    {test.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button type="button" aria-label="Edit" className="text-indigo-600 hover:text-indigo-800">
                      ✎
                    </button>
                    <button type="button" aria-label="Delete" className="text-red-500 hover:text-red-700">
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
