"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { translateEnToHi, YEARS_2000_TO_2030 } from "@/lib/translate";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface QuestionOption {
  label: "A" | "B" | "C" | "D";
  en: string;
  hi: string;
}

interface QuestionItem {
  id: number;
  questionEn: string;
  questionHi: string;
  options: QuestionOption[];
  correctAnswer: "A" | "B" | "C" | "D";
  marks: string;
  negativeMarks: string;
  explanationEn: string;
  explanationHi: string;
}

const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    questionEn: "What is the capital of Madhya Pradesh?",
    questionHi: "मध्य प्रदेश की राजधानी क्या है?",
    options: [
      { label: "A", en: "Bhopal", hi: "भोपाल" },
      { label: "B", en: "Indore", hi: "इंदौर" },
      { label: "C", en: "Gwalior", hi: "ग्वालियर" },
      { label: "D", en: "Jabalpur", hi: "जबलपुर" },
    ],
    correctAnswer: "A",
    marks: "1",
    negativeMarks: "0.25",
    explanationEn: "Bhopal is the capital of Madhya Pradesh.",
    explanationHi: "भोपाल, मध्य प्रदेश की राजधानी है।",
  },
  {
    id: 2,
    questionEn: "What is the SI unit of Force?",
    questionHi: "बल का SI मात्रक क्या है?",
    options: [
      { label: "A", en: "Newton", hi: "न्यूटन" },
      { label: "B", en: "Joule", hi: "जूल" },
      { label: "C", en: "Watt", hi: "वाट" },
      { label: "D", en: "Pascal", hi: "पास्कल" },
    ],
    correctAnswer: "A",
    marks: "1",
    negativeMarks: "0.25",
    explanationEn: "The SI unit of Force is Newton (N).",
    explanationHi: "बल का SI मात्रक न्यूटन (N) है।",
  },
];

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
        checked ? "bg-blue-600" : "bg-slate-300"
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

