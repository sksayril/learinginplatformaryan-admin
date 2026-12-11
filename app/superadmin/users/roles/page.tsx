"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

const ROLES = [
  { name: "Super Admin", desc: "Full access to all modules", users: "1 User" },
  { name: "Content Manager", desc: "Manage tests, questions and PDFs", users: "4 Users" },
  { name: "Marketing Manager", desc: "Manage notifications, banners & users", users: "2 Users" },
  { name: "Support Executive", desc: "View users, subscriptions & support", users: "3 Users" },
  { name: "Data Manager", desc: "Manage categories and master data", users: "2 Users" },
  { name: "Viewer", desc: "Read-only access (reports & analytics)", users: "2 Users" },
];

const MODULES = [
  "Dashboard & Reports",
  "Category Management",
  "Mock Test Management",
  "PYQ Management",
  "PDF Management",
  "Subscription & Plans",
  "Transactions & Payments",
  "Notification & Announcements",
  "User Management",
  "Sub-admin (Roles & Permissions)",
  "Settings (System & Integrations)",
];

export default function SubAdminRolesPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [selectedRole, setSelectedRole] = useState("Super Admin");
  const [roleName, setRoleName] = useState("Content Manager");
  const [roleDesc, setRoleDesc] = useState("Can manage mock tests, PYQs, PDFs and study content.");
  const [activeRole, setActiveRole] = useState(true);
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
          searchPlaceholder="Search users, roles, permissions..."
        />

        <main className="flex-1 space-y-5 p-4 sm:p-6">
          {toast && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 shadow-xs">
              ✓ {toast}
            </div>
          )}

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <span>Sub-admin (Roles)</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Roles &amp; Permissions</span>
          </nav>

          {/* Header */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Sub-admin Roles &amp; Permissions
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Create roles, manage permissions and control sub-admin access.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => showToast("Permission Presets loaded.")}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                📑 Permission Presets
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoleName("");
                  setRoleDesc("");
                }}
                className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
              >
                + Add Role
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xs">
            <span className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm">
              Roles &amp; Permissions
            </span>
            <Link
              href="/superadmin/users/sub-admins"
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Sub-admin Users
            </Link>
            <button
              type="button"
              onClick={() => showToast("Access Logs tab selected.")}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Access Logs
            </button>
            <button
              type="button"
              onClick={() => showToast("Role Activity tab selected.")}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Role Activity
            </button>
          </div>

          {/* 4 Stat Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-[#eaf2ff] p-4">
              <p className="text-xs font-semibold text-slate-600">Total Roles</p>
              <p className="text-2xl font-extrabold text-slate-900">6</p>
            </div>
            <div className="rounded-2xl bg-[#e6f8ec] p-4">
              <p className="text-xs font-semibold text-slate-600">Sub-admin Users</p>
              <p className="text-2xl font-extrabold text-slate-900">14</p>
            </div>
            <div className="rounded-2xl bg-[#f1ebff] p-4">
              <p className="text-xs font-semibold text-slate-600">Active Roles</p>
              <p className="text-2xl font-extrabold text-slate-900">6</p>
            </div>
            <div className="rounded-2xl bg-[#ffeaea] p-4">
              <p className="text-xs font-semibold text-slate-600">Inactive Roles</p>
              <p className="text-2xl font-extrabold text-slate-900">0</p>
            </div>
          </div>

          {/* 3-Column Layout */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Roles List */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs xl:col-span-3">
              <h2 className="mb-3 text-sm font-bold text-slate-800">📄 Roles (6)</h2>
              <div className="space-y-2">
                {ROLES.map((r) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setSelectedRole(r.name)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      selectedRole === r.name
                        ? "border-indigo-300 bg-indigo-50/70"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">{r.name}</span>
                      <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                        {r.users}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">{r.desc}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Role Permissions Matrix */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs xl:col-span-5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-800">
                    👑 Role Permissions ({selectedRole})
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Manage module-wise permissions for this role.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => showToast("Permissions copied.")}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                >
                  ❐ Copy Permissions
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                      <th className="py-2">Module / Feature</th>
                      <th className="py-2 text-center">View</th>
                      <th className="py-2 text-center">Add</th>
                      <th className="py-2 text-center">Edit</th>
                      <th className="py-2 text-center">Delete</th>
                      <th className="py-2 text-center">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MODULES.map((mod) => (
                      <tr key={mod} className="hover:bg-slate-50/70">
                        <td className="py-2 font-medium text-slate-700">{mod}</td>
                        {[0, 1, 2, 3, 4].map((col) => (
                          <td key={col} className="py-2 text-center">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="h-3.5 w-3.5 accent-indigo-600"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Add / Edit Role Drawer */}
            <aside className="xl:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-xs font-bold text-white">
                  Add / Edit Role
                </div>
                <div className="space-y-3.5 p-4 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Role Name *</label>
                    <input
                      type="text"
                      value={roleName}
                      onChange={(e) => setRoleName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Description</label>
                    <textarea
                      rows={2}
                      value={roleDesc}
                      onChange={(e) => setRoleDesc(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={activeRole}
                        onChange={(e) => setActiveRole(e.target.checked)}
                        className="h-4 w-4 accent-emerald-600"
                      />
                      Active Role
                    </label>
                    <button
                      type="button"
                      onClick={() => showToast(`Saved role "${roleName || "New Role"}"!`)}
                      className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105"
                    >
                      💾 Save Role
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
