"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface ModulePerm {
  view: boolean;
  add: boolean;
  edit: boolean;
  delete: boolean;
  manage: boolean;
}

interface RoleItem {
  id: string;
  name: string;
  description: string;
  permissions: Record<string, ModulePerm>;
  active: boolean;
}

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

function createDefaultPermissions(allChecked = true): Record<string, ModulePerm> {
  const map: Record<string, ModulePerm> = {};
  MODULES.forEach((m) => {
    map[m] = {
      view: allChecked,
      add: allChecked,
      edit: allChecked,
      delete: allChecked,
      manage: allChecked,
    };
  });
  return map;
}

export default function SubAdminRolesPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [roleName, setRoleName] = useState("");
  const [roleDesc, setRoleDesc] = useState("");
  const [permissions, setPermissions] = useState<Record<string, ModulePerm>>(
    createDefaultPermissions(false)
  );
  const [activeRole, setActiveRole] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }
    fetchRoles();
  }, [router]);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/superadmin/roles");
      const data = await res.json();
      if (res.ok) {
        const list = data.roles || [];
        setRoles(list);
        if (list.length > 0) {
          selectRole(list[0]);
        }
      }
    } catch {
      toast.error("Failed to load roles.");
    } finally {
      setLoading(false);
    }
  };

  const selectRole = (r: RoleItem) => {
    setEditingId(r.id);
    setRoleName(r.name);
    setRoleDesc(r.description);
    setPermissions(r.permissions || createDefaultPermissions(false));
    setActiveRole(r.active);
  };

  const handleNewRole = () => {
    setEditingId(null);
    setRoleName("");
    setRoleDesc("");
    setPermissions(createDefaultPermissions(false));
    setActiveRole(true);
  };

  const togglePerm = (mod: string, key: keyof ModulePerm) => {
    setPermissions((prev) => ({
      ...prev,
      [mod]: {
        ...(prev[mod] || { view: false, add: false, edit: false, delete: false, manage: false }),
        [key]: !prev[mod]?.[key],
      },
    }));
  };

  const handleSaveRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleName.trim()) {
      toast.error("Role Name is required.");
      return;
    }
    setSaving(true);
    try {
      const method = editingId ? "PUT" : "POST";
      const payload = {
        ...(editingId ? { id: editingId } : {}),
        name: roleName.trim(),
        description: roleDesc.trim(),
        permissions,
        active: activeRole,
      };
      const res = await fetch("/api/superadmin/roles", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save role.");
        return;
      }
      if (editingId) {
        setRoles((prev) => prev.map((r) => (r.id === editingId ? data.role : r)));
        toast.success("Role & permissions updated in MongoDB!");
      } else {
        setRoles((prev) => [data.role, ...prev]);
        setEditingId(data.role.id);
        toast.success("New Role created in MongoDB!");
      }
    } catch {
      toast.error("Network error.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRole = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/roles?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setRoles((prev) => prev.filter((r) => r.id !== id));
        if (editingId === id) handleNewRole();
        toast.success("Role deleted.");
      }
    } catch {
      toast.error("Failed to delete role.");
    }
  };

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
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
                Create roles in MongoDB and control module-wise access for sub-admins.
              </p>
            </div>
            <button
              type="button"
              onClick={handleNewRole}
              className="self-start rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105 sm:self-auto"
            >
              + Add Role
            </button>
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
          </div>

          {/* 3-Column Layout */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Roles List */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs xl:col-span-3">
              <h2 className="mb-3 text-sm font-bold text-slate-800">📄 Roles ({roles.length})</h2>
              {loading ? (
                <p className="text-xs text-slate-500">Loading roles...</p>
              ) : roles.length === 0 ? (
                <p className="text-xs text-slate-500">No roles yet. Create one on the right.</p>
              ) : (
                <div className="space-y-2">
                  {roles.map((r) => (
                    <div
                      key={r.id}
                      onClick={() => selectRole(r)}
                      className={`cursor-pointer rounded-xl border p-3 transition ${
                        editingId === r.id
                          ? "border-indigo-300 bg-indigo-50/70"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">{r.name}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteRole(r.id);
                          }}
                          className="text-xs text-red-500 hover:text-red-700"
                        >
                          🗑
                        </button>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500">{r.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Role Permissions Matrix */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs xl:col-span-5">
              <div className="mb-3">
                <h2 className="text-sm font-bold text-slate-800">
                  👑 Module Permissions ({roleName || "New Role"})
                </h2>
                <p className="text-[11px] text-slate-500">
                  Check &quot;View&quot; to unlock that module in the sub-admin&apos;s sidebar.
                </p>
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
                    {MODULES.map((mod) => {
                      const p = permissions[mod] || {
                        view: false,
                        add: false,
                        edit: false,
                        delete: false,
                        manage: false,
                      };
                      return (
                        <tr key={mod} className="hover:bg-slate-50/70">
                          <td className="py-2 font-medium text-slate-700">{mod}</td>
                          {(["view", "add", "edit", "delete", "manage"] as const).map((k) => (
                            <td key={k} className="py-2 text-center">
                              <input
                                type="checkbox"
                                checked={!!p[k]}
                                onChange={() => togglePerm(mod, k)}
                                className="h-3.5 w-3.5 accent-indigo-600"
                              />
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Add / Edit Role Drawer */}
            <aside className="xl:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-xs font-bold text-white">
                  {editingId ? "Edit Role" : "Add New Role"}
                </div>
                <form onSubmit={handleSaveRole} className="space-y-3.5 p-4 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Role Name *</label>
                    <input
                      type="text"
                      required
                      value={roleName}
                      onChange={(e) => setRoleName(e.target.value)}
                      placeholder="e.g. Content Manager"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Description</label>
                    <textarea
                      rows={2}
                      value={roleDesc}
                      onChange={(e) => setRoleDesc(e.target.value)}
                      placeholder="Describe what this role can access..."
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
                      type="submit"
                      disabled={saving}
                      className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                    >
                      💾 {saving ? "Saving..." : "Save Role"}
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
