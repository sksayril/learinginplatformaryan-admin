"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface PyqItem {
  id: number;
  questionEn: string;
  questionHi: string;
  exam: string;
  post: string;
  year: string;
  shift: string;
  marks: number;
  negMarks: string;
  status: "Active" | "Inactive";
  optionsEn: [string, string, string, string];
  optionsHi: [string, string, string, string];
  correctAnswer: "A" | "B" | "C" | "D";
  explanationEn: string;
  explanationHi: string;
}

const INITIAL_PYQS: PyqItem[] = [
  {
    id: 1,
    questionEn: "The capital of Madhya Pradesh is?",
    questionHi: "मध्य प्रदेश की राजधानी क्या है?",
    exam: "SSC",
    post: "CGL",
    year: "2024",
    shift: "Shift-1",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["Bhopal", "Indore", "Gwalior", "Jabalpur"],
    optionsHi: ["भोपाल", "इंदौर", "ग्वालियर", "जबलपुर"],
    correctAnswer: "A",
    explanationEn: "Bhopal is the capital of Madhya Pradesh.",
    explanationHi: "भोपाल मध्य प्रदेश की राजधानी है।",
  },
  {
    id: 2,
    questionEn: "Which is the longest river in India?",
    questionHi: "भारत की सबसे लंबी नदी कौन सी है?",
    exam: "SSC",
    post: "CGL",
    year: "2024",
    shift: "Shift-1",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["Ganga", "Yamuna", "Godavari", "Brahmaputra"],
    optionsHi: ["गंगा", "यमुना", "गोदावरी", "ब्रह्मपुत्र"],
    correctAnswer: "A",
    explanationEn: "The Ganga is the longest river flowing in India.",
    explanationHi: "गंगा भारत में बहने वाली सबसे लंबी नदी है।",
  },
  {
    id: 3,
    questionEn: "Who wrote 'Gitanjali'?",
    questionHi: "'गीतांजलि' किसने लिखी?",
    exam: "SSC",
    post: "CGL",
    year: "2023",
    shift: "Shift-2",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["Rabindranath Tagore", "Bankim Chandra", "Premchand", "Sarojini Naidu"],
    optionsHi: ["रवींद्रनाथ टैगोर", "बंकिम चंद्र", "प्रेमचंद", "सरोजिनी नायडू"],
    correctAnswer: "A",
    explanationEn: "Gitanjali was written by Rabindranath Tagore.",
    explanationHi: "गीतांजलि रवींद्रनाथ टैगोर द्वारा लिखी गई थी।",
  },
  {
    id: 4,
    questionEn: "The SI unit of Force is?",
    questionHi: "बल का SI मात्रक क्या है?",
    exam: "SSC",
    post: "CGL",
    year: "2023",
    shift: "Shift-1",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["Newton", "Joule", "Watt", "Pascal"],
    optionsHi: ["न्यूटन", "जूल", "वाट", "पास्कल"],
    correctAnswer: "A",
    explanationEn: "Newton (N) is the SI unit of Force.",
    explanationHi: "बल का SI मात्रक न्यूटन (N) है।",
  },
  {
    id: 5,
    questionEn: "What is the full form of GDP?",
    questionHi: "GDP का पूर्ण रूप क्या है?",
    exam: "SSC",
    post: "CGL",
    year: "2022",
    shift: "Shift-2",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["Gross Domestic Product", "Global Domestic Price", "Gross Development Plan", "None"],
    optionsHi: ["सकल घरेलू उत्पाद", "वैश्विक घरेलू मूल्य", "सकल विकास योजना", "कोई नहीं"],
    correctAnswer: "A",
    explanationEn: "GDP stands for Gross Domestic Product.",
    explanationHi: "GDP का अर्थ सकल घरेलू उत्पाद है।",
  },
  {
    id: 6,
    questionEn: "In which year was the Constitution of India adopted?",
    questionHi: "भारत का संविधान किस वर्ष अंगीकृत किया गया था?",
    exam: "SSC",
    post: "CGL",
    year: "2022",
    shift: "Shift-1",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["1949", "1950", "1947", "1948"],
    optionsHi: ["1949", "1950", "1947", "1948"],
    correctAnswer: "A",
    explanationEn: "Adopted on 26 November 1949.",
    explanationHi: "26 नवंबर 1949 को अंगीकृत किया गया।",
  },
  {
    id: 7,
    questionEn: "Which gas is known as laughing gas?",
    questionHi: "किस गैस को हँसाने वाली गैस कहा जाता है?",
    exam: "SSC",
    post: "CGL",
    year: "2021",
    shift: "Shift-2",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["Nitrous Oxide", "Methane", "Carbon Dioxide", "Oxygen"],
    optionsHi: ["नाइट्रस ऑक्साइड", "मीथेन", "कार्बन डाइऑक्साइड", "ऑक्सीजन"],
    correctAnswer: "A",
    explanationEn: "Nitrous Oxide (N2O) is known as laughing gas.",
    explanationHi: "नाइट्रस ऑक्साइड (N2O) को हँसाने वाली गैस कहा जाता है।",
  },
  {
    id: 8,
    questionEn: "Who is the current Governor of RBI?",
    questionHi: "वर्तमान में RBI के गवर्नर कौन हैं?",
    exam: "SSC",
    post: "CGL",
    year: "2021",
    shift: "Shift-1",
    marks: 1,
    negMarks: "-0.25",
    status: "Active",
    optionsEn: ["Sanjay Malhotra", "Shaktikanta Das", "Urjit Patel", "Raghuram Rajan"],
    optionsHi: ["संजय मल्होत्रा", "शक्तिकांत दास", "उर्जित पटेल", "रघुराम राजन"],
    correctAnswer: "A",
    explanationEn: "RBI Governor manages India's central bank.",
    explanationHi: "RBI गवर्नर भारत के केंद्रीय बैंक का नेतृत्व करते हैं।",
  },
];

