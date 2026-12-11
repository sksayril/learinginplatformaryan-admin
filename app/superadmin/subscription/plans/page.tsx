"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface PlanItem {
  id: number;
  name: string;
  duration: string;
  price: number;
  features: string[];
  ads: boolean;
  status: "Active" | "Inactive";
}

const INITIAL_PLANS: PlanItem[] = [
  {
    id: 1,
    name: "Free Plan",
    duration: "Lifetime",
    price: 0,
    features: ["Limited Mock Tests", "Limited PYQ Questions", "Limited PDF Access"],
    ads: true,
    status: "Active",
  },
  {
    id: 2,
    name: "1 Month Plan",
    duration: "1 Month",
    price: 99,
    features: ["All Mock Tests", "All PYQ Questions", "Premium PDF Access"],
    ads: false,
    status: "Active",
  },
  {
    id: 3,
    name: "3 Months Plan",
    duration: "3 Months",
    price: 199,
    features: ["All Mock Tests", "All PYQ Questions", "Premium PDF Access"],
    ads: false,
    status: "Active",
  },
  {
    id: 4,
    name: "6 Months Plan",
    duration: "6 Months",
    price: 399,
    features: ["All Mock Tests", "All PYQ Questions", "Premium PDF Access"],
    ads: false,
    status: "Active",
  },
  {
    id: 5,
    name: "1 Year Plan",
    duration: "1 Year",
    price: 699,
    features: ["All Mock Tests", "All PYQ Questions", "Premium PDF Access"],
    ads: false,
    status: "Active",
  },
];

