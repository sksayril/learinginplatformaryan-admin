"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

export default function AddPdfPaperPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [title, setTitle] = useState("");
  const [exam, setExam] = useState("SSC");
  const [post, setPost] = useState("CGL");
  const [year, setYear] = useState("2024");
  const [shift, setShift] = useState("Shift-1");
  const [pdfType, setPdfType] = useState<"Free" | "Premium">("Premium");

  const [activeVisible, setActiveVisible] = useState(true);
  const [showInPyq, setShowInPyq] = useState(true);
  const [showInStudy, setShowInStudy] = useState(false);
  const [tags, setTags] = useState<string[]>(["SSC", "CGL", "2024", "Shift-1"]);
  const [tagInput, setTagInput] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("SSC_CGL_2024_Shift1.pdf (2.4 MB)");
  const [addAnother, setAddAnother] = useState(true);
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

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags((prev) => [...prev, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToast(`Saved PDF Paper "${title || `${exam} ${post} ${year} ${shift}`}"!`);
    setTimeout(() => setToast(null), 3500);
    if (addAnother) {
      setTitle("");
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
          searchPlaceholder="Search PDFs, exams, posts..."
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
            <Link href="/superadmin/pdfs" className="hover:text-indigo-600">
              PDF Management
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-800">Add PDF Paper</span>
          </nav>

          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xs font-extrabold text-violet-600">
              PDF
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Add PDF Paper
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Upload a new question paper (PYQ) with exam details, year, shift and access type.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left 7 Columns */}
            <div className="space-y-5 xl:col-span-7">
              {/* PDF Details */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs text-xs">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-indigo-600">📄</span>
                  <span>PDF Details</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      PDF Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. SSC CGL 2024 Shift-1 Question Paper"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs outline-none focus:border-violet-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Exam / Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={exam}
                        onChange={(e) => setExam(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-violet-500"
                      >
                        <option>SSC</option>
                        <option>RRB</option>
                        <option>UPSC</option>
                        <option>Banking</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Post <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={post}
                        onChange={(e) => setPost(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-violet-500"
                      >
                        <option>CGL</option>
                        <option>CHSL</option>
                        <option>MTS</option>
                        <option>NTPC</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Year <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-violet-500"
                      >
                        <option>2024</option>
                        <option>2023</option>
                        <option>2022</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Shift <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={shift}
                        onChange={(e) => setShift(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-violet-500"
                      >
                        <option>Shift-1</option>
                        <option>Shift-2</option>
                        <option>Shift-3</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-semibold text-slate-700">
                      PDF Type <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 font-semibold ${
                          pdfType === "Free"
                            ? "border-violet-300 bg-violet-50/70 text-violet-800"
                            : "border-slate-200 text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="add-pdf-type"
                          checked={pdfType === "Free"}
                          onChange={() => setPdfType("Free")}
                          className="accent-violet-600"
                        />
                        Free (For All Users)
                      </label>
                      <label
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 font-semibold ${
                          pdfType === "Premium"
                            ? "border-violet-300 bg-violet-50/70 text-violet-800"
                            : "border-slate-200 text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="add-pdf-type"
                          checked={pdfType === "Premium"}
                          onChange={() => setPdfType("Premium")}
                          className="accent-violet-600"
                        />
                        Premium (Paid Users)
                      </label>
                    </div>
                  </div>
                </div>
              </section>

              {/* Additional Settings */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs text-xs">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-violet-600">⚙️</span>
                  <span>Additional Settings</span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 font-semibold text-slate-700">Status</p>
                    <label className="flex cursor-pointer items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveVisible((v) => !v)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          activeVisible ? "bg-violet-600" : "bg-slate-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                            activeVisible ? "translate-x-4.5" : "translate-x-1"
                          }`}
                        />
                      </button>
                      <span className="font-semibold text-slate-800">
                        Active{" "}
                        <span className="font-normal text-slate-500">(Visible to Users)</span>
                      </span>
                    </label>
                  </div>

                  <div>
                    <p className="mb-2 font-semibold text-slate-700">Show in Section</p>
                    <div className="flex items-center gap-4">
                      <label className="flex cursor-pointer items-center gap-1.5 font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={showInPyq}
                          onChange={(e) => setShowInPyq(e.target.checked)}
                          className="h-4 w-4 accent-violet-600"
                        />
                        PYQ PDF
                      </label>
                      <label className="flex cursor-pointer items-center gap-1.5 font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={showInStudy}
                          onChange={(e) => setShowInStudy(e.target.checked)}
                          className="h-4 w-4 accent-violet-600"
                        />
                        Study Material
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block font-semibold text-slate-700">
                    🏷️ Tags <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder="Add tags (press Enter, e.g. SSC, CGL, 2024)"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 outline-none focus:border-violet-500"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-violet-100 px-2.5 py-1 text-[11px] font-semibold text-violet-700"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                          className="hover:text-violet-950"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Right 5 Columns */}
            <div className="space-y-5 xl:col-span-5">
              {/* Upload PDF */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-indigo-600">📤</span>
                  <span>Upload PDF</span>
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/30 p-6 text-center transition hover:bg-indigo-50/60">
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-xl text-indigo-600">
                    ☁️
                  </div>
                  <p className="text-xs font-bold text-slate-800">
                    Drag &amp; drop PDF here or click to upload
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Supported format: PDF | Max size: 50 MB
                  </p>
                  <span className="mt-3 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm">
                    📤 Choose PDF File
                  </span>
                  <input
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFileName(`${file.name} (${(file.size / (1024 * 1024)).toFixed(1)} MB)`);
                      }
                    }}
                  />
                </label>
              </section>

              {/* PDF Preview */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <span className="text-indigo-600">📄</span>
                    <span>PDF Preview</span>
                  </div>
                  <span className="truncate rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                    ✓ {selectedFileName}
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-800 text-white">
                  <div className="flex items-center justify-between bg-slate-900 px-3 py-2 text-[11px]">
                    <span>☰ &nbsp; 1 / 28</span>
                    <span>− + 100% ⌄ ⛶</span>
                  </div>
                  <div className="bg-white p-6 text-center text-slate-800">
                    <div className="text-2xl">🏛️</div>
                    <h3 className="mt-2 text-base font-extrabold">
                      {title || `${exam} ${post} ${year} Question Paper`}
                    </h3>
                    <span className="mt-1.5 inline-block rounded bg-red-700 px-3 py-0.5 text-xs font-bold text-white">
                      {shift}
                    </span>
                    <p className="mt-3 text-xs font-semibold text-slate-600">
                      General Intelligence &amp; Reasoning
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center xl:col-span-12">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={addAnother}
                  onChange={(e) => setAddAnother(e.target.checked)}
                  className="h-4 w-4 rounded accent-violet-600"
                />
                Add Another PDF Paper
              </label>

              <div className="flex items-center gap-3">
                <Link
                  href="/superadmin/pdfs"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105"
                >
                  💾 Save PDF Paper
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
