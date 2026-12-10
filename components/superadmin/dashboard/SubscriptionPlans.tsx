import React from "react";

const PLANS = [
  { name: "Free Plan", price: "₹0", status: "Enabled", ads: "On" },
  { name: "1 Month", price: "₹99", status: "Enabled", ads: "Off" },
  { name: "3 Months", price: "₹199", status: "Enabled", ads: "Off" },
  { name: "6 Months", price: "₹399", status: "Enabled", ads: "Off" },
  { name: "1 Year", price: "₹699", status: "Enabled", ads: "Off" },
];

export default function SubscriptionPlans() {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
          </svg>
          <h2 className="text-sm font-bold text-slate-800">Subscription Plans</h2>
        </div>
        <button type="button" className="text-xs font-semibold text-indigo-600 hover:underline">
          View All →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[380px] text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500">
              <th className="pb-2.5">Plan</th>
              <th className="pb-2.5">Price</th>
              <th className="pb-2.5 text-center">Status</th>
              <th className="pb-2.5 text-center">Ads</th>
              <th className="pb-2.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {PLANS.map((plan) => (
              <tr key={plan.name} className="hover:bg-slate-50/70">
                <td className="py-2 font-semibold text-slate-800">{plan.name}</td>
                <td className="py-2 font-semibold text-slate-700">{plan.price}</td>
                <td className="py-2 text-center">
                  <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    {plan.status}
                  </span>
                </td>
                <td className="py-2 text-center">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      plan.ads === "On"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {plan.ads}
                  </span>
                </td>
                <td className="py-2 text-right">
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
