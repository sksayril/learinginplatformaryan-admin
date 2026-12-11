"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface SubAdminRow {
  id: number;
  initials: string;
  name: string;
  userId: string;
  role: string;
  email: string;
  lastLogin: string;
  status: "Active" | "Inactive";
}

const INITIAL_SUBADMINS: SubAdminRow[] = [
  { id: 1, initials: "RS", name: "Rohan Sharma", userId: "SUB001", role: "Content Manager", email: "rohan@examprep.com", lastLogin: "10 Dec 2026, 11:20 AM", status: "Active" },
  { id: 2, initials: "NS", name: "Neha Singh", userId: "SUB002", role: "Mock Test Manager", email: "neha@examprep.com", lastLogin: "09 Dec 2026, 06:45 PM", status: "Active" },
  { id: 3, initials: "AK", name: "Aman Khan", userId: "SUB003", role: "PDF Manager", email: "aman@examprep.com", lastLogin: "09 Dec 2026, 02:10 PM", status: "Active" },
  { id: 4, initials: "PS", name: "Priya Sen", userId: "SUB004", role: "Marketing Manager", email: "priya@examprep.com", lastLogin: "08 Dec 2026, 10:05 AM", status: "Active" },
  { id: 5, initials: "MA", name: "Md. Arif", userId: "SUB005", role: "Support Executive", email: "arif@examprep.com", lastLogin: "07 Dec 2026, 05:30 PM", status: "Inactive" },
  { id: 6, initials: "SD", name: "Suman Dey", userId: "SUB006", role: "Data Manager", email: "suman@examprep.com", lastLogin: "06 Dec 2026, 01:15 PM", status: "Active" },
  { id: 7, initials: "RD", name: "Ritika Das", userId: "SUB007", role: "Viewer", email: "ritika@examprep.com", lastLogin: "05 Dec 2026, 11:05 AM", status: "Active" },
];

export default function SubAdminUsersPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [subAdmins, setSubAdmins] = useState<SubAdminRow[]>(INITIAL_SUBADMINS);
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");

  // Drawer form
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [role, setRole] = useState("Content Manager");
  const [active, setActive] = useState(true);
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

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    const nextId = subAdmins.length ? Math.max(...subAdmins.map((s) => s.id)) + 1 : 1;
    const initials = fullName
      .trim()
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    setSubAdmins((prev) => [
      {
        id: nextId,
        initials: initials || "SA",
        name: fullName.trim(),
        userId: userId.trim() || `SUB00${nextId}`,
        role,
        email: email.trim(),
        lastLogin: "Just now",
        status: active ? "Active" : "Inactive",
      },
      ...prev,
    ]);
    setFullName("");
    setEmail("");
    setUserId("");
    showToast("Sub-admin created successfully!");
  };

  const filtered = subAdmins.filter((s) => {
    const mRole = roleFilter === "All Roles" || s.role === roleFilter;
    const mStatus = statusFilter === "All Status" || s.status === statusFilter;
    const mSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.userId.toLowerCase().includes(search.toLowerCase());
    return mRole && mStatus && mSearch;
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
          searchPlaceholder="Search users, roles, email..."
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
            <Link href="/superadmin/users/roles" className="hover:text-indigo-600">
              Sub-admin (Roles)
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-800">Sub-admin Users</span>
          </nav>

          {/* Header */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Sub-admin Users
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Create and manage sub-admin accounts, assign roles and control access.
              </p>
            </div>
            <button
              type="button"
              onClick={() => showToast("Exported sub-admin users.")}
              className="self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:self-auto"
            >
              ⤓ Export ⌄
            </button>
          </div>

          {/* Tabs */}
          <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xs">
            <Link
              href="/superadmin/users/roles"
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Roles &amp; Permissions
            </Link>
            <span className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm">
              Sub-admin Users
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main */}
            <div className="space-y-4 xl:col-span-8">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl bg-[#eaf2ff] p-3.5">
                  <p className="text-[11px] font-semibold text-slate-600">Total Sub-admin</p>
                  <p className="text-lg font-extrabold text-slate-900">14</p>
                </div>
                <div className="rounded-2xl bg-[#e6f8ec] p-3.5">
                  <p className="text-[11px] font-semibold text-slate-600">Active Users</p>
                  <p className="text-lg font-extrabold text-slate-900">12</p>
                </div>
                <div className="rounded-2xl bg-[#fff0e1] p-3.5">
                  <p className="text-[11px] font-semibold text-slate-600">Pending / Inactive</p>
                  <p className="text-lg font-extrabold text-slate-900">2</p>
                </div>
                <div className="rounded-2xl bg-[#ffeaf2] p-3.5">
                  <p className="text-[11px] font-semibold text-slate-600">Total Roles</p>
                  <p className="text-lg font-extrabold text-slate-900">6</p>
                </div>
              </div>

              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Roles</option>
                    <option>Content Manager</option>
                    <option>Mock Test Manager</option>
                    <option>PDF Manager</option>
                    <option>Marketing Manager</option>
                    <option>Support Executive</option>
                    <option>Data Manager</option>
                    <option>Viewer</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, email or user ID..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <h2 className="mb-3 text-sm font-bold text-slate-800">
                  👥 Sub-admin Users ({subAdmins.length})
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">#</th>
                        <th className="py-2.5 pr-3">User</th>
                        <th className="py-2.5 px-2">User ID</th>
                        <th className="py-2.5 px-2">Role</th>
                        <th className="py-2.5 px-2">Email</th>
                        <th className="py-2.5 px-2">Last Login</th>
                        <th className="py-2.5 px-2">Status</th>
                        <th className="py-2.5 pl-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((s, idx) => (
                        <tr key={s.id} className="hover:bg-slate-50/80">
                          <td className="py-2.5 pr-2 text-slate-500">{idx + 1}</td>
                          <td className="py-2.5 pr-3">
                            <div className="flex items-center gap-2">
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
                                {s.initials}
                              </span>
                              <span className="font-semibold text-slate-800">{s.name}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 font-mono text-[11px] text-slate-600">{s.userId}</td>
                          <td className="py-2.5 px-2">
                            <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                              {s.role}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-slate-600">{s.email}</td>
                          <td className="py-2.5 px-2 text-[11px] text-slate-500">{s.lastLogin}</td>
                          <td className="py-2.5 px-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                s.status === "Active"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              ● {s.status}
                            </span>
                          </td>
                          <td className="py-2.5 pl-2 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                setSubAdmins((prev) => prev.filter((item) => item.id !== s.id))
                              }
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
              </section>
            </div>

            {/* Right Drawer: Add / Edit Sub-admin */}
            <aside className="xl:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-xs font-bold text-white">
                  👤 Add / Edit Sub-admin
                </div>
                <form onSubmit={handleSave} className="space-y-3.5 p-4 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email address"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">User ID *</label>
                    <input
                      type="text"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder="e.g. SUB008"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Role *</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-indigo-500"
                    >
                      <option>Content Manager</option>
                      <option>Mock Test Manager</option>
                      <option>PDF Manager</option>
                      <option>Marketing Manager</option>
                      <option>Support Executive</option>
                      <option>Data Manager</option>
                      <option>Viewer</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={(e) => setActive(e.target.checked)}
                        className="h-4 w-4 accent-emerald-600"
                      />
                      Active
                    </label>
                    <button
                      type="submit"
                      className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105"
                    >
                      💾 Save Sub-admin
                    </button>
                  </div>
                </form>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