export default function CreateMockTestPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Stepper
  const [activeStep, setActiveStep] = useState(2);

  // Test Information
  const [testName, setTestName] = useState("SSC CGL 2024 - Tier I (Mock Test 01)");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [dbCategories, setDbCategories] = useState<{ id: string; name: string }[]>([]);
  const [dbSubCategories, setDbSubCategories] = useState<
    { id: string; name: string; parentCategoryName: string }[]
  >([]);
  const [year, setYear] = useState("2024");
  const [totalQuestions, setTotalQuestions] = useState("100");
  const [totalMarks, setTotalMarks] = useState("100");
  const [duration, setDuration] = useState("60 Minutes");

  // Questions
  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({ 1: true });
  const [bulkOpen, setBulkOpen] = useState(false);

  // Settings
  const [negativeMarking, setNegativeMarking] = useState(true);
  const [negativeValue, setNegativeValue] = useState("0.25");
  const [passingEnabled, setPassingEnabled] = useState(true);
  const [passingValue, setPassingValue] = useState("40");
  const [questionShuffle, setQuestionShuffle] = useState(true);
  const [optionShuffle, setOptionShuffle] = useState(true);
  const [instructions, setInstructions] = useState(
    "• Total 100 questions.\n• Exam duration is 60 minutes.\n• Each question carries 1 mark.\n• 0.25 mark will be deducted for each wrong answer.\n• Read all questions carefully before answering."
  );

  // Publish Settings
  const [status, setStatus] = useState("Publish");
  const [isFreeTest, setIsFreeTest] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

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
        if (!idParam && cats.length > 0) {
          setCategory(cats[0].name);
          const matchingSubs = subs.filter(
            (s: { parentCategoryName: string }) => s.parentCategoryName === cats[0].name
          );
          if (matchingSubs.length > 0) {
            setSubCategory(matchingSubs[0].name);
          }
        }
      })
      .catch(() => {});

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    if (idParam) {
      setEditingId(idParam);
      fetch(`/api/superadmin/mock-tests?id=${idParam}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.test) {
            const t = data.test;
            setTestName(t.name);
            setCategory(t.category);
            setSubCategory(t.subCategory);
            setYear(t.year);
            setTotalQuestions(String(t.totalQuestions));
            setTotalMarks(String(t.totalMarks));
            setDuration(t.duration);
            if (Array.isArray(t.questions) && t.questions.length > 0) {
              setQuestions(
                t.questions.map((q: QuestionItem, i: number) => ({ ...q, id: i + 1 }))
              );
            }
            setNegativeMarking(t.negativeMarking ?? true);
            setNegativeValue(t.negativeValue || "0.25");
            setPassingEnabled(t.passingEnabled ?? true);
            setPassingValue(t.passingValue || "40");
            setQuestionShuffle(t.questionShuffle ?? true);
            setOptionShuffle(t.optionShuffle ?? true);
            setInstructions(t.instructions || "");
            setIsFreeTest(t.isFreeTest ?? false);
            setStatus(t.status === "Published" ? "Publish" : "Draft");
          }
        })
        .catch(() => {});
    }
  }, [router]);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddQuestion = () => {
    const nextId = questions.length ? Math.max(...questions.map((q) => q.id)) + 1 : 1;
    const newQ: QuestionItem = {
      id: nextId,
      questionEn: "",
      questionHi: "",
      options: [
        { label: "A", en: "", hi: "" },
        { label: "B", en: "", hi: "" },
        { label: "C", en: "", hi: "" },
        { label: "D", en: "", hi: "" },
      ],
      correctAnswer: "A",
      marks: "1",
      negativeMarks: negativeValue || "0.25",
      explanationEn: "",
      explanationHi: "",
    };
    setQuestions((prev) => [...prev, newQ]);
    setExpandedIds((prev) => ({ ...prev, [nextId]: true }));
  };

  const handleDeleteQuestion = (id: number) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const updateQuestion = (id: number, patch: Partial<QuestionItem>) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, ...patch } : q))
    );
  };

  const updateOption = (
    qId: number,
    optLabel: "A" | "B" | "C" | "D",
    lang: "en" | "hi",
    value: string
  ) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== qId) return q;
        return {
          ...q,
          options: q.options.map((opt) =>
            opt.label === optLabel ? { ...opt, [lang]: value } : opt
          ),
        };
      })
    );
  };

  const handleSaveMockTest = async (targetStatus: "Draft" | "Published") => {
    if (!testName.trim()) {
      toast.error("Test Name is required.");
      return;
    }
    setSaving(true);
    try {
      const method = editingId ? "PUT" : "POST";
      const payload = {
        ...(editingId ? { id: editingId } : {}),
        name: testName.trim(),
        category,
        subCategory,
        year,
        totalQuestions: Number(totalQuestions) || 100,
        totalMarks: Number(totalMarks) || 100,
        duration,
        questions,
        negativeMarking,
        negativeValue,
        passingEnabled,
        passingValue,
        questionShuffle,
        optionShuffle,
        instructions,
        isFreeTest,
        status: targetStatus,
      };

      const res = await fetch("/api/superadmin/mock-tests", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save mock test.");
        return;
      }
      if (!editingId && data.test?.id) {
        setEditingId(data.test.id);
      }
      toast.success(
        targetStatus === "Published"
          ? `Published "${testName}" to MongoDB!`
          : `Saved "${testName}" as Draft in MongoDB!`
      );
    } catch {
      toast.error("Network error while saving mock test.");
    } finally {
      setSaving(false);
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
          searchPlaceholder="Search mock tests, questions, users, PDF..."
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
            <span className="font-semibold text-slate-800">Create Mock Test</span>
          </nav>

          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Create Mock Test
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Add a new mock test with questions, options and correct answer
              </p>
            </div>
          </div>

          {/* 4-Step Progress Bar */}
          <div className="flex flex-wrap items-center gap-3 px-2 py-1">
            {[
              { step: 1, label: "Test Details" },
              { step: 2, label: "Add Questions" },
              { step: 3, label: "Settings" },
              { step: 4, label: "Publish" },
            ].map((item, idx) => {
              const isDone = item.step < activeStep;
              const isCurrent = item.step === activeStep;
              return (
                <React.Fragment key={item.step}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(item.step)}
                    className="flex items-center gap-2 text-xs font-bold transition"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isCurrent
                          ? "bg-violet-600 text-white"
                          : isDone
                          ? "bg-blue-600 text-white"
                          : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={
                        isCurrent
                          ? "text-violet-700"
                          : isDone
                          ? "text-blue-700"
                          : "text-slate-400"
                      }
                    >
                      {item.label}
                    </span>
                  </button>
                  {idx < 3 && <div className="h-px flex-1 bg-slate-200 min-w-[20px]" />}
                </React.Fragment>
              );
            })}
          </div>

          {/* Main 12-col Grid */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left 8 Columns */}
            <div className="space-y-5 xl:col-span-8">
              {/* Test Information */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-blue-600">📄</span>
                  <h2 className="text-sm font-bold text-slate-800">Test Information</h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Test Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={testName}
                      onChange={(e) => setTestName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={category}
                      onChange={(e) => {
                        const nextCat = e.target.value;
                        setCategory(nextCat);
                        const matching = dbSubCategories.filter(
                          (s) => s.parentCategoryName === nextCat
                        );
                        setSubCategory(matching[0]?.name || "");
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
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

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Sub Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={subCategory}
                      onChange={(e) => setSubCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
                    >
                      {dbSubCategories.filter((s) => s.parentCategoryName === category)
                        .length === 0 ? (
                        <option value="">No sub-categories</option>
                      ) : (
                        dbSubCategories
                          .filter((s) => s.parentCategoryName === category)
                          .map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))
                      )}
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Year <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
                    >
                      {YEARS_2000_TO_2030.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Total Questions <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={totalQuestions}
                      onChange={(e) => setTotalQuestions(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Total Marks <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={totalMarks}
                      onChange={(e) => setTotalMarks(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Duration <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500"
                    >
                      <option value="60 Minutes">60 Minutes</option>
                      <option value="90 Minutes">90 Minutes</option>
                      <option value="120 Minutes">120 Minutes</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Add Questions */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">❓</span>
                    <h2 className="text-sm font-bold text-slate-800">Add Questions</h2>
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                      Total Added: {questions.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <label className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                      📤 Bulk Import CSV
                      <input
                        type="file"
                        accept=".csv"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const text = await file.text();
                          const lines = text.split(/\r?\n/).filter((l) => l.trim());
                          if (lines.length < 2) {
                            toast.error("CSV must have a header row and at least 1 question.");
                            return;
                          }
                          const startId = questions.length
                            ? Math.max(...questions.map((q) => q.id)) + 1
                            : 1;
                          const imported: QuestionItem[] = [];
                          for (let i = 1; i < lines.length; i++) {
                            const cols = lines[i].split(",").map((c) => c.trim());
                            if (!cols[0]) continue;
                            imported.push({
                              id: startId + imported.length,
                              questionEn: cols[0],
                              questionHi: cols[1] || "",
                              options: [
                                { label: "A", en: cols[2] || "", hi: "" },
                                { label: "B", en: cols[3] || "", hi: "" },
                                { label: "C", en: cols[4] || "", hi: "" },
                                { label: "D", en: cols[5] || "", hi: "" },
                              ],
                              correctAnswer: (["A", "B", "C", "D"].includes(cols[6])
                                ? cols[6]
                                : "A") as "A" | "B" | "C" | "D",
                              marks: cols[7] || "1",
                              negativeMarks: cols[8] || "0.25",
                              explanationEn: cols[9] || "",
                              explanationHi: "",
                            });
                          }
                          if (imported.length > 0) {
                            setQuestions((prev) => [...prev, ...imported]);
                            toast.success(`Imported ${imported.length} questions from CSV!`);
                          }
                          e.target.value = "";
                        }}
                      />
                    </label>

                    <button
                      type="button"
                      onClick={handleAddQuestion}
                      className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105"
                    >
                      + Add Question
                    </button>
                  </div>
                </div>

                {/* Question Accordions */}
                <div className="space-y-3">
                  {questions.map((q, index) => {
                    const isOpen = !!expandedIds[q.id];
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/40"
                      >
                        {/* Question Header */}
                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <button
                            type="button"
                            onClick={() => toggleExpand(q.id)}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                          >
                            <span className="text-slate-400">⋮⋮</span>
                            <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-bold text-slate-700">
                              Q{index + 1}
                            </span>

                            {isOpen ? (
                              <div className="flex items-center gap-1.5">
                                <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                                  EN English
                                </span>
                                <span className="rounded-md bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                                  हि Hindi
                                </span>
                              </div>
                            ) : (
                              <span className="truncate text-xs font-semibold text-slate-700">
                                {q.questionEn || "Untitled Question"}{" "}
                                {q.questionHi ? `/ ${q.questionHi}` : ""}
                              </span>
                            )}
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleExpand(q.id)}
                              aria-label="Edit question"
                              className="text-indigo-600 hover:text-indigo-800"
                            >
                              ✎
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteQuestion(q.id)}
                              aria-label="Delete question"
                              className="text-red-500 hover:text-red-700"
                            >
                              🗑
                            </button>
                          </div>
                        </div>

                        {/* Expanded Body */}
                        {isOpen && (
                          <div className="space-y-4 border-t border-slate-200 bg-white p-4 rounded-b-xl">
                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                              <div>
                                <label className="mb-1 block text-xs font-semibold text-slate-700">
                                  Question (English) <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                  rows={2}
                                  value={q.questionEn}
                                  onChange={(e) =>
                                    updateQuestion(q.id, { questionEn: e.target.value })
                                  }
                                  onBlur={async (e) => {
                                    if (e.target.value.trim() && !q.questionHi.trim()) {
                                      const hi = await translateEnToHi(e.target.value);
                                      if (hi) updateQuestion(q.id, { questionHi: hi });
                                    }
                                  }}
                                  placeholder="Enter question in English (auto-translates to Hindi)..."
                                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500"
                                />
                              </div>

                              <div>
                                <label className="mb-1 block text-xs font-semibold text-slate-700">
                                  प्रश्न (Hindi) <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                  rows={2}
                                  value={q.questionHi}
                                  onChange={(e) =>
                                    updateQuestion(q.id, { questionHi: e.target.value })
                                  }
                                  placeholder="हिंदी में प्रश्न दर्ज करें..."
                                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500"
                                />
                              </div>
                            </div>

                            {/* Options + Answer Meta */}
                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                              <div className="space-y-2 lg:col-span-7">
                                <label className="block text-xs font-semibold text-slate-700">
                                  Options <span className="text-red-500">*</span>
                                </label>
                                {q.options.map((opt) => (
                                  <div key={opt.label} className="flex items-center gap-2">
                                    <input
                                      type="radio"
                                      name={`correct-${q.id}`}
                                      checked={q.correctAnswer === opt.label}
                                      onChange={() =>
                                        updateQuestion(q.id, { correctAnswer: opt.label })
                                      }
                                      className="h-4 w-4 accent-blue-600"
                                    />
                                    <span className="w-4 text-xs font-bold text-slate-600">
                                      {opt.label}
                                    </span>
                                    <input
                                      type="text"
                                      value={opt.en}
                                      onChange={(e) =>
                                        updateOption(q.id, opt.label, "en", e.target.value)
                                      }
                                      onBlur={async (e) => {
                                        if (e.target.value.trim() && !opt.hi.trim()) {
                                          const hi = await translateEnToHi(e.target.value);
                                          if (hi) updateOption(q.id, opt.label, "hi", hi);
                                        }
                                      }}
                                      placeholder={`Option ${opt.label} (EN)`}
                                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                                    />
                                    <input
                                      type="text"
                                      value={opt.hi}
                                      onChange={(e) =>
                                        updateOption(q.id, opt.label, "hi", e.target.value)
                                      }
                                      placeholder={`विकल्प ${opt.label} (HI)`}
                                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                ))}
                              </div>

                              <div className="space-y-3 lg:col-span-5">
                                <div className="grid grid-cols-3 gap-2">
                                  <div>
                                    <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                                      Correct Answer <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                      value={q.correctAnswer}
                                      onChange={(e) =>
                                        updateQuestion(q.id, {
                                          correctAnswer: e.target.value as "A" | "B" | "C" | "D",
                                        })
                                      }
                                      className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs outline-none focus:border-indigo-500"
                                    >
                                      <option value="A">A</option>
                                      <option value="B">B</option>
                                      <option value="C">C</option>
                                      <option value="D">D</option>
                                    </select>
                                  </div>

                                  <div>
                                    <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                                      Marks <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                      type="text"
                                      value={q.marks}
                                      onChange={(e) =>
                                        updateQuestion(q.id, { marks: e.target.value })
                                      }
                                      className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs outline-none focus:border-indigo-500"
                                    />
                                  </div>

                                  <div>
                                    <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                                      Negative Marks <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                      type="text"
                                      value={q.negativeMarks}
                                      onChange={(e) =>
                                        updateQuestion(q.id, { negativeMarks: e.target.value })
                                      }
                                      className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                                    Explanation (Optional)
                                  </label>
                                  <div className="mb-1.5 flex gap-1.5">
                                    <span className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                                      EN English
                                    </span>
                                    <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                                      हि Hindi
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2">
                                    <textarea
                                      rows={2}
                                      value={q.explanationEn}
                                      onChange={(e) =>
                                        updateQuestion(q.id, { explanationEn: e.target.value })
                                      }
                                      placeholder="English explanation..."
                                      className="w-full rounded-lg border border-slate-200 p-2 text-[11px] outline-none focus:border-indigo-500"
                                    />
                                    <textarea
                                      rows={2}
                                      value={q.explanationHi}
                                      onChange={(e) =>
                                        updateQuestion(q.id, { explanationHi: e.target.value })
                                      }
                                      placeholder="हिंदी व्याख्या..."
                                      className="w-full rounded-lg border border-slate-200 p-2 text-[11px] outline-none focus:border-indigo-500"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Right 4 Columns: Settings & Publish */}
            <div className="space-y-5 xl:col-span-4">
              {/* Mock Test Settings */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-violet-600">⚙️</span>
                  <h2 className="text-sm font-bold text-slate-800">Mock Test Settings</h2>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-700">Negative Marking</span>
                      <ToggleSwitch checked={negativeMarking} onChange={setNegativeMarking} />
                    </div>
                    {negativeMarking && (
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          type="text"
                          value={negativeValue}
                          onChange={(e) => setNegativeValue(e.target.value)}
                          className="w-20 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                        />
                        <span className="text-[11px] text-slate-500">(per wrong answer)</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-700">
                        Passing Marks <span className="font-normal text-slate-400">(Optional)</span>
                      </span>
                      <ToggleSwitch checked={passingEnabled} onChange={setPassingEnabled} />
                    </div>
                    {passingEnabled && (
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          type="text"
                          value={passingValue}
                          onChange={(e) => setPassingValue(e.target.value)}
                          className="w-20 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                        />
                        <span className="text-[11px] text-slate-500">(e.g. 40 for 40%)</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">Question Shuffle</span>
                    <ToggleSwitch checked={questionShuffle} onChange={setQuestionShuffle} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">Option Shuffle</span>
                    <ToggleSwitch checked={optionShuffle} onChange={setOptionShuffle} />
                  </div>

                  <div>
                    <label className="mb-1.5 block font-semibold text-slate-700">
                      Test Instructions
                    </label>
                    <div className="overflow-hidden rounded-xl border border-slate-200">
                      <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600">
                        <span>B</span>
                        <span className="italic">I</span>
                        <span className="underline">U</span>
                        <span>•≡</span>
                        <span>1≡</span>
                      </div>
                      <textarea
                        rows={5}
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        className="w-full p-3 text-xs leading-relaxed text-slate-700 outline-none"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Publish Settings */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-violet-600">📢</span>
                  <h2 className="text-sm font-bold text-slate-800">Publish Settings</h2>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-slate-700">Status</span>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-40 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 outline-none focus:border-indigo-500"
                    >
                      <option value="Publish">● Publish</option>
                      <option value="Draft">● Draft</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">Make Free Test</span>
                    <ToggleSwitch checked={isFreeTest} onChange={setIsFreeTest} />
                  </div>
                </div>
              </section>

              {/* Bottom Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveMockTest("Draft")}
                  className="flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 py-3 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-60"
                >
                  💾 {saving ? "Saving..." : "Save as Draft"}
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveMockTest("Published")}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] py-3 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-105 disabled:opacity-60"
                >
                  🚀 {saving ? "Publishing..." : "Save & Publish"}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
