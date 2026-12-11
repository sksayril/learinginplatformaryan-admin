"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface PdfRow {
  id: number;
  title: string;
  exam: string;
  post: string;
  year: string;
  shift: string;
  type: "Premium" | "Free";
  size: string;
  status: "Active" | "Inactive";
  fileName: string;
}

const INITIAL_PDFS: PdfRow[] = [
  {
    id: 1,
    title: "SSC CGL 2024 Shift-1 Question Paper",
    exam: "SSC",
    post: "CGL",
    year: "2024",
    shift: "Shift-1",
    type: "Premium",
    size: "2.4 MB",
    status: "Active",
    fileName: "SSC_CGL_2024_Shift1.pdf",
  },
  {
    id: 2,
    title: "SSC CHSL 2024 Shift-2 Question Paper",
    exam: "SSC",
    post: "CHSL",
    year: "2024",
    shift: "Shift-2",
    type: "Premium",
    size: "2.1 MB",
    status: "Active",
    fileName: "SSC_CHSL_2024_Shift2.pdf",
  },
  {
    id: 3,
    title: "RRB NTPC 2023 Question Paper",
    exam: "RRB",
    post: "NTPC",
    year: "2023",
    shift: "All",
    type: "Free",
    size: "3.8 MB",
    status: "Active",
    fileName: "RRB_NTPC_2023.pdf",
  },
  {
    id: 4,
    title: "UPSC Prelims 2024 GS Paper-I",
    exam: "UPSC",
    post: "GS",
    year: "2024",
    shift: "All",
    type: "Premium",
    size: "5.6 MB",
    status: "Active",
    fileName: "UPSC_Prelims_2024_GS1.pdf",
  },
  {
    id: 5,
    title: "Banking 2024 Quantitative Aptitude",
    exam: "Banking",
    post: "Quant",
    year: "2024",
    shift: "All",
    type: "Free",
    size: "2.9 MB",
    status: "Active",
    fileName: "Banking_2024_Quant.pdf",
  },
  {
    id: 6,
    title: "SSC CGL 2023 Shift-3 Question Paper",
    exam: "SSC",
    post: "CGL",
    year: "2023",
    shift: "Shift-3",
    type: "Premium",
    size: "2.7 MB",
    status: "Active",
    fileName: "SSC_CGL_2023_Shift3.pdf",
  },
  {
    id: 7,
    title: "State PSC 2023 General Studies",
    exam: "State PSC",
    post: "GS",
    year: "2023",
    shift: "All",
    type: "Free",
    size: "4.1 MB",
    status: "Active",
    fileName: "State_PSC_2023_GS.pdf",
  },
  {
    id: 8,
    title: "RRB Group D 2022 Question Paper",
    exam: "RRB",
    post: "Group D",
    year: "2022",
    shift: "All",
    type: "Free",
    size: "2.0 MB",
    status: "Active",
    fileName: "RRB_GroupD_2022.pdf",
  },
];

