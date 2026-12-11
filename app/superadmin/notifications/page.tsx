"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface NotificationRow {
  id: number;
  title: string;
  type: "Push" | "Announcement" | "Scheduled";
  target: string;
  sent: string;
  delivered: string;
  opened: string;
  status: "Sent" | "Scheduled" | "Draft";
  dateTime: string;
}

const INITIAL_NOTIFICATIONS: NotificationRow[] = [
  { id: 1, title: "SSC CGL 2024 Mock Test Now Live! 🎯", type: "Push", target: "All Users", sent: "32,580", delivered: "32,421", opened: "24,910 (76.8%)", status: "Sent", dateTime: "10 Dec 2026, 11:20 AM" },
  { id: 2, title: "New PYQ Added: SSC CHSL (2023)", type: "Push", target: "Subscribed Users", sent: "12,460", delivered: "12,398", opened: "9,102 (73.4%)", status: "Sent", dateTime: "09 Dec 2026, 05:30 PM" },
  { id: 3, title: "Flat 50% Off on Yearly Plan! 🔥", type: "Push", target: "Inactive Users", sent: "8,920", delivered: "8,856", opened: "6,210 (70.1%)", status: "Sent", dateTime: "08 Dec 2026, 10:15 AM" },
  { id: 4, title: "Weekly Current Affairs PDF Released ✅", type: "Announcement", target: "All Users", sent: "32,580", delivered: "32,517", opened: "25,104 (77.1%)", status: "Sent", dateTime: "07 Dec 2026, 09:00 AM" },
  { id: 5, title: "Live Mock Test Tomorrow at 10 AM ⏰", type: "Scheduled", target: "All Users", sent: "-", delivered: "-", opened: "-", status: "Scheduled", dateTime: "11 Dec 2026, 10:00 AM" },
  { id: 6, title: "App Update v2.3.0 (New Features)", type: "Push", target: "Android Users", sent: "18,240", delivered: "18,102", opened: "12,896 (71.2%)", status: "Sent", dateTime: "06 Dec 2026, 04:40 PM" },
];

