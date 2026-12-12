"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface NotificationRow {
  id: string;
  title: string;
  message: string;
  type: "Push" | "Announcement" | "Scheduled";
  target: string;
  status: "Sent" | "Published" | "Scheduled" | "Draft";
  dateTime: string;
}

export default function NotificationsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [notifications, setNotifications] = useState<NotificationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(true);

  const [drawerTab, setDrawerTab] = useState<"push" | "announcement">("push");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("All Users");
  const [scheduleMode, setScheduleMode] = useState<"now" | "later">("now");
  const [includeBtn, setIncludeBtn] = useState(true);
  const [btnText, setBtnText] = useState("");
  const [btnLink, setBtnLink] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }
    fetchNotifications();
  }, [router]);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/superadmin/notifications");
      const data = await res.json();
      if (res.ok) setNotifications(data.notifications || []);
    } catch {
      toast.error("Failed to load notifications.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleSend = async (asDraft: boolean) => {
    if (!title.trim()) {
      toast.error("Notification title is required.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/superadmin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          message: message.trim(),
          type:
            scheduleMode === "later"
              ? "Scheduled"
              : drawerTab === "push"
              ? "Push"
              : "Announcement",
          target: audience,
          status: asDraft ? "Draft" : scheduleMode === "later" ? "Scheduled" : "Sent",
          actionText: includeBtn ? btnText : "",
          actionLink: includeBtn ? btnLink : "",
          dateTime: new Date().toLocaleString(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to send notification.");
        return;
      }
      setNotifications((prev) => [data.notification, ...prev]);
      setTitle("");
      setMessage("");
      setBtnText("");
      setBtnLink("");
      toast.success(asDraft ? "Saved as Draft in MongoDB!" : "Notification sent & saved!");
    } catch {
      toast.error("Network error.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/notifications?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
        toast.success("Notification deleted.");
      }
    } catch {
      toast.error("Failed to delete notification.");
    }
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
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <span>Notification</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Notifications</span>
          </nav>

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
                  Send push notifications and manage announcements in MongoDB.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="self-start rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105 sm:self-auto"
            >
              + Send Notification
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            <div className={`space-y-4 ${drawerOpen ? "xl:col-span-8" : "xl:col-span-12"}`}>
              {/* Filter */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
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
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </section>

              {/* Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <h2 className="mb-3 text-sm font-bold text-slate-800">
                  📄 Notifications ({filtered.length})
                </h2>

                {loading ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    Loading notifications from MongoDB...
                  </p>
                ) : filtered.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    No notifications yet. Send one using the form on the right.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                          <th className="py-2.5 pr-2">#</th>
                          <th className="py-2.5 pr-3">Title</th>
                          <th className="py-2.5 px-2">Type</th>
                          <th className="py-2.5 px-2">Target</th>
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
                            <td className="py-2.5 px-2">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  n.status === "Sent" || n.status === "Published"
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
                              <button
                                type="button"
                                onClick={() => handleDelete(n.id)}
                                className="text-red-500 hover:text-red-700"
                              >
                                🗑
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>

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
                      <label className="mb-1 block font-semibold text-slate-700">Title *</label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. SSC CGL Mock Test Now Live!"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">Message *</label>
                      <textarea
                        rows={3}
                        maxLength={200}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your notification message..."
                        className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-indigo-500"
                      />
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
                        disabled={saving}
                        onClick={() => handleSend(true)}
                        className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        Save as Draft
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => handleSend(false)}
                        className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                      >
                        ✈️ {saving ? "Sending..." : "Send Notification"}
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