export default function SubscriptionPlansPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [plans, setPlans] = useState<PlanItem[]>(INITIAL_PLANS);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(2);

  const [formName, setFormName] = useState("1 Month Plan");
  const [formDuration, setFormDuration] = useState("1 Month");
  const [formPrice, setFormPrice] = useState("99");
  const [featMock, setFeatMock] = useState(true);
  const [featPyq, setFeatPyq] = useState(true);
  const [featPdf, setFeatPdf] = useState(true);
  const [featAdFree, setFeatAdFree] = useState(false);
  const [formActive, setFormActive] = useState(true);
  const [formShowAds, setFormShowAds] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
    }
  }, [router]);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const openNewPlan = () => {
    setEditingId(null);
    setFormName("");
    setFormDuration("1 Month");
    setFormPrice("");
    setFeatMock(true);
    setFeatPyq(true);
    setFeatPdf(true);
    setFeatAdFree(false);
    setFormActive(true);
    setFormShowAds(false);
    setDrawerOpen(true);
  };

  const loadPlanIntoDrawer = (plan: PlanItem) => {
    setEditingId(plan.id);
    setFormName(plan.name);
    setFormDuration(plan.duration);
    setFormPrice(String(plan.price));
    setFormActive(plan.status === "Active");
    setFormShowAds(plan.ads);
    setDrawerOpen(true);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const features: string[] = [];
    if (featMock) features.push("All Mock Tests");
    if (featPyq) features.push("All PYQ Questions");
    if (featPdf) features.push("Premium PDF Access");
    if (featAdFree) features.push("Ad Free Experience");

    if (editingId !== null) {
      setPlans((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: formName.trim(),
                duration: formDuration,
                price: Number(formPrice) || 0,
                features: features.length ? features : p.features,
                ads: formShowAds,
                status: formActive ? "Active" : "Inactive",
              }
            : p
        )
      );
      showToast("Subscription plan updated!");
    } else {
      const nextId = plans.length ? Math.max(...plans.map((p) => p.id)) + 1 : 1;
      setPlans((prev) => [
        ...prev,
        {
          id: nextId,
          name: formName.trim(),
          duration: formDuration,
          price: Number(formPrice) || 0,
          features: features.length ? features : ["All Mock Tests"],
          ads: formShowAds,
          status: formActive ? "Active" : "Inactive",
        },
      ]);
      showToast("New subscription plan created!");
    }
  };

  const handleDelete = (id: number) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) setEditingId(null);
    showToast("Plan deleted.");
  };

  return (
    <div className="flex min-h-screen bg-[#f4f6fb] text-slate-900">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        collapsed={sidebarCollapsed}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onToggleSidebar={handleToggleSidebar}
          searchPlaceholder="Search users, plans, transactions..."
        />

        <main className="flex-1 p-4 sm:p-6">
          {toast && (
            <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 shadow-xs">
              ✓ {toast}
            </div>
          )}

          {/* Breadcrumb */}
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <span>Subscription</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Subscription Plans</span>
          </nav>

          {/* Header */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600">
                👑
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Subscription Plans
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Create, manage and control subscription plans, pricing and access.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => showToast("Payment Settings opened.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                ⚙️ Payment Settings
              </button>
              <Link
                href="/superadmin/subscription/transactions"
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                📄 Transaction Logs
              </Link>
              <button
                type="button"
                onClick={openNewPlan}
                className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
              >
                + Add New Plan
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main */}
            <div className={`space-y-5 ${drawerOpen ? "xl:col-span-8" : "xl:col-span-12"}`}>
              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    👥
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Subscribers</p>
                    <p className="text-lg font-extrabold text-slate-900">4,892</p>
                    <span className="text-[10px] font-bold text-emerald-700">↑ +12.5%</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    👑
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Active Plans</p>
                    <p className="text-lg font-extrabold text-slate-900">4,325</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#ffeaea] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600">
                    🕒
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Expired Users</p>
                    <p className="text-lg font-extrabold text-slate-900">567</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#f1ebff] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600">
                    ₹
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Monthly Revenue</p>
                    <p className="text-lg font-extrabold text-slate-900">₹1,97,402</p>
                    <span className="text-[10px] font-bold text-emerald-700">↑ +18.3%</span>
                  </div>
                </div>
              </div>

              {/* Plans Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-indigo-600">⚙️</span>
                  <span>Subscription Plans ({plans.length})</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">#</th>
                        <th className="py-2.5 pr-3">Plan Name</th>
                        <th className="py-2.5 px-2">Duration</th>
                        <th className="py-2.5 px-2">Price (₹)</th>
                        <th className="py-2.5 px-2">Features / Access</th>
                        <th className="py-2.5 px-2 text-center">Ads</th>
                        <th className="py-2.5 px-2 text-center">Status</th>
                        <th className="py-2.5 pl-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {plans.map((plan, idx) => (
                        <tr
                          key={plan.id}
                          className={`hover:bg-slate-50/80 ${
                            editingId === plan.id ? "bg-indigo-50/40" : ""
                          }`}
                        >
                          <td className="py-3 pr-2 font-medium text-slate-500">{idx + 1}</td>
                          <td className="py-3 pr-3 font-bold text-slate-800">{plan.name}</td>
                          <td className="py-3 px-2">
                            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                              {plan.duration}
                            </span>
                          </td>
                          <td className="py-3 px-2 font-extrabold text-slate-900">₹{plan.price}</td>
                          <td className="py-3 px-2">
                            <ul className="space-y-0.5 text-[11px] text-slate-600">
                              {plan.features.map((f) => (
                                <li key={f}>
                                  <span className="text-emerald-600">✓</span> {f}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="py-3 px-2 text-center">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                                plan.ads
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {plan.ads ? "● On" : "Off"}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-center">
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                              ● {plan.status}
                            </span>
                          </td>
                          <td className="py-3 pl-2 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => loadPlanIntoDrawer(plan)}
                                className="text-indigo-600 hover:text-indigo-800"
                              >
                                ✎
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(plan.id)}
                                className="text-red-500 hover:text-red-700"
                              >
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

              {/* Auto Payment Banner */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-indigo-200/80 bg-[#f4f2ff] p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-2xs">
                    💳
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Auto Payment (Subscription)
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Collect subscription payments automatically using Razorpay / Stripe.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                    ✓ Razorpay Connected
                  </span>
                  <button
                    type="button"
                    onClick={() => showToast("Manage Payment Settings opened.")}
                    className="rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50"
                  >
                    Manage Payment Settings →
                  </button>
                </div>
              </div>
            </div>

            {/* Right Drawer: Add / Edit Subscription Plan */}
            {drawerOpen && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>👑</span>
                      <span>Add / Edit Subscription Plan</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded p-1 text-white/80 hover:bg-white/15 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSavePlan} className="space-y-4 p-4 text-xs">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Plan Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">
                          Duration <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formDuration}
                          onChange={(e) => setFormDuration(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>Lifetime</option>
                          <option>1 Month</option>
                          <option>3 Months</option>
                          <option>6 Months</option>
                          <option>1 Year</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">
                          Price (₹) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          required
                          value={formPrice}
                          onChange={(e) => setFormPrice(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 font-semibold text-slate-700">
                        Plan Features / Access
                      </p>
                      <div className="space-y-2">
                        {[
                          { label: "Access to All Mock Tests", state: featMock, set: setFeatMock },
                          { label: "Access to All PYQ Questions", state: featPyq, set: setFeatPyq },
                          { label: "Access to Premium PDF Papers", state: featPdf, set: setFeatPdf },
                          { label: "Ad Free Experience (Hide Ads)", state: featAdFree, set: setFeatAdFree },
                        ].map((item) => (
                          <label key={item.label} className="flex cursor-pointer items-center gap-2">
                            <input
                              type="checkbox"
                              checked={item.state}
                              onChange={(e) => item.set(e.target.checked)}
                              className="h-4 w-4 accent-indigo-600"
                            />
                            <span className="text-slate-700">{item.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-3">
                      <p className="mb-1.5 font-semibold text-slate-700">Plan Status</p>
                      <label className="flex cursor-pointer items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setFormActive((v) => !v)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            formActive ? "bg-violet-600" : "bg-slate-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                              formActive ? "translate-x-4.5" : "translate-x-1"
                            }`}
                          />
                        </button>
                        <span className="text-slate-700">Active (Users can purchase)</span>
                      </label>
                    </div>

                    <div className="border-t border-slate-100 pt-3">
                      <p className="mb-1.5 font-semibold text-slate-700">
                        Show Ads in This Plan
                      </p>
                      <label className="flex cursor-pointer items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setFormShowAds((v) => !v)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            formShowAds ? "bg-violet-600" : "bg-slate-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                              formShowAds ? "translate-x-4.5" : "translate-x-1"
                            }`}
                          />
                        </button>
                        <span className="text-slate-600">Enable ads for this plan</span>
                      </label>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105"
                      >
                        💾 Save Plan
                      </button>
                    </div>
                  </form>
                </div>
              </aside>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
