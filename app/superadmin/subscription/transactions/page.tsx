"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface TransactionRow {
  id: number;
  txnId: string;
  user: string;
  email: string;
  plan: string;
  amount: string;
  method: "Razorpay" | "Stripe" | "UPI";
  status: "Success" | "Pending" | "Failed";
  dateTime: string;
}

const TRANSACTIONS: TransactionRow[] = [
  { id: 1, txnId: "TXN985764321", user: "Rahul Sharma", email: "rahul.s@gmail.com", plan: "1 Month", amount: "₹99", method: "Razorpay", status: "Success", dateTime: "10 Dec 2026, 11:24 AM" },
  { id: 2, txnId: "TXN985764320", user: "Priya Verma", email: "priya.v@gmail.com", plan: "3 Months", amount: "₹199", method: "Stripe", status: "Success", dateTime: "10 Dec 2026, 10:48 AM" },
  { id: 3, txnId: "TXN985764319", user: "Aman Khan", email: "aman.k@gmail.com", plan: "1 Year", amount: "₹699", method: "Razorpay", status: "Success", dateTime: "10 Dec 2026, 09:31 AM" },
  { id: 4, txnId: "TXN985764318", user: "Neha Singh", email: "neha.s@gmail.com", plan: "6 Months", amount: "₹399", method: "Razorpay", status: "Pending", dateTime: "10 Dec 2026, 09:10 AM" },
  { id: 5, txnId: "TXN985764317", user: "Md. Arif", email: "arif.m@gmail.com", plan: "1 Month", amount: "₹99", method: "UPI", status: "Success", dateTime: "09 Dec 2026, 08:46 PM" },
  { id: 6, txnId: "TXN985764316", user: "Suman Dey", email: "suman.d@gmail.com", plan: "3 Months", amount: "₹199", method: "Razorpay", status: "Failed", dateTime: "09 Dec 2026, 07:20 PM" },
  { id: 7, txnId: "TXN985764315", user: "Ritika Das", email: "ritika.d@gmail.com", plan: "1 Year", amount: "₹699", method: "Stripe", status: "Success", dateTime: "09 Dec 2026, 05:17 PM" },
  { id: 8, txnId: "TXN985764314", user: "Vikas Yadav", email: "vikas.y@gmail.com", plan: "3 Months", amount: "₹199", method: "UPI", status: "Success", dateTime: "09 Dec 2026, 04:02 PM" },
  { id: 9, txnId: "TXN985764313", user: "Pooja Mehta", email: "pooja.m@gmail.com", plan: "1 Month", amount: "₹99", method: "Razorpay", status: "Success", dateTime: "09 Dec 2026, 02:51 PM" },
  { id: 10, txnId: "TXN985764312", user: "Karan Paul", email: "karan.p@gmail.com", plan: "6 Months", amount: "₹399", method: "Stripe", status: "Success", dateTime: "09 Dec 2026, 01:37 PM" },
];

