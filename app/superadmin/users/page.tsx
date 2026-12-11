"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface UserRow {
  id: number;
  initials: string;
  name: string;
  email: string;
  mobile: string;
  plan: string;
  status: "Active" | "Expired" | "Blocked";
  joinedAt: string;
  expiryDate: string;
  source: "Android App" | "Play Store";
  userId: string;
  tests: number;
  downloads: number;
}

const INITIAL_USERS: UserRow[] = [
  { id: 1, initials: "RS", name: "Rahul Sharma", email: "rahul@gmail.com", mobile: "+91 98765 43210", plan: "1 Month", status: "Active", joinedAt: "10 Dec 2026", expiryDate: "10 Jan 2027", source: "Android App", userId: "USR985764321", tests: 24, downloads: 17 },
  { id: 2, initials: "PV", name: "Priya Verma", email: "priya@gmail.com", mobile: "+91 91234 56789", plan: "3 Months", status: "Active", joinedAt: "09 Dec 2026", expiryDate: "09 Mar 2027", source: "Android App", userId: "USR985764320", tests: 18, downloads: 12 },
  { id: 3, initials: "AK", name: "Aman Khan", email: "aman@gmail.com", mobile: "+91 99876 54321", plan: "1 Year", status: "Active", joinedAt: "08 Dec 2026", expiryDate: "08 Dec 2027", source: "Play Store", userId: "USR985764319", tests: 42, downloads: 31 },
  { id: 4, initials: "NS", name: "Neha Singh", email: "neha@gmail.com", mobile: "+91 97654 32109", plan: "Free", status: "Active", joinedAt: "07 Dec 2026", expiryDate: "-", source: "Android App", userId: "USR985764318", tests: 5, downloads: 2 },
  { id: 5, initials: "MA", name: "Md. Arif", email: "arif@gmail.com", mobile: "+91 90123 45678", plan: "6 Months", status: "Expired", joinedAt: "06 Jun 2026", expiryDate: "06 Dec 2026", source: "Android App", userId: "USR985764317", tests: 30, downloads: 20 },
  { id: 6, initials: "SD", name: "Suman Dey", email: "suman@gmail.com", mobile: "+91 93456 78901", plan: "Free", status: "Blocked", joinedAt: "05 Dec 2026", expiryDate: "-", source: "Android App", userId: "USR985764316", tests: 2, downloads: 0 },
  { id: 7, initials: "RD", name: "Ritika Das", email: "ritika@gmail.com", mobile: "+91 98765 23456", plan: "3 Months", status: "Active", joinedAt: "04 Dec 2026", expiryDate: "04 Mar 2027", source: "Play Store", userId: "USR985764315", tests: 15, downloads: 9 },
];

