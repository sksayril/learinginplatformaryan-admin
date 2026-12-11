"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface AnnouncementRow {
  id: number;
  title: string;
  target: string;
  status: "Published" | "Scheduled" | "Draft";
  scheduleAt: string;
}

const INITIAL_ANNOUNCEMENTS: AnnouncementRow[] = [
  { id: 1, title: "SSC CGL 2024 Mock Test Now Live! 🚀", target: "All Users", status: "Published", scheduleAt: "10 Dec 2026, 11:20 AM" },
  { id: 2, title: "New PYQ Added: SSC CHSL (2023)", target: "Subscribed Users", status: "Published", scheduleAt: "09 Dec 2026, 05:30 PM" },
  { id: 3, title: "Flat 50% Off on Yearly Plan! 🔥", target: "All Users", status: "Published", scheduleAt: "08 Dec 2026, 10:15 AM" },
  { id: 4, title: "Weekly Current Affairs PDF Released ✅", target: "All Users", status: "Published", scheduleAt: "07 Dec 2026, 09:00 AM" },
  { id: 5, title: "Live Mock Test Tomorrow at 10 AM ⏰", target: "All Users", status: "Scheduled", scheduleAt: "11 Dec 2026, 10:00 AM" },
  { id: 6, title: "App Update v2.3.0 (New Features)", target: "Android Users", status: "Draft", scheduleAt: "-" },
];

export default function AnnouncementsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [announcements, setAnnouncements] = useState<AnnouncementRow[]>(INITIAL_ANNOUNCEMENTS);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("All Users");
  const [scheduleMode, setScheduleMode] = useState<"now" | "later">("now");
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

  const handlePublish = (asDraft: boolean) => {
    if (!title.trim()) return;
    const nextId = announcements.length ? Math.max(...announcements.map((a) => a.id)) + 1 : 1;
    setAnnouncements((prev) => [
      {
        id: nextId,
        title: title.trim(),
        target: audience,
        status: asDraft ? "Draft" : scheduleMode === "later" ? "Scheduled" : "Published",
        scheduleAt: asDraft ? "-" : "11 Dec 2026, 02:45 PM",
      },
      ...prev,
    ]);
    setTitle("");
    setMessage("");
    showToast(asDraft ? "Saved announcement as Draft." : "Announcement published!");
  };

  const filtered = announcements.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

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
          searchPlaceholder="Search users, notifications, announcements..."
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
            <Link href="/superadmin/notifications" className="hover:text-indigo-600">
              Notification
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-800">Announcements</span>
          </nav>

          {/* Header */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600">
                📢
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Announcements
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Create and manage announcements with text, optional image, and link.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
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
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main */}
            <div className="space-y-4 xl:col-span-8">
              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    📢
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Announcements</p>
                    <p className="text-lg font-extrabold text-slate-900">128</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    ✓
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Published</p>
                    <p className="text-lg font-extrabold text-slate-900">116</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    📅
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Scheduled</p>
                    <p className="text-lg font-extrabold text-slate-900">8</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#ffeaf2] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-600">
                    📄
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Drafts</p>
                    <p className="text-lg font-extrabold text-slate-900">4</p>
                  </div>
                </div>
              </div>

              {/* Sub-nav Tabs */}
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xs">
                <Link
                  href="/superadmin/notifications"
                  className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  All Notifications
                </Link>
                <Link
                  href="/superadmin/notifications"
                  className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Push Notifications
                </Link>
                <span className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-3.5 py-2 text-xs font-semibold text-white shadow-sm">
                  Announcements
                </span>
              </div>

              {/* Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-800">📢 Announcement List (128)</h2>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[660px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">#</th>
                        <th className="py-2.5 pr-3">Title</th>
                        <th className="py-2.5 px-2">Target Audience</th>
                        <th className="py-2.5 px-2">Status</th>
                        <th className="py-2.5 px-2">Schedule / Sent At</th>
                        <th className="py-2.5 pl-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((a, idx) => (
                        <tr key={a.id} className="hover:bg-slate-50/80">
                          <td className="py-3 pr-2 text-slate-500">{idx + 1}</td>
                          <td className="py-3 pr-3 font-semibold text-slate-800">{a.title}</td>
                          <td className="py-3 px-2 text-slate-600">{a.target}</td>
                          <td className="py-3 px-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                                a.status === "Published"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : a.status === "Scheduled"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {a.status}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-[11px] text-slate-500">{a.scheduleAt}</td>
                          <td className="py-3 pl-2 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button type="button" className="text-slate-500 hover:text-indigo-600">
                                👁
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setAnnouncements((prev) => prev.filter((item) => item.id !== a.id))
                                }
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

            {/* Right Drawer: Create Announcement */}
            <aside className="xl:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span>📢</span>
                    <span>Create Announcement</span>
                  </div>
                </div>

                <div className="space-y-3.5 p-4 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. New Mock Test is Live"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      maxLength={500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your announcement message..."
                      className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-indigo-500"
                    />
                    <p className="text-right text-[10px] text-slate-400">
                      {message.length} / 500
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
                              name="ann-aud"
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
                          name="ann-sched"
                          checked={scheduleMode === "now"}
                          onChange={() => setScheduleMode("now")}
                          className="accent-indigo-600"
                        />
                        Publish Now
                      </label>
                      <label className="flex cursor-pointer items-center gap-1.5">
                        <input
                          type="radio"
                          name="ann-sched"
                          checked={scheduleMode === "later"}
                          onChange={() => setScheduleMode("later")}
                          className="accent-indigo-600"
                        />
                        Schedule for Later
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handlePublish(true)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Save as Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePublish(false)}
                      className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105"
                    >
                      📢 Publish Announcement
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