export default function NotificationsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [notifications, setNotifications] = useState<NotificationRow[]>(INITIAL_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState("All Notifications");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(true);

  // Drawer form
  const [drawerTab, setDrawerTab] = useState<"push" | "announcement">("push");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("All Users");
  const [scheduleMode, setScheduleMode] = useState<"now" | "later">("now");
  const [includeBtn, setIncludeBtn] = useState(true);
  const [btnText, setBtnText] = useState("");
  const [btnLink, setBtnLink] = useState("");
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

  const handleSend = (asDraft: boolean) => {
    if (!title.trim()) return;
    const nextId = notifications.length ? Math.max(...notifications.map((n) => n.id)) + 1 : 1;
    setNotifications((prev) => [
      {
        id: nextId,
        title: title.trim(),
        type: scheduleMode === "later" ? "Scheduled" : drawerTab === "push" ? "Push" : "Announcement",
        target: audience,
        sent: asDraft || scheduleMode === "later" ? "-" : "32,580",
        delivered: asDraft || scheduleMode === "later" ? "-" : "32,400",
        opened: asDraft || scheduleMode === "later" ? "-" : "0 (0%)",
        status: asDraft ? "Draft" : scheduleMode === "later" ? "Scheduled" : "Sent",
        dateTime: "11 Dec 2026, 02:40 PM",
      },
      ...prev,
    ]);
    setTitle("");
    setMessage("");
    showToast(asDraft ? "Saved as Draft." : "Notification sent successfully!");
  };

  const handleDelete = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    showToast("Notification deleted.");
  };

  const filtered = notifications.filter((n) => {
    const mType = typeFilter === "All Types" || n.type === typeFilter;
    const mStatus = statusFilter === "All Status" || n.status === statusFilter;
    const mSearch = n.title.toLowerCase().includes(search.toLowerCase());
    return mType && mStatus && mSearch;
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
          searchPlaceholder="Search users, notifications, campaigns..."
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
            <span>Notification</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Notifications</span>
          </nav>

          {/* Header */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600">
                🔔
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Notifications
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Send push notifications, manage announcements and view delivery reports.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => showToast("Notification Templates opened.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                📑 Notification Templates
              </button>
              <button
                type="button"
                onClick={() => showToast("Notification Settings opened.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                ⚙️ Notification Settings
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
              >
                + Send Notification
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main */}
            <div className={`space-y-4 ${drawerOpen ? "xl:col-span-8" : "xl:col-span-12"}`}>
              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    ✈️
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Sent</p>
                    <p className="text-lg font-extrabold text-slate-900">24,860</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    ✓
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Delivered</p>
                    <p className="text-lg font-extrabold text-slate-900">
                      24,312 <span className="text-[10px] font-bold text-emerald-700">97.8%</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    📋
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Opened</p>
                    <p className="text-lg font-extrabold text-slate-900">
                      18,426 <span className="text-[10px] font-bold text-amber-700">74.1%</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#ffeaf2] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-600">
                    👥
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Target Users</p>
                    <p className="text-lg font-extrabold text-slate-900">32,580</p>
                  </div>
                </div>
              </div>

              {/* Sub-nav Tabs */}
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xs">
                {[
                  { label: "All Notifications", href: null },
                  { label: "Push Notifications", href: null },
                  { label: "Announcements", href: "/superadmin/notifications/announcements" },
                  { label: "Scheduled", href: null },
                  { label: "Drafts", href: null },
                ].map((t) =>
                  t.href ? (
                    <Link
                      key={t.label}
                      href={t.href}
                      className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      {t.label}
                    </Link>
                  ) : (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => setActiveTab(t.label)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                        activeTab === t.label
                          ? "bg-gradient-to-r from-[#4f46e5] to-[#6366f1] text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {t.label}
                    </button>
                  )
                )}
              </div>

              {/* Filter */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="mb-2.5 text-xs font-bold text-slate-800">
                  ⧩ Filter Notifications
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Types</option>
                    <option>Push</option>
                    <option>Announcement</option>
                    <option>Scheduled</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Status</option>
                    <option>Sent</option>
                    <option>Scheduled</option>
                    <option>Draft</option>
                  </select>
                  <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-600">
                    📅 01 Dec 2026 – 10 Dec 2026
                  </div>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title or message..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </section>

              {/* Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-800">📄 Notifications (248)</h2>
                  <button
                    type="button"
                    onClick={() => showToast("Exported notifications.")}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    ⤓ Export ⌄
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[740px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">#</th>
                        <th className="py-2.5 pr-3">Title</th>
                        <th className="py-2.5 px-2">Type</th>
                        <th className="py-2.5 px-2">Target</th>
                        <th className="py-2.5 px-2">Sent</th>
                        <th className="py-2.5 px-2">Delivered</th>
                        <th className="py-2.5 px-2">Opened</th>
                        <th className="py-2.5 px-2">Status</th>
                        <th className="py-2.5 px-2">Date &amp; Time</th>
                        <th className="py-2.5 pl-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((n, idx) => (
                        <tr key={n.id} className="hover:bg-slate-50/80">
                          <td className="py-2.5 pr-2 text-slate-500">{idx + 1}</td>
                          <td className="py-2.5 pr-3 font-semibold text-slate-800">{n.title}</td>
                          <td className="py-2.5 px-2">
                            <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                              {n.type}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-slate-600">{n.target}</td>
                          <td className="py-2.5 px-2 font-medium">{n.sent}</td>
                          <td className="py-2.5 px-2 font-medium">{n.delivered}</td>
                          <td className="py-2.5 px-2 font-medium">{n.opened}</td>
                          <td className="py-2.5 px-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                n.status === "Sent"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : n.status === "Scheduled"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {n.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-[11px] text-slate-500">{n.dateTime}</td>
                          <td className="py-2.5 pl-2 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button type="button" className="text-slate-500 hover:text-indigo-600">
                                👁
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(n.id)}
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

            {/* Right Drawer: Send Notification */}
            {drawerOpen && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>✈️</span>
                      <span>Send Notification</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded p-1 text-white/80 hover:bg-white/15 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-3.5 p-4 text-xs">
                    <div className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
                      <button
                        type="button"
                        onClick={() => setDrawerTab("push")}
                        className={`rounded-lg py-1.5 font-semibold ${
                          drawerTab === "push"
                            ? "bg-indigo-600 text-white shadow-2xs"
                            : "text-slate-600"
                        }`}
                      >
                        Push Notification
                      </button>
                      <button
                        type="button"
                        onClick={() => setDrawerTab("announcement")}
                        className={`rounded-lg py-1.5 font-semibold ${
                          drawerTab === "announcement"
                            ? "bg-indigo-600 text-white shadow-2xs"
                            : "text-slate-600"
                        }`}
                      >
                        Announcement
                      </button>
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. SSC CGL Mock Test Now Live!"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows={3}
                        maxLength={200}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your notification message..."
                        className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-indigo-500"
                      />
                      <p className="text-right text-[10px] text-slate-400">
                        {message.length} / 200
                      </p>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-semibold text-slate-700">
                        Target Audience *
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {["All Users", "Subscribed Users", "Free Users", "Custom Segment"].map(
                          (aud) => (
                            <label key={aud} className="flex cursor-pointer items-center gap-1.5">
                              <input
                                type="radio"
                                name="notif-aud"
                                checked={audience === aud}
                                onChange={() => setAudience(aud)}
                                className="accent-indigo-600"
                              />
                              <span>{aud}</span>
                            </label>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-semibold text-slate-700">Schedule</label>
                      <div className="flex items-center gap-4">
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="notif-sched"
                            checked={scheduleMode === "now"}
                            onChange={() => setScheduleMode("now")}
                            className="accent-indigo-600"
                          />
                          Send Now
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="notif-sched"
                            checked={scheduleMode === "later"}
                            onChange={() => setScheduleMode("later")}
                            className="accent-indigo-600"
                          />
                          Schedule for Later
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-semibold text-slate-700">🔔 Include Action Button</span>
                      <input
                        type="checkbox"
                        checked={includeBtn}
                        onChange={(e) => setIncludeBtn(e.target.checked)}
                        className="h-4 w-4 accent-indigo-600"
                      />
                    </div>

                    {includeBtn && (
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={btnText}
                          onChange={(e) => setBtnText(e.target.value)}
                          placeholder="e.g. Take Test"
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 outline-none focus:border-indigo-500"
                        />
                        <input
                          type="text"
                          value={btnLink}
                          onChange={(e) => setBtnLink(e.target.value)}
                          placeholder="https://examprep.com/..."
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 outline-none focus:border-indigo-500"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSend(true)}
                        className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        Save as Draft
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSend(false)}
                        className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105"
                      >
                        ✈️ Send Notification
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
