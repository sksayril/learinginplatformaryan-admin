"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface PdfRow {
  id: string;
  title: string;
  exam: string;
  post: string;
  year: string;
  shift: string;
  type: "Premium" | "Free";
  size: string;
  status: "Active" | "Inactive";
  fileName: string;
  fileUrl: string;
}

export default function PdfManagementPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [pdfs, setPdfs] = useState<PdfRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbCategories, setDbCategories] = useState<{ id: string; name: string }[]>([]);
  const [dbSubCategories, setDbSubCategories] = useState<
    { id: string; name: string; parentCategoryName: string }[]
  >([]);

  const [examFilter, setExamFilter] = useState("All Categories");
  const [postFilter, setPostFilter] = useState("All Posts");
  const [yearFilter, setYearFilter] = useState("All Years");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");

  // Right Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formExam, setFormExam] = useState("");
  const [formPost, setFormPost] = useState("");
  const [formYear, setFormYear] = useState("2024");
  const [formShift, setFormShift] = useState("Shift-1");
  const [formType, setFormType] = useState<"Free" | "Premium">("Premium");
  const [formActive, setFormActive] = useState(true);
  const [formFileName, setFormFileName] = useState("");
  const [formFileUrl, setFormFileUrl] = useState("");
  const [formSize, setFormSize] = useState("");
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
      const [pdfRes, catRes, subRes] = await Promise.all([
        fetch("/api/superadmin/pdfs"),
        fetch("/api/superadmin/categories"),
        fetch("/api/superadmin/subcategories"),
      ]);
      const pdfData = await pdfRes.json();
      const catData = await catRes.json();
      const subData = await subRes.json();

      if (pdfRes.ok) setPdfs(pdfData.pdfs || []);
      if (catRes.ok) setDbCategories(catData.categories || []);
      if (subRes.ok) setDbSubCategories(subData.subCategories || []);
    } catch {
      toast.error("Failed to load PDFs.");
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
    setFormFileUrl(pdf.fileUrl);
    setFormSize(pdf.size);
    setDrawerOpen(true);
  };

  const handleSavePdf = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !editingId) return;
    setSaving(true);
    try {
      const res = await fetch("/api/superadmin/pdfs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          title: formTitle.trim(),
          exam: formExam,
          post: formPost,
          year: formYear,
          shift: formShift,
          type: formType,
          status: formActive ? "Active" : "Inactive",
          fileName: formFileName,
          fileUrl: formFileUrl,
          size: formSize,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update PDF.");
        return;
      }
      setPdfs((prev) => prev.map((p) => (p.id === editingId ? data.pdf : p)));
      toast.success("PDF updated in MongoDB!");
      setDrawerOpen(false);
    } catch {
      toast.error("Network error.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/pdfs?id=${id}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error("Failed to delete PDF.");
        return;
      }
      setPdfs((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) setDrawerOpen(false);
      toast.success("PDF deleted.");
    } catch {
      toast.error("Network error.");
    }
  };

  const filteredPdfs = pdfs.filter((p) => {
    const mExam = examFilter === "All Categories" || p.exam === examFilter;
    const mPost = postFilter === "All Posts" || p.post === postFilter;
    const mYear = yearFilter === "All Years" || p.year === yearFilter;
    const mType = typeFilter === "All Types" || p.type === typeFilter;
    const mStatus = statusFilter === "All Status" || p.status === statusFilter;
    const mSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return mExam && mPost && mYear && mType && mStatus && mSearch;
  });

  const freeCount = pdfs.filter((p) => p.type === "Free").length;
  const premiumCount = pdfs.filter((p) => p.type === "Premium").length;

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
                      Upload (up to 1 GB to AWS S3) and manage PDF papers in MongoDB.
                    </p>
                  </div>
                </div>

                <Link
                  href="/superadmin/pdfs/add"
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
                >
                  + Upload PDF
                </Link>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    📄
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total PDF Papers</p>
                    <p className="text-lg font-extrabold text-slate-900">{pdfs.length}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    ✓
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Free PDFs</p>
                    <p className="text-lg font-extrabold text-slate-900">{freeCount}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    👑
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Premium PDFs</p>
                    <p className="text-lg font-extrabold text-slate-900">{premiumCount}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#ffeaf2] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-600">
                    ☁️
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Max Upload</p>
                    <p className="text-lg font-extrabold text-slate-900">1 GB</p>
                  </div>
                </div>
              </div>

              {/* Filter PDFs */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="mb-2.5 text-xs font-bold text-slate-800">⧩ Filter PDFs</div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                  <select
                    value={examFilter}
                    onChange={(e) => setExamFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Categories</option>
                    {dbCategories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={postFilter}
                    onChange={(e) => setPostFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Posts</option>
                    {dbSubCategories.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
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
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-800">
                    📄 PDF Papers ({filteredPdfs.length})
                  </h2>
                </div>

                {loading ? (
                  <div className="py-10 text-center text-xs text-slate-500">
                    Loading PDFs from MongoDB...
                  </div>
                ) : filteredPdfs.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-500">
                    No PDFs found. Click &quot;+ Upload PDF&quot; to add one.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[740px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                          <th className="py-2.5 pr-2">#</th>
                          <th className="py-2.5 pr-3">PDF Title</th>
                          <th className="py-2.5 px-2">Exam / Category</th>
                          <th className="py-2.5 px-2">Post</th>
                          <th className="py-2.5 px-2">Year</th>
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
                                {p.fileUrl && (
                                  <a
                                    href={p.fileUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-slate-500 hover:text-indigo-600"
                                  >
                                    👁
                                  </a>
                                )}
                                <button
                                  type="button"
                                  onClick={() => loadIntoDrawer(p)}
                                  className="text-indigo-600 hover:text-indigo-800"
                                >
                                  ✎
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
                )}
              </section>
            </div>

            {/* Right Edit PDF Drawer */}
            {drawerOpen && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>📄</span>
                      <span>Edit PDF</span>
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
                          {dbCategories.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">Post *</label>
                        <select
                          value={formPost}
                          onChange={(e) => setFormPost(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          {dbSubCategories
                            .filter((s) => s.parentCategoryName === formExam)
                            .map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name}
                              </option>
                            ))}
                        </select>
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
                        disabled={saving}
                        className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                      >
                        💾 {saving ? "Saving..." : "Save PDF"}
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
