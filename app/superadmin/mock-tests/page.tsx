"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface MockTestRow {
  id: number;
  name: string;
  category: string;
  categoryEmoji: string;
  subCategory: string;
  year: string;
  questions: number;
  marks: number;
  duration: string;
  status: "Published" | "Draft" | "Unpublished";
}

const INITIAL_TESTS: MockTestRow[] = [
  {
    id: 1,
    name: "SSC CGL 2024 – Tier I (Mock Test 01)",
    category: "SSC",
    categoryEmoji: "🏛️",
    subCategory: "CGL",
    year: "2024",
    questions: 100,
    marks: 100,
    duration: "60 Min",
    status: "Published",
  },
  {
    id: 2,
    name: "SSC CHSL 2024 – Tier I (Mock Test 01)",
    category: "SSC",
    categoryEmoji: "🏛️",
    subCategory: "CHSL",
    year: "2024",
    questions: 100,
    marks: 100,
    duration: "60 Min",
    status: "Published",
  },
  {
    id: 3,
    name: "RRB NTPC 2023 – CBT (Mock Test 01)",
    category: "RRB",
    categoryEmoji: "🚆",
    subCategory: "NTPC",
    year: "2023",
    questions: 120,
    marks: 120,
    duration: "90 Min",
    status: "Published",
  },
  {
    id: 4,
    name: "UPSC Prelims 2024 – GS (Mock Test 01)",
    category: "UPSC",
    categoryEmoji: "⚖️",
    subCategory: "GS",
    year: "2024",
    questions: 100,
    marks: 200,
    duration: "120 Min",
    status: "Draft",
  },
  {
    id: 5,
    name: "Banking 2024 – Quant (Mock Test 01)",
    category: "Banking",
    categoryEmoji: "🏦",
    subCategory: "Quant",
    year: "2024",
    questions: 50,
    marks: 50,
    duration: "45 Min",
    status: "Published",
  },
  {
    id: 6,
    name: "SSC CGL 2023 – Tier I (Mock Test 02)",
    category: "SSC",
    categoryEmoji: "🏛️",
    subCategory: "CGL",
    year: "2023",
    questions: 100,
    marks: 100,
    duration: "60 Min",
    status: "Unpublished",
  },
  {
    id: 7,
    name: "State PSC 2023 – General Studies",
    category: "State PSC",
    categoryEmoji: "🗺️",
    subCategory: "GS",
    year: "2023",
    questions: 100,
    marks: 100,
    duration: "60 Min",
    status: "Published",
  },
  {
    id: 8,
    name: "RRB Group D 2022 – Mock Test",
    category: "RRB",
    categoryEmoji: "🚆",
    subCategory: "Group D",
    year: "2022",
    questions: 100,
    marks: 100,
    duration: "90 Min",
    status: "Published",
  },
];