export default function PdfManagementPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [pdfs, setPdfs] = useState<PdfRow[]>(INITIAL_PDFS);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [examFilter, setExamFilter] = useState("All Categories");
  const [postFilter, setPostFilter] = useState("All Posts");
  const [yearFilter, setYearFilter] = useState("All Years");
  const [shiftFilter, setShiftFilter] = useState("All Shifts");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Right Drawer
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(1);
  const [formTitle, setFormTitle] = useState("SSC CGL 2024 Shift-1 Question Paper");
  const [formExam, setFormExam] = useState("SSC");
  const [formPost, setFormPost] = useState("CGL");
  const [formYear, setFormYear] = useState("2024");
  const [formShift, setFormShift] = useState("Shift-1");
  const [formType, setFormType] = useState<"Free" | "Premium">("Premium");
  const [formActive, setFormActive] = useState(true);
  const [formFileName, setFormFileName] = useState("SSC_CGL_2024_Shift1.pdf");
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

  const loadIntoDrawer = (pdf: PdfRow) => {
    setEditingId(pdf.id);
    setFormTitle(pdf.title);
    setFormExam(pdf.exam);
    setFormPost(pdf.post);
    setFormYear(pdf.year);
    setFormShift(pdf.shift);
    setFormType(pdf.type);
    setFormActive(pdf.status === "Active");
    setFormFileName(pdf.fileName);
    setDrawerOpen(true);
  };

  const handleSavePdf = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    if (editingId !== null) {
      setPdfs((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                title: formTitle.trim(),
                exam: formExam,
                post: formPost,
                year: formYear,
                shift: formShift,
                type: formType,
                status: formActive ? "Active" : "Inactive",
                fileName: formFileName,
              }
            : p
        )
      );
      showToast("PDF updated successfully!");
    } else {
      const nextId = pdfs.length ? Math.max(...pdfs.map((p) => p.id)) + 1 : 1;
      setPdfs((prev) => [
        {
          id: nextId,
          title: formTitle.trim(),
          exam: formExam,
          post: formPost,
          year: formYear,
          shift: formShift,
          type: formType,
          size: "2.4 MB",
          status: formActive ? "Active" : "Inactive",
          fileName: formFileName,
        },
        ...prev,
      ]);
      showToast("New PDF added!");
    }
  };

  const handleDelete = (id: number) => {
    setPdfs((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) setEditingId(null);
    showToast("PDF deleted.");
  };

  const handleDuplicate = (pdf: PdfRow) => {
    const nextId = pdfs.length ? Math.max(...pdfs.map((p) => p.id)) + 1 : 1;
    setPdfs((prev) => [
      ...prev,
      { ...pdf, id: nextId, title: `${pdf.title} (Copy)` },
    ]);
    showToast("PDF duplicated.");
  };

  const filteredPdfs = pdfs.filter((p) => {
    const mExam = examFilter === "All Categories" || p.exam === examFilter;
    const mPost = postFilter === "All Posts" || p.post === postFilter;
    const mYear = yearFilter === "All Years" || p.year === yearFilter;
    const mShift = shiftFilter === "All Shifts" || p.shift === shiftFilter;
    const mType = typeFilter === "All Types" || p.type === typeFilter;
    const mStatus = statusFilter === "All Status" || p.status === statusFilter;
    const mSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return mExam && mPost && mYear && mShift && mType && mStatus && mSearch;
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
          searchPlaceholder="Search PDFs, exam, post, year..."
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
            <span>PDF Management</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Manage PDFs</span>
          </nav>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main Area */}
            <div className={`space-y-5 ${drawerOpen ? "xl:col-span-8" : "xl:col-span-12"}`}>
              {/* Header */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    📄
                  </div>
                  <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      PDF Management
                    </h1>
                    <p className="text-xs text-slate-500">
                      Upload, manage and organize Previous Year Papers (PYQ) in PDF format.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showToast("Bulk Upload modal opened.")}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                  >
                    📤 Bulk Upload
                  </button>
                  <Link
                    href="/superadmin/pdfs/add"
                    className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
                  >
                    + Upload PDF
                  </Link>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    📄
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total PDF Papers</p>
                    <p className="text-lg font-extrabold text-slate-900">2,365</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    ✓
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Free PDFs</p>
                    <p className="text-lg font-extrabold text-slate-900">1,482</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    👑
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Premium PDFs</p>
                    <p className="text-lg font-extrabold text-slate-900">883</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#ffeaf2] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-600">
                    💾
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-slate-600">Storage Used</p>
                    <p className="text-sm font-extrabold text-slate-900">
                      6.8 GB <span className="text-[10px] font-normal text-slate-500">/ 50 GB</span>
                    </p>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-pink-200">
                      <div className="h-1.5 w-[13%] rounded-full bg-violet-600" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Filter PDFs */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="mb-2.5 text-xs font-bold text-slate-800">⧩ Filter PDFs</div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                  <select
                    value={examFilter}
                    onChange={(e) => setExamFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Categories</option>
                    <option>SSC</option>
                    <option>RRB</option>
                    <option>UPSC</option>
                    <option>Banking</option>
                    <option>State PSC</option>
                  </select>
                  <select
                    value={postFilter}
                    onChange={(e) => setPostFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Posts</option>
                    <option>CGL</option>
                    <option>CHSL</option>
                    <option>NTPC</option>
                    <option>GS</option>
                    <option>Quant</option>
                    <option>Group D</option>
                  </select>
                  <select
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Years</option>
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                  <select
                    value={shiftFilter}
                    onChange={(e) => setShiftFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Shifts</option>
                    <option>Shift-1</option>
                    <option>Shift-2</option>
                    <option>Shift-3</option>
                    <option>All</option>
                  </select>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Types</option>
                    <option>Premium</option>
                    <option>Free</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by PDF title..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-2 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </section>

              {/* PDF Papers Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-800">
                    📄 PDF Papers (2,365)
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Bulk Actions ⌄
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast("Exported PDF list.")}
                      className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      ⤓ Export ⌄
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">
                          <input
                            type="checkbox"
                            checked={
                              filteredPdfs.length > 0 &&
                              selectedIds.length === filteredPdfs.length
                            }
                            onChange={() =>
                              setSelectedIds(
                                selectedIds.length === filteredPdfs.length
                                  ? []
                                  : filteredPdfs.map((p) => p.id)
                              )
                            }
                            className="h-3.5 w-3.5 accent-indigo-600"
                          />
                        </th>
                        <th className="py-2.5 pr-2">#</th>
                        <th className="py-2.5 pr-3">PDF Title</th>
                        <th className="py-2.5 px-2">Exam / Category</th>
                        <th className="py-2.5 px-2">Post</th>
                        <th className="py-2.5 px-2">Year</th>
                        <th className="py-2.5 px-2">Shift</th>
                        <th className="py-2.5 px-2">Type</th>
                        <th className="py-2.5 px-2">Size</th>
                        <th className="py-2.5 px-2">Status</th>
                        <th className="py-2.5 pl-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredPdfs.map((p, idx) => (
                        <tr
                          key={p.id}
                          className={`hover:bg-slate-50/80 ${
                            editingId === p.id ? "bg-indigo-50/40" : ""
                          }`}
                        >
                          <td className="py-2.5 pr-2">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(p.id)}
                              onChange={() =>
                                setSelectedIds((prev) =>
                                  prev.includes(p.id)
                                    ? prev.filter((i) => i !== p.id)
                                    : [...prev, p.id]
                                )
                              }
                              className="h-3.5 w-3.5 accent-indigo-600"
                            />
                          </td>
                          <td className="py-2.5 pr-2 text-slate-500">{idx + 1}</td>
                          <td className="py-2.5 pr-3">
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-600">
                                PDF
                              </span>
                              <span className="font-semibold text-slate-800">{p.title}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-2">
                            <span className="rounded bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-700">
                              {p.exam}
                            </span>
                          </td>
                          <td className="py-2.5 px-2">
                            <span className="rounded bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-700">
                              {p.post}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 font-medium text-slate-700">{p.year}</td>
                          <td className="py-2.5 px-2 text-slate-600">{p.shift}</td>
                          <td className="py-2.5 px-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                p.type === "Premium"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-emerald-100 text-emerald-700"
                              }`}
                            >
                              {p.type === "Premium" ? "👑 Premium" : "★ Free"}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 font-medium text-slate-600">{p.size}</td>
                          <td className="py-2.5 px-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                              ● {p.status}
                            </span>
                          </td>
                          <td className="py-2.5 pl-2 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => loadIntoDrawer(p)}
                                className="text-slate-500 hover:text-indigo-600"
                              >
                                👁
                              </button>
                              <button
                                type="button"
                                onClick={() => loadIntoDrawer(p)}
                                className="text-indigo-600 hover:text-indigo-800"
                              >
                                ✎
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDuplicate(p)}
                                className="text-slate-500 hover:text-indigo-600"
                              >
                                ❐
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(p.id)}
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

                {/* Pagination */}
                <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:flex-row">
                  <span>Showing 1 to {filteredPdfs.length} of 2,365 entries</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      ‹ Prev
                    </button>
                    {[1, 2, 3, 4, 5].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setCurrentPage(p)}
                        className={`rounded-lg px-2.5 py-1 font-semibold ${
                          currentPage === p
                            ? "bg-indigo-600 text-white"
                            : "border border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                    <span className="px-1">...</span>
                    <button
                      type="button"
                      onClick={() => setCurrentPage(296)}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      296
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.min(296, p + 1))}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      Next ›
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Upload / Edit PDF Drawer */}
            {drawerOpen && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>📄</span>
                      <span>Upload / Edit PDF</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded p-1 text-white/80 hover:bg-white/15 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSavePdf} className="space-y-3.5 p-4 text-xs">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        PDF Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">
                          Exam / Category *
                        </label>
                        <select
                          value={formExam}
                          onChange={(e) => setFormExam(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>SSC</option>
                          <option>RRB</option>
                          <option>UPSC</option>
                          <option>Banking</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">Post *</label>
                        <select
                          value={formPost}
                          onChange={(e) => setFormPost(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>CGL</option>
                          <option>CHSL</option>
                          <option>NTPC</option>
                          <option>GS</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">Year *</label>
                        <select
                          value={formYear}
                          onChange={(e) => setFormYear(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>2024</option>
                          <option>2023</option>
                          <option>2022</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">Shift</label>
                        <select
                          value={formShift}
                          onChange={(e) => setFormShift(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>Shift-1</option>
                          <option>Shift-2</option>
                          <option>Shift-3</option>
                          <option>All</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        PDF File <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-600">
                            PDF
                          </span>
                          <div className="truncate">
                            <p className="truncate font-semibold text-slate-800">{formFileName}</p>
                            <p className="text-[10px] text-slate-500">2.4 MB</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => showToast("Previewing PDF")}
                          className="text-slate-500 hover:text-indigo-600"
                        >
                          👁
                        </button>
                      </div>
                    </div>

                    {/* Mini PDF Preview */}
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-800 text-white">
                      <div className="flex items-center justify-between bg-slate-900 px-3 py-1.5 text-[10px]">
                        <span>1 / 28</span>
                        <span>− + ⛶</span>
                      </div>
                      <div className="bg-white p-4 text-center text-slate-800">
                        <p className="text-xs font-extrabold">{formTitle}</p>
                        <span className="mt-1 inline-block rounded bg-red-700 px-2 py-0.5 text-[10px] font-bold text-white">
                          {formShift}
                        </span>
                        <p className="mt-2 text-[10px] font-semibold text-slate-600">
                          General Intelligence &amp; Reasoning
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-semibold text-slate-700">
                        PDF Type <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-2.5 py-2 text-[11px] font-semibold">
                          <input
                            type="radio"
                            name="drawer-pdf-type"
                            checked={formType === "Free"}
                            onChange={() => setFormType("Free")}
                            className="accent-indigo-600"
                          />
                          Free (For All Users)
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/50 px-2.5 py-2 text-[11px] font-semibold text-indigo-800">
                          <input
                            type="radio"
                            name="drawer-pdf-type"
                            checked={formType === "Premium"}
                            onChange={() => setFormType("Premium")}
                            className="accent-indigo-600"
                          />
                          Premium (Paid Users)
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-semibold text-slate-700">Status</span>
                      <button
                        type="button"
                        onClick={() => setFormActive((prev) => !prev)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          formActive
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        ● {formActive ? "Active" : "Inactive"}
                      </button>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105"
                      >
                        💾 Save PDF
                      </button>
                    </div>
                  </form>
                </div>
              </aside>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
