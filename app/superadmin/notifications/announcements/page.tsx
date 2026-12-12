"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface AnnouncementRow {
  id: string;
  title: string;
  target: string;
  status: "Published" | "Scheduled" | "Draft" | "Sent";
  dateTime: string;
}

export default function AnnouncementsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [announcements, setAnnouncements] = useState<AnnouncementRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("All Users");
  const [scheduleMode, setScheduleMode] = useState<"now" | "later">("now");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }
    fetchAnnouncements();
  }, [router]);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/superadmin/notifications");
      const data = await res.json();
      if (res.ok) {
        setAnnouncements(
          (data.notifications || []).filter(
            (n: { type: string }) => n.type === "Announcement"
          )
        );
      }
    } catch {
      toast.error("Failed to load announcements.");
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

  const handlePublish = async (asDraft: boolean) => {
    if (!title.trim()) {
      toast.error("Announcement title is required.");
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
          type: "Announcement",
          target: audience,
          status: asDraft ? "Draft" : scheduleMode === "later" ? "Scheduled" : "Published",
          dateTime: new Date().toLocaleString(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to publish announcement.");
        return;
      }
      setAnnouncements((prev) => [data.notification, ...prev]);
      setTitle("");
      setMessage("");
      toast.success(asDraft ? "Saved announcement as Draft!" : "Announcement published!");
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
        setAnnouncements((prev) => prev.filter((a) => a.id !== id));
        toast.success("Announcement deleted.");
      }
    } catch {
      toast.error("Failed to delete announcement.");
    }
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

          <div className="mb-5">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Announcements
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Create and manage announcements in MongoDB.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            <div className="space-y-4 xl:col-span-8">
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-800">
                    📢 Announcement List ({filtered.length})
                  </h2>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                {loading ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    Loading announcements from MongoDB...
                  </p>
                ) : filtered.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    No announcements yet. Create one on the right.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-xs">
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
                              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                                {a.status}
                              </span>
                            </td>
                            <td className="py-3 px-2 text-[11px] text-slate-500">{a.dateTime}</td>
                            <td className="py-3 pl-2 text-right">
                              <button
                                type="button"
                                onClick={() => handleDelete(a.id)}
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

            <aside className="xl:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-xs font-bold text-white">
                  📢 Create Announcement
                </div>

                <div className="space-y-3.5 p-4 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Title *</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. New Mock Test is Live"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Message *</label>
                    <textarea
                      rows={3}
                      maxLength={500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your announcement message..."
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
                      disabled={saving}
                      onClick={() => handlePublish(true)}
                      className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Save as Draft
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => handlePublish(false)}
                      className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                    >
                      📢 {saving ? "Publishing..." : "Publish Announcement"}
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
