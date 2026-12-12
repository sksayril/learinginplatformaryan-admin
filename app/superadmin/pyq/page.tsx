"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { translateEnToHi, YEARS_2000_TO_2030 } from "@/lib/translate";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface PyqItem {
  id: string;
  questionEn: string;
  questionHi: string;
  exam: string;
  post: string;
  year: string;
  shift: string;
  marks: number;
  negMarks: string;
  status: "Active" | "Inactive";
  optionsEn: string[];
  optionsHi: string[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanationEn: string;
  explanationHi: string;
}

export default function PyqManagementPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [pyqs, setPyqs] = useState<PyqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbCategories, setDbCategories] = useState<{ id: string; name: string }[]>([]);
  const [dbSubCategories, setDbSubCategories] = useState<
    { id: string; name: string; parentCategoryName: string }[]
  >([]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [examFilter, setExamFilter] = useState("All");
  const [postFilter, setPostFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [shiftFilter, setShiftFilter] = useState("All Shifts");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");

  // Right-side Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [langTab, setLangTab] = useState<"en" | "hi">("en");
  const [expLangTab, setExpLangTab] = useState<"en" | "hi">("en");
  const [saving, setSaving] = useState(false);

  // Form fields
  const [formExam, setFormExam] = useState("");
  const [formPost, setFormPost] = useState("");
  const [formYear, setFormYear] = useState("2024");
  const [formShift, setFormShift] = useState("Shift-1");
  const [formQEn, setFormQEn] = useState("");
  const [formQHi, setFormQHi] = useState("");
  const [formOptsEn, setFormOptsEn] = useState(["", "", "", ""]);
  const [formOptsHi, setFormOptsHi] = useState(["", "", "", ""]);
  const [formCorrect, setFormCorrect] = useState<"A" | "B" | "C" | "D">("A");
  const [formMarks, setFormMarks] = useState("1");
  const [formNegMarks, setFormNegMarks] = useState("0.25");
  const [formExpEn, setFormExpEn] = useState("");
  const [formExpHi, setFormExpHi] = useState("");
  const [formActive, setFormActive] = useState(true);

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
      const [pyqRes, catRes, subRes] = await Promise.all([
        fetch("/api/superadmin/pyq"),
        fetch("/api/superadmin/categories"),
        fetch("/api/superadmin/subcategories"),
      ]);
      const pyqData = await pyqRes.json();
      const catData = await catRes.json();
      const subData = await subRes.json();

      if (pyqRes.ok) setPyqs(pyqData.pyqs || []);
      if (catRes.ok) setDbCategories(catData.categories || []);
      if (subRes.ok) setDbSubCategories(subData.subCategories || []);
    } catch {
      toast.error("Failed to load PYQ data.");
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

  const openNewQuestion = () => {
    setEditingId(null);
    const defaultExam = dbCategories[0]?.name || "";
    const matchingSub = dbSubCategories.find((s) => s.parentCategoryName === defaultExam);
    setFormExam(defaultExam);
    setFormPost(matchingSub?.name || "");
    setFormYear("2024");
    setFormShift("Shift-1");
    setFormQEn("");
    setFormQHi("");
    setFormOptsEn(["", "", "", ""]);
    setFormOptsHi(["", "", "", ""]);
    setFormCorrect("A");
    setFormMarks("1");
    setFormNegMarks("0.25");
    setFormExpEn("");
    setFormExpHi("");
    setFormActive(true);
    setDrawerOpen(true);
  };

  const loadQuestionIntoDrawer = (item: PyqItem) => {
    setEditingId(item.id);
    setFormExam(item.exam);
    setFormPost(item.post);
    setFormYear(item.year);
    setFormShift(item.shift);
    setFormQEn(item.questionEn);
    setFormQHi(item.questionHi);
    setFormOptsEn([...(item.optionsEn || ["", "", "", ""])]);
    setFormOptsHi([...(item.optionsHi || ["", "", "", ""])]);
    setFormCorrect(item.correctAnswer);
    setFormMarks(String(item.marks));
    setFormNegMarks((item.negMarks || "-0.25").replace("-", ""));
    setFormExpEn(item.explanationEn || "");
    setFormExpHi(item.explanationHi || "");
    setFormActive(item.status === "Active");
    setDrawerOpen(true);
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQEn.trim()) {
      toast.error("Question (English) is required.");
      return;
    }
    setSaving(true);
    try {
      const method = editingId ? "PUT" : "POST";
      const payload = {
        ...(editingId ? { id: editingId } : {}),
        questionEn: formQEn.trim(),
        questionHi: formQHi.trim(),
        exam: formExam,
        post: formPost,
        year: formYear,
        shift: formShift,
        marks: Number(formMarks) || 1,
        negMarks: `-${formNegMarks || "0.25"}`,
        status: formActive ? "Active" : "Inactive",
        optionsEn: formOptsEn,
        optionsHi: formOptsHi,
        correctAnswer: formCorrect,
        explanationEn: formExpEn,
        explanationHi: formExpHi,
      };

      const res = await fetch("/api/superadmin/pyq", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save PYQ.");
        return;
      }

      if (editingId) {
        setPyqs((prev) => prev.map((q) => (q.id === editingId ? data.pyq : q)));
        toast.success("PYQ Question updated!");
      } else {
        setPyqs((prev) => [data.pyq, ...prev]);
        toast.success("New PYQ Question added!");
      }
      setDrawerOpen(false);
    } catch {
      toast.error("Network error while saving PYQ.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/pyq?id=${id}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error("Failed to delete PYQ.");
        return;
      }
      setPyqs((prev) => prev.filter((q) => q.id !== id));
      if (editingId === id) setDrawerOpen(false);
      toast.success("Question deleted.");
    } catch {
      toast.error("Network error.");
    }
  };

  const filteredPyqs = pyqs.filter((q) => {
    const mExam = examFilter === "All" || q.exam === examFilter;
    const mPost = postFilter === "All" || q.post === postFilter;
    const mYear = yearFilter === "All" || q.year === yearFilter;
    const mShift = shiftFilter === "All Shifts" || q.shift === shiftFilter;
    const mStatus = statusFilter === "All Status" || q.status === statusFilter;
    const mSearch =
      q.questionEn.toLowerCase().includes(search.toLowerCase()) ||
      q.questionHi.toLowerCase().includes(search.toLowerCase());
    return mExam && mPost && mYear && mShift && mStatus && mSearch;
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
          searchPlaceholder="Search PYQ questions, exam, post, year, shift..."
        />

        <main className="flex-1 p-4 sm:p-6">
          {/* Breadcrumb */}
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <span>PYQ Management</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Manage PYQ Questions</span>
          </nav>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main Area */}
            <div className={`space-y-5 ${drawerOpen ? "xl:col-span-8" : "xl:col-span-12"}`}>
              {/* Header */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    📋
                  </div>
                  <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      PYQ Question Management
                    </h1>
                    <p className="text-xs text-slate-500">
                      Add, edit, delete and manage Previous Year Questions (MongoDB)
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href="/superadmin/pyq/add"
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                  >
                    + Full Page Add
                  </Link>
                  <button
                    type="button"
                    onClick={openNewQuestion}
                    className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
                  >
                    + Add PYQ Question
                  </button>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-3 rounded-2xl bg-[#eaf2ff] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    ❓
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total PYQ Questions</p>
                    <p className="text-lg font-extrabold text-slate-900">{pyqs.length}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#f1ebff] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600">
                    📚
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Exams</p>
                    <p className="text-lg font-extrabold text-slate-900">{dbCategories.length}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    🗂️
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Sub Categories</p>
                    <p className="text-lg font-extrabold text-slate-900">{dbSubCategories.length}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    ✓
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Active PYQs</p>
                    <p className="text-lg font-extrabold text-slate-900">
                      {pyqs.filter((q) => q.status === "Active").length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Filter Questions */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="mb-2.5 text-xs font-bold text-slate-800">
                  ⧩ Filter Questions
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                  <select
                    value={examFilter}
                    onChange={(e) => setExamFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option value="All">All Exams</option>
                    {dbCategories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={postFilter}
                    onChange={(e) => setPostFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option value="All">All Posts</option>
                    {dbSubCategories.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option value="All">All Years</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                  </select>
                  <select
                    value={shiftFilter}
                    onChange={(e) => setShiftFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Shifts</option>
                    <option>Shift-1</option>
                    <option>Shift-2</option>
                    <option>Shift-3</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search question..."
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </section>

              {/* PYQ Questions Table */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-800">
                    📄 PYQ Questions ({filteredPyqs.length})
                  </h2>
                </div>

                {loading ? (
                  <div className="py-10 text-center text-xs text-slate-500">
                    Loading PYQs from MongoDB...
                  </div>
                ) : filteredPyqs.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-500">
                    No PYQ questions found. Click &quot;+ Add PYQ Question&quot; to create one.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[740px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                          <th className="py-2.5 pr-2">
                            <input
                              type="checkbox"
                              checked={
                                filteredPyqs.length > 0 &&
                                selectedIds.length === filteredPyqs.length
                              }
                              onChange={() =>
                                setSelectedIds(
                                  selectedIds.length === filteredPyqs.length
                                    ? []
                                    : filteredPyqs.map((q) => q.id)
                                )
                              }
                              className="h-3.5 w-3.5 accent-indigo-600"
                            />
                          </th>
                          <th className="py-2.5 pr-2">#</th>
                          <th className="py-2.5 pr-3">Question (English)</th>
                          <th className="py-2.5 px-2">Exam</th>
                          <th className="py-2.5 px-2">Post</th>
                          <th className="py-2.5 px-2">Year</th>
                          <th className="py-2.5 px-2">Shift</th>
                          <th className="py-2.5 px-2 text-center">Marks</th>
                          <th className="py-2.5 px-2 text-center">Status</th>
                          <th className="py-2.5 pl-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredPyqs.map((q, idx) => (
                          <tr
                            key={q.id}
                            className={`hover:bg-slate-50/80 ${
                              editingId === q.id ? "bg-indigo-50/40" : ""
                            }`}
                          >
                            <td className="py-2.5 pr-2">
                              <input
                                type="checkbox"
                                checked={selectedIds.includes(q.id)}
                                onChange={() =>
                                  setSelectedIds((prev) =>
                                    prev.includes(q.id)
                                      ? prev.filter((i) => i !== q.id)
                                      : [...prev, q.id]
                                  )
                                }
                                className="h-3.5 w-3.5 accent-indigo-600"
                              />
                            </td>
                            <td className="py-2.5 pr-2 text-slate-500">{idx + 1}</td>
                            <td className="py-2.5 pr-3">
                              <div className="font-semibold text-slate-800">{q.questionEn}</div>
                              <div className="text-[11px] text-slate-500">{q.questionHi}</div>
                            </td>
                            <td className="py-2.5 px-2">
                              <span className="rounded bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-700">
                                {q.exam}
                              </span>
                            </td>
                            <td className="py-2.5 px-2">
                              <span className="rounded bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-700">
                                {q.post}
                              </span>
                            </td>
                            <td className="py-2.5 px-2 font-medium text-slate-700">{q.year}</td>
                            <td className="py-2.5 px-2">
                              <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                                {q.shift}
                              </span>
                            </td>
                            <td className="py-2.5 px-2 text-center font-semibold">{q.marks}</td>
                            <td className="py-2.5 px-2 text-center">
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                                ● {q.status}
                              </span>
                            </td>
                            <td className="py-2.5 pl-2 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => loadQuestionIntoDrawer(q)}
                                  className="text-indigo-600 hover:text-indigo-800"
                                >
                                  ✎
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(q.id)}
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

            {/* Right Add / Edit PYQ Question Drawer */}
            {drawerOpen && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>📝</span>
                      <span>{editingId ? "Edit PYQ Question" : "Add PYQ Question"}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="rounded p-1 text-white/80 hover:bg-white/15 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSaveQuestion} className="space-y-3.5 p-4 text-xs">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">
                          Exam / Category *
                        </label>
                        <select
                          value={formExam}
                          onChange={(e) => {
                            const nextExam = e.target.value;
                            setFormExam(nextExam);
                            const matching = dbSubCategories.filter(
                              (s) => s.parentCategoryName === nextExam
                            );
                            setFormPost(matching[0]?.name || "");
                          }}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          {dbCategories.length === 0 ? (
                            <option value="">No categories</option>
                          ) : (
                            dbCategories.map((c) => (
                              <option key={c.id} value={c.name}>
                                {c.name}
                              </option>
                            ))
                          )}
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
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">Year *</label>
                        <select
                          value={formYear}
                          onChange={(e) => setFormYear(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          {YEARS_2000_TO_2030.map((y) => (
                            <option key={y} value={y}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">Shift *</label>
                        <select
                          value={formShift}
                          onChange={(e) => setFormShift(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>Shift-1</option>
                          <option>Shift-2</option>
                          <option>Shift-3</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
                      <button
                        type="button"
                        onClick={() => setLangTab("en")}
                        className={`rounded-lg py-1.5 text-xs font-semibold ${
                          langTab === "en" ? "bg-white text-indigo-700 shadow-2xs" : "text-slate-500"
                        }`}
                      >
                        A English
                      </button>
                      <button
                        type="button"
                        onClick={() => setLangTab("hi")}
                        className={`rounded-lg py-1.5 text-xs font-semibold ${
                          langTab === "hi" ? "bg-white text-indigo-700 shadow-2xs" : "text-slate-500"
                        }`}
                      >
                        हि Hindi
                      </button>
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        {langTab === "en" ? "Question (English) *" : "प्रश्न (Hindi) *"}
                      </label>
                      <textarea
                        rows={2}
                        value={langTab === "en" ? formQEn : formQHi}
                        onChange={(e) =>
                          langTab === "en" ? setFormQEn(e.target.value) : setFormQHi(e.target.value)
                        }
                        onBlur={async (e) => {
                          if (langTab === "en" && e.target.value.trim() && !formQHi.trim()) {
                            const hi = await translateEnToHi(e.target.value);
                            if (hi) setFormQHi(hi);
                          }
                        }}
                        className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block font-semibold text-slate-700">
                        {langTab === "en" ? "Options (English) *" : "विकल्प (Hindi) *"}
                      </label>
                      {(["A", "B", "C", "D"] as const).map((lbl, idx) => (
                        <div key={lbl} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="pyq-correct"
                            checked={formCorrect === lbl}
                            onChange={() => setFormCorrect(lbl)}
                            className="h-4 w-4 accent-indigo-600"
                          />
                          <span className="w-4 font-bold text-slate-600">{lbl}</span>
                          <input
                            type="text"
                            value={langTab === "en" ? formOptsEn[idx] : formOptsHi[idx]}
                            onChange={(e) => {
                              if (langTab === "en") {
                                const next = [...formOptsEn];
                                next[idx] = e.target.value;
                                setFormOptsEn(next);
                              } else {
                                const next = [...formOptsHi];
                                next[idx] = e.target.value;
                                setFormOptsHi(next);
                              }
                            }}
                            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 outline-none focus:border-indigo-500"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                          Correct Answer *
                        </label>
                        <select
                          value={formCorrect}
                          onChange={(e) =>
                            setFormCorrect(e.target.value as "A" | "B" | "C" | "D")
                          }
                          className="w-full rounded-lg border border-slate-200 px-2 py-1.5 outline-none focus:border-indigo-500"
                        >
                          <option value="A">A</option>
                          <option value="B">B</option>
                          <option value="C">C</option>
                          <option value="D">D</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                          Marks *
                        </label>
                        <input
                          type="text"
                          value={formMarks}
                          onChange={(e) => setFormMarks(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 px-2 py-1.5 outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                          Negative Marks
                        </label>
                        <input
                          type="text"
                          value={formNegMarks}
                          onChange={(e) => setFormNegMarks(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 px-2 py-1.5 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Explanation (Optional)
                      </label>
                      <div className="mb-1.5 flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setExpLangTab("en")}
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            expLangTab === "en"
                              ? "bg-indigo-100 text-indigo-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          English
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpLangTab("hi")}
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            expLangTab === "hi"
                              ? "bg-indigo-100 text-indigo-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          हि Hindi
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={expLangTab === "en" ? formExpEn : formExpHi}
                        onChange={(e) =>
                          expLangTab === "en"
                            ? setFormExpEn(e.target.value)
                            : setFormExpHi(e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <label className="flex items-center gap-2 font-semibold text-slate-700">
                        <input
                          type="checkbox"
                          checked={formActive}
                          onChange={(e) => setFormActive(e.target.checked)}
                          className="h-4 w-4 accent-indigo-600"
                        />
                        Active
                      </label>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDrawerOpen(false)}
                          className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={saving}
                          className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                        >
                          💾 {saving ? "Saving..." : "Save Question"}
                        </button>
                      </div>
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
