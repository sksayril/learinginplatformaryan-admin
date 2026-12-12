"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { translateEnToHi, YEARS_2000_TO_2030 } from "@/lib/translate";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

function ToggleSwitch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
        checked ? "bg-violet-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-4.5" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function AddPyqQuestionPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [dbCategories, setDbCategories] = useState<{ id: string; name: string }[]>([]);
  const [dbSubCategories, setDbSubCategories] = useState<
    { id: string; name: string; parentCategoryName: string }[]
  >([]);

  // Question Details
  const [exam, setExam] = useState("");
  const [post, setPost] = useState("");
  const [year, setYear] = useState("2024");
  const [shift, setShift] = useState("Shift-1");

  // Question
  const [questionEn, setQuestionEn] = useState("");
  const [questionHi, setQuestionHi] = useState("");

  // Options
  const [optionsEn, setOptionsEn] = useState(["", "", "", ""]);
  const [optionsHi, setOptionsHi] = useState(["", "", "", ""]);

  // Correct Answer & Explanation
  const [correctAnswer, setCorrectAnswer] = useState<"A" | "B" | "C" | "D">("A");
  const [explanationEn, setExplanationEn] = useState("");
  const [explanationHi, setExplanationHi] = useState("");

  // Question Settings
  const [marks, setMarks] = useState("1.00");
  const [negativeMarks, setNegativeMarks] = useState("0.25");
  const [activeVisible, setActiveVisible] = useState(true);
  const [addToBank, setAddToBank] = useState(true);
  const [addAnother, setAddAnother] = useState(true);
  const [saving, setSaving] = useState(false);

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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionEn.trim()) {
      toast.error("Question (English) is required.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/superadmin/pyq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionEn: questionEn.trim(),
          questionHi: questionHi.trim(),
          exam,
          post,
          year,
          shift,
          optionsEn,
          optionsHi,
          correctAnswer,
          marks: Number(marks) || 1,
          negMarks: `-${negativeMarks || "0.25"}`,
          explanationEn,
          explanationHi,
          status: activeVisible ? "Active" : "Inactive",
          addToBank,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save PYQ.");
        return;
      }
      toast.success(`Saved PYQ question for ${exam} ${post} (${year} - ${shift})!`);

      if (addAnother) {
        setQuestionEn("");
        setQuestionHi("");
        setOptionsEn(["", "", "", ""]);
        setOptionsHi(["", "", "", ""]);
        setExplanationEn("");
        setExplanationHi("");
      } else {
        router.push("/superadmin/pyq");
      }
    } catch {
      toast.error("Network error while saving PYQ.");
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
          searchPlaceholder="Search questions, exams, posts, years..."
        />

        <main className="flex-1 space-y-5 p-4 sm:p-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <Link href="/superadmin/pyq" className="hover:text-indigo-600">
              PYQ Management
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-800">Add PYQ Question</span>
          </nav>

          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-lg font-bold text-violet-600">
              ?
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Add PYQ Question
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Add a new Previous Year Question (PYQ) to MongoDB with bilingual support.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left 8 Columns */}
            <div className="space-y-4 xl:col-span-8">
              {/* Question Details */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3.5 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-indigo-600">📄</span>
                  <span>Question Details</span>
                </div>

                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-4">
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
                      {YEARS_2000_TO_2030.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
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
              </section>

              {/* Question (Required) */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-violet-600">❓</span>
                  <span>
                    Question <span className="font-normal text-slate-500">(Required)</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 text-xs md:grid-cols-2">
                  <div>
                    <span className="mb-1.5 inline-block rounded-md bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                      A English
                    </span>
                    <textarea
                      rows={2}
                      required
                      value={questionEn}
                      onChange={(e) => setQuestionEn(e.target.value)}
                      onBlur={async (e) => {
                        if (e.target.value.trim() && !questionHi.trim()) {
                          const hi = await translateEnToHi(e.target.value);
                          if (hi) setQuestionHi(hi);
                        }
                      }}
                      placeholder="Enter question in English (auto-translates to Hindi)..."
                      className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-violet-500"
                    />
                  </div>
                  <div>
                    <span className="mb-1.5 inline-block rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      हि Hindi
                    </span>
                    <textarea
                      rows={2}
                      value={questionHi}
                      onChange={(e) => setQuestionHi(e.target.value)}
                      placeholder="हिंदी में प्रश्न दर्ज करें..."
                      className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-violet-500"
                    />
                  </div>
                </div>
              </section>

              {/* Options (4 Required) */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-indigo-600">☰</span>
                  <span>
                    Options <span className="font-normal text-slate-500">(4 Required)</span>
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {(["A", "B", "C", "D"] as const).map((lbl, idx) => (
                    <div
                      key={lbl}
                      className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:items-center"
                    >
                      <div className="flex items-center gap-2 sm:col-span-6">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 font-bold text-indigo-700">
                          {lbl}
                        </span>
                        <input
                          type="text"
                          required
                          value={optionsEn[idx]}
                          onChange={(e) => {
                            const next = [...optionsEn];
                            next[idx] = e.target.value;
                            setOptionsEn(next);
                          }}
                          onBlur={async (e) => {
                            if (e.target.value.trim() && !optionsHi[idx]?.trim()) {
                              const hi = await translateEnToHi(e.target.value);
                              if (hi) {
                                setOptionsHi((prev) => {
                                  const next = [...prev];
                                  next[idx] = hi;
                                  return next;
                                });
                              }
                            }
                          }}
                          placeholder={`Option ${lbl} (English)`}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-violet-500"
                        />
                      </div>
                      <div className="sm:col-span-6">
                        <input
                          type="text"
                          value={optionsHi[idx]}
                          onChange={(e) => {
                            const next = [...optionsHi];
                            next[idx] = e.target.value;
                            setOptionsHi(next);
                          }}
                          placeholder={`विकल्प ${lbl} (Hindi)`}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-violet-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Correct Answer & Explanation */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <section className="rounded-2xl border border-slate-200/80 bg-white p-5 text-xs shadow-xs md:col-span-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <span className="text-violet-600">☑</span>
                    <span>
                      Correct Answer <span className="text-red-500">*</span>
                    </span>
                  </div>
                  <select
                    value={correctAnswer}
                    onChange={(e) =>
                      setCorrectAnswer(e.target.value as "A" | "B" | "C" | "D")
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-semibold text-slate-800 outline-none focus:border-violet-500"
                  >
                    {(["A", "B", "C", "D"] as const).map((lbl, idx) => (
                      <option key={lbl} value={lbl}>
                        {lbl}. {optionsEn[idx] || `Option ${lbl}`}
                        {optionsHi[idx] ? ` / ${optionsHi[idx]}` : ""}
                      </option>
                    ))}
                  </select>
                </section>

                <section className="rounded-2xl border border-slate-200/80 bg-white p-5 text-xs shadow-xs md:col-span-8">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <span className="text-indigo-600">📖</span>
                    <span>
                      Explanation <span className="font-normal text-slate-500">(Optional)</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <span className="mb-1.5 inline-block rounded-md bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                        A English
                      </span>
                      <textarea
                        rows={2}
                        value={explanationEn}
                        onChange={(e) => setExplanationEn(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-violet-500"
                      />
                    </div>
                    <div>
                      <span className="mb-1.5 inline-block rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        हि Hindi
                      </span>
                      <textarea
                        rows={2}
                        value={explanationHi}
                        onChange={(e) => setExplanationHi(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 p-2.5 outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>
                </section>
              </div>
            </div>

            {/* Right 4 Columns */}
            <div className="space-y-4 xl:col-span-4">
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 text-xs shadow-xs">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-violet-600">⚙️</span>
                  <span>Question Settings</span>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Marks <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-violet-500"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Negative Marks <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={negativeMarks}
                        onChange={(e) => setNegativeMarks(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="font-bold text-slate-800">
                      Active <span className="font-normal text-slate-500">(Visible to Users)</span>
                    </span>
                    <ToggleSwitch checked={activeVisible} onChange={setActiveVisible} />
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="font-bold text-slate-800">Add to Question Bank</span>
                    <ToggleSwitch checked={addToBank} onChange={setAddToBank} />
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-indigo-200/80 bg-[#f4f2ff] p-5 text-xs">
                <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="text-indigo-600">ⓘ</span>
                  <span>Note</span>
                </div>
                <ul className="list-disc space-y-1.5 pl-4 text-slate-700">
                  <li>Add question in both English and Hindi.</li>
                  <li>All 4 options are required.</li>
                  <li>Select the correct answer (A, B, C or D).</li>
                  <li>Explanation is optional but recommended.</li>
                  <li>Marks &amp; Negative Marks will be used in tests.</li>
                </ul>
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
                Add Another Question
              </label>

              <div className="flex items-center gap-3">
                <Link
                  href="/superadmin/pyq"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105 disabled:opacity-60"
                >
                  💾 {saving ? "Saving..." : "Save Question"}
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