export default function PyqManagementPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [pyqs, setPyqs] = useState<PyqItem[]>(INITIAL_PYQS);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [examFilter, setExamFilter] = useState("All");
  const [postFilter, setPostFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [shiftFilter, setShiftFilter] = useState("All Shifts");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Right-side Drawer state
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(1);
  const [langTab, setLangTab] = useState<"en" | "hi">("en");
  const [expLangTab, setExpLangTab] = useState<"en" | "hi">("en");

  // Form fields
  const [formExam, setFormExam] = useState("SSC");
  const [formPost, setFormPost] = useState("CGL");
  const [formYear, setFormYear] = useState("2024");
  const [formShift, setFormShift] = useState("Shift-1");
  const [formQEn, setFormQEn] = useState("The capital of Madhya Pradesh is?");
  const [formQHi, setFormQHi] = useState("मध्य प्रदेश की राजधानी क्या है?");
  const [formOptsEn, setFormOptsEn] = useState<[string, string, string, string]>([
    "Bhopal",
    "Indore",
    "Gwalior",
    "Jabalpur",
  ]);
  const [formOptsHi, setFormOptsHi] = useState<[string, string, string, string]>([
    "भोपाल",
    "इंदौर",
    "ग्वालियर",
    "जबलपुर",
  ]);
  const [formCorrect, setFormCorrect] = useState<"A" | "B" | "C" | "D">("A");
  const [formMarks, setFormMarks] = useState("1");
  const [formNegMarks, setFormNegMarks] = useState("0.25");
  const [formExpEn, setFormExpEn] = useState("Bhopal is the capital of Madhya Pradesh.");
  const [formExpHi, setFormExpHi] = useState("भोपाल मध्य प्रदेश की राजधानी है।");
  const [formActive, setFormActive] = useState(true);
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

  const openNewQuestion = () => {
    setEditingId(null);
    setFormExam("SSC");
    setFormPost("CGL");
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
    setFormOptsEn([...item.optionsEn] as [string, string, string, string]);
    setFormOptsHi([...item.optionsHi] as [string, string, string, string]);
    setFormCorrect(item.correctAnswer);
    setFormMarks(String(item.marks));
    setFormNegMarks(item.negMarks.replace("-", ""));
    setFormExpEn(item.explanationEn);
    setFormExpHi(item.explanationHi);
    setFormActive(item.status === "Active");
    setDrawerOpen(true);
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQEn.trim()) return;

    const payload: Omit<PyqItem, "id"> = {
      questionEn: formQEn.trim(),
      questionHi: formQHi.trim() || formQEn.trim(),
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

    if (editingId !== null) {
      setPyqs((prev) =>
        prev.map((q) => (q.id === editingId ? { id: editingId, ...payload } : q))
      );
      showToast("PYQ Question updated successfully!");
    } else {
      const nextId = pyqs.length ? Math.max(...pyqs.map((q) => q.id)) + 1 : 1;
      setPyqs((prev) => [{ id: nextId, ...payload }, ...prev]);
      setEditingId(nextId);
      showToast("New PYQ Question added!");
    }
  };

  const handleDelete = (id: number) => {
    setPyqs((prev) => prev.filter((q) => q.id !== id));
    if (editingId === id) setEditingId(null);
    showToast("Question deleted.");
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

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredPyqs.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPyqs.map((q) => q.id));
    }
  };

  const toggleSelectOne = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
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
          searchPlaceholder="Search PYQ questions, exam, post, year, shift..."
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
            <span>PYQ Management</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">Manage PYQ Questions</span>
          </nav>

          {/* Main Split: Content + Right Drawer */}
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
                      Add, edit, delete and manage Previous Year Questions (PYQ)
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showToast("Bulk Import (Excel) dialog opened.")}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                  >
                    📤 Bulk Import (Excel)
                  </button>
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
                    <p className="text-lg font-extrabold text-slate-900">1,28,450</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#f1ebff] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600">
                    📚
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Exams</p>
                    <p className="text-lg font-extrabold text-slate-900">18</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#e6f8ec] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    📅
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Years</p>
                    <p className="text-lg font-extrabold text-slate-900">12</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#fff0e1] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                    🗂️
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-600">Total Shifts</p>
                    <p className="text-lg font-extrabold text-slate-900">36</p>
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
                    <option value="SSC">SSC</option>
                    <option value="RRB">RRB</option>
                    <option value="UPSC">UPSC</option>
                  </select>
                  <select
                    value={postFilter}
                    onChange={(e) => setPostFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option value="All">All Posts</option>
                    <option value="CGL">CGL</option>
                    <option value="CHSL">CHSL</option>
                    <option value="NTPC">NTPC</option>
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
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-800">
                    📄 PYQ Questions (12,540)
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
                      onClick={() => showToast("Exported PYQ questions.")}
                      className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      ⤓ Export ⌄
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                        <th className="py-2.5 pr-2">
                          <input
                            type="checkbox"
                            checked={
                              filteredPyqs.length > 0 &&
                              selectedIds.length === filteredPyqs.length
                            }
                            onChange={toggleSelectAll}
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
                        <th className="py-2.5 px-2 text-center">Neg. Marks</th>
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
                              onChange={() => toggleSelectOne(q.id)}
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
                          <td className="py-2.5 px-2 text-center font-semibold text-slate-600">
                            {q.negMarks}
                          </td>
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
                                className="text-slate-500 hover:text-indigo-600"
                              >
                                👁
                              </button>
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

                {/* Pagination */}
                <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:flex-row">
                  <span>Showing 1 to {filteredPyqs.length} of 12,540 entries</span>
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
                      onClick={() => setCurrentPage(1568)}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      1568
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.min(1568, p + 1))}
                      className="rounded-lg border border-slate-200 px-2 py-1 hover:bg-slate-50"
                    >
                      Next ›
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Add / Edit PYQ Question Drawer */}
            {drawerOpen && (
              <aside className="xl:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span>📝</span>
                      <span>Add / Edit PYQ Question</span>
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
                          Exam / Category <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formExam}
                          onChange={(e) => setFormExam(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>SSC</option>
                          <option>RRB</option>
                          <option>UPSC</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">
                          Post <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formPost}
                          onChange={(e) => setFormPost(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>CGL</option>
                          <option>CHSL</option>
                          <option>NTPC</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">
                          Year <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formYear}
                          onChange={(e) => setFormYear(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>2024</option>
                          <option>2023</option>
                          <option>2022</option>
                          <option>2021</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block font-semibold text-slate-700">
                          Shift <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formShift}
                          onChange={(e) => setFormShift(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none focus:border-indigo-500"
                        >
                          <option>Shift-1</option>
                          <option>Shift-2</option>
                        </select>
                      </div>
                    </div>

                    {/* Language Tabs */}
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
                                const next = [...formOptsEn] as [string, string, string, string];
                                next[idx] = e.target.value;
                                setFormOptsEn(next);
                              } else {
                                const next = [...formOptsHi] as [string, string, string, string];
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
                            expLangTab === "en" ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          English
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpLangTab("hi")}
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            expLangTab === "hi" ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-600"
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
                          className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 font-semibold text-white shadow-sm hover:brightness-105"
                        >
                          💾 Save Question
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
