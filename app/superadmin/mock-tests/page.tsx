"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface MockTestRow {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  year: string;
  totalQuestions: number;
  totalMarks: number;
  duration: string;
  status: "Published" | "Draft" | "Unpublished";
}

export default function ManageMockTestsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [tests, setTests] = useState<MockTestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [catFilter, setCatFilter] = useState("All Categories");
  const [subFilter, setSubFilter] = useState("All Sub Categories");
  const [yearFilter, setYearFilter] = useState("All Years");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }
    fetchTests();
  }, [router]);

  const fetchTests = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/superadmin/mock-tests");
      const data = await res.json();
      if (res.ok) setTests(data.tests || []);
    } catch {
      toast.error("Failed to load mock tests.");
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

  const filteredTests = tests.filter((t) => {
    const matchesCat = catFilter === "All Categories" || t.category === catFilter;
    const matchesSub = subFilter === "All Sub Categories" || t.subCategory === subFilter;
    const matchesYear = yearFilter === "All Years" || t.year === yearFilter;
    const matchesStatus = statusFilter === "All Status" || t.status === statusFilter;
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSub && matchesYear && matchesStatus && matchesSearch;
  });

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/mock-tests?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete mock test.");
        return;
      }
      setTests((prev) => prev.filter((t) => t.id !== id));
      setSelectedIds((prev) => prev.filter((item) => item !== id));
      toast.success("Mock test deleted.");
    } catch {
      toast.error("Network error.");
    }
  };

  const handleDuplicate = async (test: MockTestRow) => {
    try {
      const res = await fetch("/api/superadmin/mock-tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${test.name} (Copy)`,
          category: test.category,
          subCategory: test.subCategory,
          year: test.year,
          totalQuestions: test.totalQuestions,
          totalMarks: test.totalMarks,
          duration: test.duration,
          status: "Draft",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setTests((prev) => [data.test, ...prev]);
        toast.success("Mock test duplicated as Draft.");
      }
    } catch {
      toast.error("Failed to duplicate mock test.");
    }
  };

  const publishedCount = tests.filter((t) => t.status === "Published").length;
  const draftCount = tests.filter((t) => t.status === "Draft").length;
  const unpublishedCount = tests.filter((t) => t.status === "Unpublished").length;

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
          searchPlaceholder="Search mock tests, category, year..."
        />

        <main className="flex-1 space-y-5 p-4 sm:p-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <span>Mock Test</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Manage Mock Tests</span>
          </nav>

          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                📋
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Manage Mock Tests
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  View, edit, publish/unpublish and manage all mock tests (MongoDB)
                </p>
              </div>
            </div>

            <Link
              href="/superadmin/mock-tests/create"
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-105 sm:self-auto sm:text-sm"
            >
              <span>+</span>
              <span>Create Mock Test</span>
            </Link>
          </div>

          {/* 4 Stat Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="flex items-center gap-3.5 rounded-2xl bg-[#eaf2ff] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                📋
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Total Mock Tests</p>
                <p className="text-2xl font-extrabold text-slate-900">{tests.length}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#f1ebff] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600">
                ✓
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Published</p>
                <p className="text-2xl font-extrabold text-slate-900">{publishedCount}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#fff0e1] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                ⏳
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Draft</p>
                <p className="text-2xl font-extrabold text-slate-900">{draftCount}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#ffeaea] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600">
                🚫
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Unpublished</p>
                <p className="text-2xl font-extrabold text-slate-900">{unpublishedCount}</p>
              </div>
            </div>
          </div>

          {/* Filter Mock Tests */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-slate-800">
              <span>⧩</span>
              <span>Filter Mock Tests</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
              >
                <option>All Categories</option>
                <option>SSC</option>
                <option>RRB</option>
                <option>UPSC</option>
                <option>Banking</option>
              </select>

              <select
                value={subFilter}
                onChange={(e) => setSubFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
              >
                <option>All Sub Categories</option>
                <option>CGL</option>
                <option>CHSL</option>
                <option>MTS</option>
                <option>NTPC</option>
              </select>

              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
              >
                <option>All Years</option>
                <option>2024</option>
                <option>2023</option>
                <option>2022</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
              >
                <option>All Status</option>
                <option>Published</option>
                <option>Draft</option>
                <option>Unpublished</option>
              </select>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by test name..."
                className="rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>
          </section>

          {/* Mock Tests Table Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-slate-800">
                📋 Mock Tests ({filteredTests.length})
              </h2>

              <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 text-xs ${
                    viewMode === "grid"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  ⊞
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 text-xs ${
                    viewMode === "list"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  ☰
                </button>
              </div>
            </div>

            {loading ? (
              <div className="py-10 text-center text-xs text-slate-500">
                Loading mock tests from MongoDB...
              </div>
            ) : filteredTests.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                No mock tests found. Click &quot;+ Create Mock Test&quot; to create one.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                      <th className="py-3 pr-2">
                        <input
                          type="checkbox"
                          checked={
                            filteredTests.length > 0 &&
                            selectedIds.length === filteredTests.length
                          }
                          onChange={() =>
                            setSelectedIds(
                              selectedIds.length === filteredTests.length
                                ? []
                                : filteredTests.map((t) => t.id)
                            )
                          }
                          className="h-3.5 w-3.5 accent-indigo-600"
                        />
                      </th>
                      <th className="py-3 pr-3">#</th>
                      <th className="py-3 pr-4">Test Name</th>
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3">Sub Category</th>
                      <th className="py-3 px-3">Year</th>
                      <th className="py-3 px-3 text-center">Questions</th>
                      <th className="py-3 px-3 text-center">Marks</th>
                      <th className="py-3 px-3">Duration</th>
                      <th className="py-3 px-3 text-center">Status</th>
                      <th className="py-3 pl-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTests.map((t, idx) => (
                      <tr key={t.id} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-2">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(t.id)}
                            onChange={() =>
                              setSelectedIds((prev) =>
                                prev.includes(t.id)
                                  ? prev.filter((item) => item !== t.id)
                                  : [...prev, t.id]
                              )
                            }
                            className="h-3.5 w-3.5 accent-indigo-600"
                          />
                        </td>
                        <td className="py-3 pr-3 font-medium text-slate-500">{idx + 1}</td>
                        <td className="py-3 pr-4 font-semibold text-slate-800">{t.name}</td>
                        <td className="py-3 px-3 font-semibold text-slate-700">{t.category}</td>
                        <td className="py-3 px-3">
                          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                            {t.subCategory}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-600">📅 {t.year}</td>
                        <td className="py-3 px-3 text-center font-semibold text-slate-700">
                          {t.totalQuestions}
                        </td>
                        <td className="py-3 px-3 text-center font-semibold text-slate-700">
                          {t.totalMarks}
                        </td>
                        <td className="py-3 px-3 text-slate-600">🕒 {t.duration}</td>
                        <td className="py-3 px-3 text-center">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              t.status === "Published"
                                ? "bg-emerald-100 text-emerald-700"
                                : t.status === "Draft"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            ● {t.status}
                          </span>
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <div className="inline-flex items-center gap-2 text-xs">
                            <Link
                              href={`/superadmin/mock-tests/create?id=${t.id}`}
                              aria-label="Edit"
                              className="text-indigo-600 hover:text-indigo-800"
                            >
                              ✎
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDuplicate(t)}
                              aria-label="Duplicate"
                              className="text-slate-500 hover:text-indigo-600"
                            >
                              ❐
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(t.id)}
                              aria-label="Delete"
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
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