export default function AllUsersPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [users, setUsers] = useState<UserRow[]>(INITIAL_USERS);
  const [activeTab, setActiveTab] = useState("All Users");
  const [planFilter, setPlanFilter] = useState("All Plans");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<UserRow | null>(INITIAL_USERS[0]);
  const [detailTab, setDetailTab] = useState<"Overview" | "Subscription" | "Activity">("Overview");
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

  const filtered = users.filter((u) => {
    const mPlan = planFilter === "All Plans" || u.plan === planFilter;
    const mStatus = statusFilter === "All Status" || u.status === statusFilter;
    const mSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.mobile.includes(search);
    return mPlan && mStatus && mSearch;
  });

  const handleBlockUser = (id: number) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === "Blocked" ? "Active" : "Blocked" } : u
      )
    );
    if (selectedUser?.id === id) {
      setSelectedUser((prev) =>
        prev ? { ...prev, status: prev.status === "Blocked" ? "Active" : "Blocked" } : null
      );
    }
    showToast("User status updated.");
  };

  const handleDeleteUser = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (selectedUser?.id === id) setSelectedUser(null);
    showToast("User deleted.");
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
          searchPlaceholder="Search users by name, email, mobile or user ID..."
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
            <span>User Management</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">All Users</span>
          </nav>

          {/* Header */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600">
                👥
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  User Management
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Manage all users, view details, update subscriptions and control access.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => showToast("Import Users dialog opened.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                📤 Import Users
              </button>
              <button
                type="button"
                onClick={() => showToast("Exported users list.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                ⤓ Export ⌄
              </button>
              <button
                type="button"
                onClick={() => showToast("Add User modal opened.")}
                className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
              >
                + Add User
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main */}
            <div className={`space-y-4 ${selectedUser ? "xl:col-span-8" : "xl:col-span-12"}`}>
              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    👥
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Users</p>
                    <p className="text-lg font-extrabold text-slate-900">32,580</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    ✓
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Active Users</p>
                    <p className="text-lg font-extrabold text-slate-900">
                      30,842 <span className="text-[10px] font-bold text-emerald-700">94.7%</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    👑
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Subscribed Users</p>
                    <p className="text-lg font-extrabold text-slate-900">
                      12,964 <span className="text-[10px] font-bold text-amber-700">39.8%</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#ffeaf2] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-600">
                    🚫
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Inactive / Blocked</p>
                    <p className="text-lg font-extrabold text-slate-900">
                      1,738 <span className="text-[10px] font-bold text-rose-700">5.3%</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Segment Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xs">
                {["All Users", "Subscribed", "Free Users", "Blocked", "Expired", "Recently Joined"].map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        activeTab === tab
                          ? "bg-gradient-to-r from-[#4f46e5] to-[#6366f1] text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>

              {/* Filter */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="mb-2.5 text-xs font-bold text-slate-800">⧩ Filter Users</div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <select
                    value={planFilter}
                    onChange={(e) => setPlanFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Plans</option>
                    <option>Free</option>
                    <option>1 Month</option>
                    <option>3 Months</option>
                    <option>6 Months</option>
                    <option>1 Year</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Expired</option>
                    <option>Blocked</option>
                  </select>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-600">
                    📅 Select Date Range
                  </div>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, email or mobile..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </section>

              {/* Users Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-800">👥 Users (32,580)</h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[740px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">#</th>
                        <th className="py-2.5 pr-3">User</th>
                        <th className="py-2.5 px-2">Mobile</th>
                        <th className="py-2.5 px-2">Plan</th>
                        <th className="py-2.5 px-2">Status</th>
                        <th className="py-2.5 px-2">Joined At</th>
                        <th className="py-2.5 px-2">Expiry Date</th>
                        <th className="py-2.5 pl-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((u, idx) => (
                        <tr
                          key={u.id}
                          onClick={() => setSelectedUser(u)}
                          className={`cursor-pointer hover:bg-slate-50/80 ${
                            selectedUser?.id === u.id ? "bg-indigo-50/40" : ""
                          }`}
                        >
                          <td className="py-2.5 pr-2 text-slate-500">{idx + 1}</td>
                          <td className="py-2.5 pr-3">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700">
                                {u.initials}
                              </span>
                              <div>
                                <div className="font-semibold text-slate-800">{u.name}</div>
                                <div className="text-[10px] text-slate-500">{u.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 text-slate-600">{u.mobile}</td>
                          <td className="py-2.5 px-2">
                            <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                              {u.plan}
                            </span>
                          </td>
                          <td className="py-2.5 px-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                u.status === "Active"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : u.status === "Expired"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-red-100 text-red-600"
                              }`}
                            >
                              ● {u.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-slate-600">{u.joinedAt}</td>
                          <td className="py-2.5 px-2 text-slate-600">{u.expiryDate}</td>
                          <td className="py-2.5 pl-2 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedUser(u);
                                }}
                                className="text-slate-500 hover:text-indigo-600"
                              >
                                👁
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteUser(u.id);
                                }}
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
            </div>

            {/* Right User Details Drawer */}
            {selectedUser && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>👤</span>
                      <span>User Details</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedUser(null)}
                      className="rounded p-1 text-white/80 hover:bg-white/15 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                          {selectedUser.initials}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{selectedUser.name}</p>
                          <p className="text-[11px] text-slate-500">{selectedUser.email}</p>
                          <p className="text-[11px] text-slate-600">{selectedUser.mobile}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                        ● {selectedUser.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 rounded-xl border border-slate-200 bg-slate-50 p-1">
                      {(["Overview", "Subscription", "Activity"] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setDetailTab(t)}
                          className={`rounded-lg py-1.5 font-semibold ${
                            detailTab === t
                              ? "bg-indigo-600 text-white shadow-2xs"
                              : "text-slate-600"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex justify-between">
                        <span className="text-slate-500">User ID</span>
                        <span className="font-semibold text-slate-800">{selectedUser.userId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Joined At</span>
                        <span className="font-semibold text-slate-800">{selectedUser.joinedAt}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Source</span>
                        <span className="font-semibold text-slate-800">{selectedUser.source}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Current Plan</span>
                        <span className="rounded bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
                          {selectedUser.plan}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Expiry Date</span>
                        <span className="font-semibold text-slate-800">{selectedUser.expiryDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Total Tests</span>
                        <span className="font-semibold text-slate-800">{selectedUser.tests}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Total Downloads</span>
                        <span className="font-semibold text-slate-800">{selectedUser.downloads}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => showToast(`Change Plan for ${selectedUser.name}`)}
                        className="rounded-xl border border-indigo-200 bg-indigo-50/70 py-2 font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        👑 Change Plan
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast(`Extended plan for ${selectedUser.name}`)}
                        className="rounded-xl border border-indigo-200 bg-indigo-50/70 py-2 font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        📅 Extend Plan
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBlockUser(selectedUser.id)}
                        className="rounded-xl border border-rose-200 bg-rose-50/70 py-2 font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        🚫 {selectedUser.status === "Blocked" ? "Unblock" : "Block User"}
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast(`Password reset link sent to ${selectedUser.email}`)}
                        className="rounded-xl border border-slate-200 bg-white py-2 font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        🔑 Reset Password
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteUser(selectedUser.id)}
                      className="w-full rounded-xl border border-red-200 bg-red-50/60 py-2 font-semibold text-red-600 hover:bg-red-100"
                    >
                      🗑 Delete User
                    </button>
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