export default function ManageMockTestsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [tests, setTests] = useState<MockTestRow[]>(INITIAL_TESTS);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [catFilter, setCatFilter] = useState("All Categories");
  const [subFilter, setSubFilter] = useState("All Sub Categories");
  const [yearFilter, setYearFilter] = useState("All Years");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [currentPage, setCurrentPage] = useState(1);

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

  const filteredTests = tests.filter((t) => {
    const matchesCat = catFilter === "All Categories" || t.category === catFilter;
    const matchesSub = subFilter === "All Sub Categories" || t.subCategory === subFilter;
    const matchesYear = yearFilter === "All Years" || t.year === yearFilter;
    const matchesStatus = statusFilter === "All Status" || t.status === statusFilter;
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSub && matchesYear && matchesStatus && matchesSearch;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredTests.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredTests.map((t) => t.id));
    }
  };

  const toggleSelectOne = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDelete = (id: number) => {
    setTests((prev) => prev.filter((t) => t.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleDuplicate = (test: MockTestRow) => {
    const nextId = tests.length ? Math.max(...tests.map((t) => t.id)) + 1 : 1;
    setTests((prev) => [
      ...prev,
      { ...test, id: nextId, name: `${test.name} (Copy)`, status: "Draft" },
    ]);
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
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Manage Mock Tests
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  View, edit, publish/unpublish and manage all mock tests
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
                <p className="text-2xl font-extrabold text-slate-900">392</p>
                <span className="mt-0.5 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  ↑ +8.3%
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#f1ebff] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600">
                ✓
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Published</p>
                <p className="text-2xl font-extrabold text-slate-900">318</p>
                <span className="mt-0.5 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  ↑ +10.1%
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#fff0e1] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                ⏳
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Draft</p>
                <p className="text-2xl font-extrabold text-slate-900">42</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#ffeaea] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600">
                🚫
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Unpublished</p>
                <p className="text-2xl font-extrabold text-slate-900">32</p>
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
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                  Category
                </label>
                <select
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option>All Categories</option>
                  <option>SSC</option>
                  <option>RRB</option>
                  <option>UPSC</option>
                  <option>Banking</option>
                  <option>State PSC</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                  Sub Category
                </label>
                <select
                  value={subFilter}
                  onChange={(e) => setSubFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option>All Sub Categories</option>
                  <option>CGL</option>
                  <option>CHSL</option>
                  <option>NTPC</option>
                  <option>GS</option>
                  <option>Quant</option>
                  <option>Group D</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                  Year
                </label>
                <select
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option>All Years</option>
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option>All Status</option>
                  <option>Published</option>
                  <option>Draft</option>
                  <option>Unpublished</option>
                </select>
              </div>

              <div className="flex items-end">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by test name..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pl-8 pr-3 text-xs text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                  />
                  <svg
                    className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </section>

          {/* Mock Tests Table Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-indigo-600">📋</span>
                <h2 className="text-sm font-bold text-slate-800">
                  Mock Tests (392)
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Bulk Actions ⌄
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  ⤓ Export
                </button>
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
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                    <th className="py-3 pr-2">
                      <input
                        type="checkbox"
                        checked={
                          filteredTests.length > 0 &&
                          selectedIds.length === filteredTests.length
                        }
                        onChange={toggleSelectAll}
                        className="h-3.5 w-3.5 rounded border-slate-300 accent-indigo-600"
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
                          onChange={() => toggleSelectOne(t.id)}
                          className="h-3.5 w-3.5 rounded border-slate-300 accent-indigo-600"
                        />
                      </td>
                      <td className="py-3 pr-3 font-medium text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="py-3 pr-4 font-semibold text-slate-800">
                        {t.name}
                      </td>
                      <td className="py-3 px-3">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                          <span>{t.categoryEmoji}</span>
                          <span>{t.category}</span>
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                          {t.subCategory}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">📅 {t.year}</td>
                      <td className="py-3 px-3 text-center font-semibold text-slate-700">
                        {t.questions}
                      </td>
                      <td className="py-3 px-3 text-center font-semibold text-slate-700">
                        {t.marks}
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
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              t.status === "Published"
                                ? "bg-emerald-500"
                                : t.status === "Draft"
                                ? "bg-amber-500"
                                : "bg-red-500"
                            }`}
                          />
                          {t.status}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <div className="inline-flex items-center gap-2 text-xs">
                          <Link
                            href="/superadmin/mock-tests/create"
                            aria-label="View"
                            className="text-slate-500 hover:text-indigo-600"
                          >
                            👁
                          </Link>
                          <Link
                            href="/superadmin/mock-tests/create"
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
                          <button
                            type="button"
                            aria-label="More"
                            className="text-slate-400 hover:text-slate-700"
                          >
                            ⋮
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row">
              <span>Showing 1 to {filteredTests.length} of 392 entries</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50"
                >
                  ‹ Prev
                </button>
                {[1, 2, 3, 4, 5].map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`rounded-lg px-2.5 py-1 font-semibold ${
                      currentPage === page
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <span className="px-1">...</span>
                <button
                  type="button"
                  onClick={() => setCurrentPage(49)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50"
                >
                  49
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(49, p + 1))}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50"
                >
                  Next ›
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
