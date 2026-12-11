"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

export default function AddPdfPaperPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [dbCategories, setDbCategories] = useState<{ id: string; name: string }[]>([]);
  const [dbSubCategories, setDbSubCategories] = useState<
    { id: string; name: string; parentCategoryName: string }[]
  >([]);

  const [title, setTitle] = useState("");
  const [exam, setExam] = useState("");
  const [post, setPost] = useState("");
  const [year, setYear] = useState("2024");
  const [shift, setShift] = useState("Shift-1");
  const [pdfType, setPdfType] = useState<"Free" | "Premium">("Premium");

  const [activeVisible, setActiveVisible] = useState(true);
  const [showInPyq, setShowInPyq] = useState(true);
  const [showInStudy, setShowInStudy] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const [selectedFileName, setSelectedFileName] = useState("");
  const [selectedFileSize, setSelectedFileSize] = useState("");
  const [uploadedFileUrl, setUploadedFileUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [addAnother, setAddAnother] = useState(true);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }

    Promise.all([
      fetch("/api/superadmin/categories").then((r) => r.json()),
      fetch("/api/superadmin/subcategories").then((r) => r.json()),
    ])
      .then(([catData, subData]) => {
        const cats = catData.categories || [];
        const subs = subData.subCategories || [];
        setDbCategories(cats);
        setDbSubCategories(subs);
        if (cats.length > 0) {
          setExam(cats[0].name);
          const matching = subs.filter(
            (s: { parentCategoryName: string }) => s.parentCategoryName === cats[0].name
          );
          setPost(matching[0]?.name || "");
        }
      })
      .catch(() => toast.error("Failed to load categories."));
  }, [router]);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleFileUpload = async (file: File) => {
    const maxBytes = 1024 * 1024 * 1024; // 1 GB
    if (file.size > maxBytes) {
      toast.error("File size exceeds 1 GB limit.");
      return;
    }

    setUploading(true);
    try {
      const presignRes = await fetch("/api/upload/presign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type || "application/pdf",
          fileSize: file.size,
          folder: "pdfs",
        }),
      });
      const presignData = await presignRes.json();
      if (!presignRes.ok) {
        toast.error(presignData.error || "Failed to prepare upload.");
        return;
      }

      const uploadRes = await fetch(presignData.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type || "application/pdf" },
        body: file,
      });

      if (!uploadRes.ok) {
        toast.error("Failed to upload PDF to AWS S3.");
        return;
      }

      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      setSelectedFileName(file.name);
      setSelectedFileSize(`${sizeMb} MB`);
      setUploadedFileUrl(presignData.fileUrl);
      toast.success("PDF uploaded to AWS S3!");
    } catch {
      toast.error("Network error during S3 upload.");
    } finally {
      setUploading(false);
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("PDF Title is required.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/superadmin/pdfs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          exam,
          post,
          year,
          shift,
          type: pdfType,
          size: selectedFileSize || "0 MB",
          fileName: selectedFileName,
          fileUrl: uploadedFileUrl,
          status: activeVisible ? "Active" : "Inactive",
          showInPyq,
          showInStudy,
          tags,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save PDF.");
        return;
      }
      toast.success(`Saved PDF Paper "${title}" to MongoDB!`);
      if (addAnother) {
        setTitle("");
        setSelectedFileName("");
        setSelectedFileSize("");
        setUploadedFileUrl("");
      } else {
        router.push("/superadmin/pdfs");
      }
    } catch {
      toast.error("Network error while saving PDF.");
    } finally {
      setSaving(false);
    }
  };

  const filteredPosts = dbSubCategories.filter((s) => s.parentCategoryName === exam);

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
                Upload PDFs up to 1 GB directly to AWS S3 and save metadata to MongoDB.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left 7 Columns */}
            <div className="space-y-5 xl:col-span-7">
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 text-xs shadow-xs">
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
                        onChange={(e) => {
                          const nextExam = e.target.value;
                          setExam(nextExam);
                          const matching = dbSubCategories.filter(
                            (s) => s.parentCategoryName === nextExam
                          );
                          setPost(matching[0]?.name || "");
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-violet-500"
                      >
                        {dbCategories.length === 0 ? (
                          <option value="">No categories in DB</option>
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
                      <label className="mb-1 block font-semibold text-slate-700">
                        Post / Sub Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={post}
                        onChange={(e) => setPost(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-violet-500"
                      >
                        {filteredPosts.length === 0 ? (
                          <option value="">No sub-categories</option>
                        ) : (
                          filteredPosts.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))
                        )}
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
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 text-xs shadow-xs">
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
                        Active <span className="font-normal text-slate-500">(Visible to Users)</span>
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
                    placeholder="Add tags (press Enter)"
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
                  <span>Upload PDF (Up to 1 GB)</span>
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/30 p-6 text-center transition hover:bg-indigo-50/60">
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-xl text-indigo-600">
                    ☁️
                  </div>
                  <p className="text-xs font-bold text-slate-800">
                    {uploading ? "Uploading to AWS S3..." : "Drag & drop PDF here or click to upload"}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Supported format: PDF | Max size: 1 GB
                  </p>
                  <span className="mt-3 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm">
                    📤 {uploading ? "Uploading..." : "Choose PDF File"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    disabled={uploading}
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file);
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
                  {selectedFileName && (
                    <span className="truncate rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      ✓ {selectedFileName} ({selectedFileSize})
                    </span>
                  )}
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-800 text-white">
                  <div className="bg-white p-6 text-center text-slate-800">
                    <div className="text-2xl">🏛️</div>
                    <h3 className="mt-2 text-base font-extrabold">
                      {title || `${exam || "Exam"} ${post || ""} ${year} Question Paper`}
                    </h3>
                    <span className="mt-1.5 inline-block rounded bg-red-700 px-3 py-0.5 text-xs font-bold text-white">
                      {shift}
                    </span>
                    {uploadedFileUrl && (
                      <p className="mt-3">
                        <a
                          href={uploadedFileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-semibold text-indigo-600 underline"
                        >
                          Open Uploaded PDF ↗
                        </a>
                      </p>
                    )}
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
                  disabled={saving || uploading}
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105 disabled:opacity-60"
                >
                  💾 {saving ? "Saving..." : "Save PDF Paper"}
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