export default function TransactionsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [planFilter, setPlanFilter] = useState("All Plans");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [methodFilter, setMethodFilter] = useState("All Methods");
  const [search, setSearch] = useState("");
  const [selectedTxn, setSelectedTxn] = useState<TransactionRow | null>(TRANSACTIONS[0]);
  const [currentPage, setCurrentPage] = useState(1);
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

  const filtered = TRANSACTIONS.filter((t) => {
    const mPlan = planFilter === "All Plans" || t.plan === planFilter;
    const mStatus = statusFilter === "All Status" || t.status === statusFilter;
    const mMethod = methodFilter === "All Methods" || t.method === methodFilter;
    const mSearch =
      t.txnId.toLowerCase().includes(search.toLowerCase()) ||
      t.user.toLowerCase().includes(search.toLowerCase()) ||
      t.email.toLowerCase().includes(search.toLowerCase());
    return mPlan && mStatus && mMethod && mSearch;
  });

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
          searchPlaceholder="Search transactions by ID, user, plan, or amount..."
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
            <Link href="/superadmin/subscription/plans" className="hover:text-indigo-600">
              Subscription
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-800">Transactions</span>
          </nav>

          {/* Header */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600">
                💳
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Transactions
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Track and manage all subscription payments and transactions.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => showToast("Synced latest payment statuses.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                ↻ Sync Payment
              </button>
              <button
                type="button"
                onClick={() => showToast("Exported transactions CSV.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                ⤓ Export ⌄
              </button>
              <button
                type="button"
                onClick={() => showToast("Transaction Settings opened.")}
                className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
              >
                ⚙️ Transaction Settings
              </button>
            </div>
          </div>

          {/* 5 Stat Cards */}
          <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                💳
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Total Transactions</p>
                <p className="text-lg font-extrabold text-slate-900">12,846</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                ✓
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Successful</p>
                <p className="text-lg font-extrabold text-slate-900">11,982</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                🕒
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Pending</p>
                <p className="text-lg font-extrabold text-slate-900">423</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-[#ffeaea] p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600">
                ✕
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Failed</p>
                <p className="text-lg font-extrabold text-slate-900">441</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-[#f1ebff] p-3.5 col-span-2 sm:col-span-1">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600">
                🪙
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Total Revenue</p>
                <p className="text-lg font-extrabold text-slate-900">₹19,74,230</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Table */}
            <div className={`space-y-4 ${selectedTxn ? "xl:col-span-8" : "xl:col-span-12"}`}>
              {/* Filter Bar */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="mb-2.5 text-xs font-bold text-slate-800">
                  ⧩ Filter Transactions
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  <select
                    value={planFilter}
                    onChange={(e) => setPlanFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Plans</option>
                    <option>1 Month</option>
                    <option>3 Months</option>
                    <option>6 Months</option>
                    <option>1 Year</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Status</option>
                    <option>Success</option>
                    <option>Pending</option>
                    <option>Failed</option>
                  </select>
                  <select
                    value={methodFilter}
                    onChange={(e) => setMethodFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Methods</option>
                    <option>Razorpay</option>
                    <option>Stripe</option>
                    <option>UPI</option>
                  </select>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-600">
                    📅 01 Dec 2026 – 10 Dec 2026
                  </div>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by Transaction ID, User..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </section>

              {/* Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span>📄</span>
                  <span>Transactions (12,846)</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[740px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">#</th>
                        <th className="py-2.5 pr-3">Transaction ID</th>
                        <th className="py-2.5 px-2">User</th>
                        <th className="py-2.5 px-2">Plan</th>
                        <th className="py-2.5 px-2">Amount</th>
                        <th className="py-2.5 px-2">Payment Method</th>
                        <th className="py-2.5 px-2">Status</th>
                        <th className="py-2.5 px-2">Date &amp; Time</th>
                        <th className="py-2.5 pl-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((t, idx) => (
                        <tr
                          key={t.id}
                          onClick={() => setSelectedTxn(t)}
                          className={`cursor-pointer hover:bg-slate-50/80 ${
                            selectedTxn?.id === t.id ? "bg-indigo-50/40" : ""
                          }`}
                        >
                          <td className="py-2.5 pr-2 text-slate-500">{idx + 1}</td>
                          <td className="py-2.5 pr-3 font-semibold text-indigo-600">
                            {t.txnId}
                          </td>
                          <td className="py-2.5 px-2">
                            <div className="font-semibold text-slate-800">{t.user}</div>
                            <div className="text-[10px] text-slate-500">{t.email}</div>
                          </td>
                          <td className="py-2.5 px-2">
                            <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                              {t.plan}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 font-bold text-slate-800">{t.amount}</td>
                          <td className="py-2.5 px-2 font-semibold text-slate-700">{t.method}</td>
                          <td className="py-2.5 px-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                t.status === "Success"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : t.status === "Pending"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-red-100 text-red-600"
                              }`}
                            >
                              {t.status === "Success" ? "✓" : t.status === "Pending" ? "⏳" : "✕"}{" "}
                              {t.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-[11px] text-slate-500">
                            {t.dateTime}
                          </td>
                          <td className="py-2.5 pl-2 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTxn(t);
                                }}
                                className="text-slate-500 hover:text-indigo-600"
                              >
                                👁
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  showToast(`Downloaded invoice for ${t.txnId}`);
                                }}
                                className="text-indigo-600 hover:text-indigo-800"
                              >
                                ⤓
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:flex-row">
                  <span>Showing 1 to {filtered.length} of 12,846 entries</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      ‹ Prev
                    </button>
                    {[1, 2, 3, 4, 5].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setCurrentPage(p)}
                        className={`rounded-lg px-2.5 py-1 font-semibold ${
                          currentPage === p
                            ? "bg-indigo-600 text-white"
                            : "border border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                    <span className="px-1">...</span>
                    <button
                      type="button"
                      onClick={() => setCurrentPage(1285)}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      1,285
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.min(1285, p + 1))}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      Next ›
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Transaction Details Drawer */}
            {selectedTxn && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>🧾</span>
                      <span>Transaction Details</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTxn(null)}
                      className="rounded p-1 text-white/80 hover:bg-white/15 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4 p-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold">
                          ✓
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900">{selectedTxn.txnId}</p>
                          <p className="text-[11px] text-slate-500">
                            Paid on {selectedTxn.dateTime}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {selectedTxn.status}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">User</span>
                        <span className="text-right font-semibold text-slate-800">
                          {selectedTxn.user}
                          <br />
                          <span className="text-[10px] font-normal text-slate-500">
                            {selectedTxn.email}
                          </span>
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Plan</span>
                        <span className="font-semibold text-slate-800">{selectedTxn.plan} Plan</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Amount</span>
                        <span className="font-extrabold text-slate-900">{selectedTxn.amount}.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Payment Method</span>
                        <span className="font-semibold text-slate-800">{selectedTxn.method}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Payment ID</span>
                        <span className="font-mono text-[11px] text-slate-700">
                          pay_OHh8xYk2s9ZgT1
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Order ID</span>
                        <span className="font-mono text-[11px] text-slate-700">
                          order_OHh8xYk2s9ZgT1
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Next Renewal</span>
                        <span className="font-semibold text-slate-800">10 Jan 2027, 11:24 AM</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={() => showToast(`Opening invoice for ${selectedTxn.txnId}`)}
                        className="w-full rounded-xl border border-indigo-200 bg-indigo-50/70 py-2.5 font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        📄 View Invoice
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast(`Receipt resent to ${selectedTxn.email}`)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        ↻ Resend Receipt
                      </button>
                    </div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
