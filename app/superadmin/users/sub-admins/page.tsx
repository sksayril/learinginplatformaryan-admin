"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface SubAdminRow {
  id: string;
  name: string;
  userId: string;
  roleName: string;
  email: string;
  lastLogin: string;
  status: "Active" | "Inactive";
}

export default function SubAdminUsersPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [subAdmins, setSubAdmins] = useState<SubAdminRow[]>([]);
  const [roles, setRoles] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");

  // Drawer form
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [roleName, setRoleName] = useState("");
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }
    fetchData();
  }, [router]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [subRes, roleRes] = await Promise.all([
        fetch("/api/superadmin/subadmins"),
        fetch("/api/superadmin/roles"),
      ]);
      const subData = await subRes.json();
      const roleData = await roleRes.json();
      if (subRes.ok) setSubAdmins(subData.subAdmins || []);
      if (roleRes.ok) {
        const rList = roleData.roles || [];
        setRoles(rList);
        if (rList.length > 0) setRoleName(rList[0].name);
      }
    } catch {
      toast.error("Failed to load sub-admins.");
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password || !roleName) {
      toast.error("Please fill all required fields including password and role.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/superadmin/subadmins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          email: email.trim(),
          userId: userId.trim(),
          password,
          roleName,
          status: active ? "Active" : "Inactive",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to create sub-admin.");
        return;
      }
      setSubAdmins((prev) => [data.subAdmin, ...prev]);
      setFullName("");
      setEmail("");
      setUserId("");
      setPassword("");
      toast.success("Sub-admin created in MongoDB! They can now log in.");
    } catch {
      toast.error("Network error.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/subadmins?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setSubAdmins((prev) => prev.filter((s) => s.id !== id));
        toast.success("Sub-admin deleted.");
      }
    } catch {
      toast.error("Failed to delete sub-admin.");
    }
  };

  const filtered = subAdmins.filter((s) => {
    const mRole = roleFilter === "All Roles" || s.roleName === roleFilter;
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
          <div className="mb-5">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Sub-admin Users
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Create sub-admin accounts with email, password &amp; assigned role.
            </p>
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
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Roles</option>
                    {roles.map((r) => (
                      <option key={r.id} value={r.name}>
                        {r.name}
                      </option>
                    ))}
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
                  👥 Sub-admin Users ({filtered.length})
                </h2>
                {loading ? (
                  <p className="py-6 text-center text-xs text-slate-500">Loading...</p>
                ) : filtered.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-500">
                    No sub-admins found. Create one on the right.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                          <th className="py-2.5 pr-2">#</th>
                          <th className="py-2.5 pr-3">User</th>
                          <th className="py-2.5 px-2">User ID</th>
                          <th className="py-2.5 px-2">Role</th>
                          <th className="py-2.5 px-2">Email</th>
                          <th className="py-2.5 px-2">Status</th>
                          <th className="py-2.5 pl-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filtered.map((s, idx) => (
                          <tr key={s.id} className="hover:bg-slate-50/80">
                            <td className="py-2.5 pr-2 text-slate-500">{idx + 1}</td>
                            <td className="py-2.5 pr-3 font-semibold text-slate-800">{s.name}</td>
                            <td className="py-2.5 px-2 font-mono text-[11px] text-slate-600">
                              {s.userId}
                            </td>
                            <td className="py-2.5 px-2">
                              <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                                {s.roleName}
                              </span>
                            </td>
                            <td className="py-2.5 px-2 text-slate-600">{s.email}</td>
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
                                onClick={() => handleDelete(s.id)}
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

            {/* Right Drawer: Add Sub-admin */}
            <aside className="xl:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-xs font-bold text-white">
                  👤 Add Sub-admin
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
                    <label className="mb-1 block font-semibold text-slate-700">
                      Email Address *
                    </label>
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
                    <label className="mb-1 block font-semibold text-slate-700">Password *</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create login password"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">User ID</label>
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
                      value={roleName}
                      onChange={(e) => setRoleName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-indigo-500"
                    >
                      {roles.length === 0 ? (
                        <option value="">Create a Role first</option>
                      ) : (
                        roles.map((r) => (
                          <option key={r.id} value={r.name}>
                            {r.name}
                          </option>
                        ))
                      )}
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
                      disabled={saving}
                      className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                    >
                      💾 {saving ? "Saving..." : "Save Sub-admin"}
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
