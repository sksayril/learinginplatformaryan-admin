"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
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

const DEFAULT_INSTRUCTIONS = `• The mock test contains 100 questions.
• Total duration is 60 minutes.
• Each question carries 1 mark.
• 0.25 mark will be deducted for each wrong answer.
• You can review and change your answers before final submission.
• Click on "Submit Test" to finish the test.`;

export default function MockTestSettingsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [activeTab, setActiveTab] = useState<
    "global" | "testwise" | "instructions" | "preferences"
  >("global");

  // Test Configuration
  const [totalQuestions, setTotalQuestions] = useState("100");
  const [examDuration, setExamDuration] = useState("60 Minutes");
  const [totalMarks, setTotalMarks] = useState("100");
  const [negativeMarking, setNegativeMarking] = useState("0.25");
  const [passingMarks, setPassingMarks] = useState("40");
  const [marksPerQuestion, setMarksPerQuestion] = useState("1");

  // Test Behaviour
  const [questionShuffle, setQuestionShuffle] = useState(true);
  const [optionShuffle, setOptionShuffle] = useState(true);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(true);
  const [showExplanation, setShowExplanation] = useState(true);
  const [allowReview, setAllowReview] = useState(true);

  // Default Test Instructions
  const [instructions, setInstructions] = useState(DEFAULT_INSTRUCTIONS);

  // Other Settings
  const [autoPublish, setAutoPublish] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState("Published");
  const [makeFreeByDefault, setMakeFreeByDefault] = useState(false);
  const [subscriptionPlan, setSubscriptionPlan] = useState("1 Month – ₹99");

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }
    fetch("/api/superadmin/mock-tests/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          const s = data.settings;
          setTotalQuestions(s.totalQuestions ?? "100");
          setExamDuration(s.examDuration ?? "60 Minutes");
          setTotalMarks(s.totalMarks ?? "100");
          setNegativeMarking(s.negativeMarking ?? "0.25");
          setPassingMarks(s.passingMarks ?? "40");
          setMarksPerQuestion(s.marksPerQuestion ?? "1");
          setQuestionShuffle(s.questionShuffle ?? true);
          setOptionShuffle(s.optionShuffle ?? true);
          setShowCorrectAnswer(s.showCorrectAnswer ?? true);
          setShowExplanation(s.showExplanation ?? true);
          setAllowReview(s.allowReview ?? true);
          setInstructions(s.instructions ?? DEFAULT_INSTRUCTIONS);
          setAutoPublish(s.autoPublish ?? false);
          setDefaultStatus(s.defaultStatus ?? "Published");
          setMakeFreeByDefault(s.makeFreeByDefault ?? false);
          setSubscriptionPlan(s.subscriptionPlan ?? "1 Month – ₹99");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleReset = async () => {
    setTotalQuestions("100");
    setExamDuration("60 Minutes");
    setTotalMarks("100");
    setNegativeMarking("0.25");
    setPassingMarks("40");
    setMarksPerQuestion("1");
    setQuestionShuffle(true);
    setOptionShuffle(true);
    setShowCorrectAnswer(true);
    setShowExplanation(true);
    setAllowReview(true);
    setInstructions(DEFAULT_INSTRUCTIONS);
    setAutoPublish(false);
    setDefaultStatus("Published");
    setMakeFreeByDefault(false);
    setSubscriptionPlan("1 Month – ₹99");
    toast.info("Settings reset to default values. Click Save Settings to persist.");
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/superadmin/mock-tests/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          totalQuestions,
          examDuration,
          totalMarks,
          negativeMarking,
          passingMarks,
          marksPerQuestion,
          questionShuffle,
          optionShuffle,
          showCorrectAnswer,
          showExplanation,
          allowReview,
          instructions,
          autoPublish,
          defaultStatus,
          makeFreeByDefault,
          subscriptionPlan,
        }),
      });
      if (!res.ok) {
        toast.error("Failed to save settings.");
        return;
      }
      toast.success("Mock Test Settings saved to MongoDB!");
    } catch {
      toast.error("Network error while saving settings.");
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
          searchPlaceholder="Search mock tests, questions, users..."
        />

        <main className="flex-1 space-y-5 p-4 sm:p-6">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <Link href="/superadmin/mock-tests" className="hover:text-indigo-600">
              Mock Test
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-800">Mock Test Settings</span>
          </nav>

          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Mock Test Settings
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Configure global and test-wise settings for mock tests
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-6 border-b border-slate-200">
            {[
              { id: "global", label: "Global Settings", icon: "⚙️" },
              { id: "testwise", label: "Test-wise Settings", icon: "📄" },
              { id: "instructions", label: "Instructions Template", icon: "📋" },
              { id: "preferences", label: "Default Preferences", icon: "🎛️" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setActiveTab(
                    tab.id as "global" | "testwise" | "instructions" | "preferences"
                  )
                }
                className={`flex items-center gap-2 border-b-2 pb-2.5 text-xs font-semibold transition sm:text-sm ${
                  activeTab === tab.id
                    ? "border-violet-600 text-violet-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Main 2-Column Grid */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Column */}
            <div className="space-y-5 xl:col-span-7">
              {/* Test Configuration */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-indigo-600">📋</span>
                  <h2 className="text-sm font-bold text-slate-800">
                    Test Configuration{" "}
                    <span className="font-normal text-slate-500">
                      (Default for New Mock Tests)
                    </span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Total Questions <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={totalQuestions}
                      onChange={(e) => setTotalQuestions(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium outline-none focus:border-violet-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Exam Duration <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={examDuration}
                      onChange={(e) => setExamDuration(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium outline-none focus:border-violet-500"
                    >
                      <option>30 Minutes</option>
                      <option>45 Minutes</option>
                      <option>60 Minutes</option>
                      <option>90 Minutes</option>
                      <option>120 Minutes</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Total Marks <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={totalMarks}
                      onChange={(e) => setTotalMarks(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium outline-none focus:border-violet-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Negative Marking
                    </label>
                    <div className="flex items-center gap-2">
                      <select
                        value={negativeMarking}
                        onChange={(e) => setNegativeMarking(e.target.value)}
                        className="w-28 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium outline-none focus:border-violet-500"
                      >
                        <option value="0">0</option>
                        <option value="0.25">0.25</option>
                        <option value="0.33">0.33</option>
                        <option value="0.50">0.50</option>
                      </select>
                      <span className="text-[11px] text-slate-500">
                        (per wrong answer)
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Passing Marks{" "}
                      <span className="font-normal text-slate-400">(Optional)</span>
                    </label>
                    <div className="flex overflow-hidden rounded-xl border border-slate-200">
                      <input
                        type="number"
                        value={passingMarks}
                        onChange={(e) => setPassingMarks(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs font-medium outline-none"
                      />
                      <span className="flex items-center bg-slate-50 px-3 text-xs font-semibold text-slate-500 border-l border-slate-200">
                        %
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Marks per Question <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={marksPerQuestion}
                      onChange={(e) => setMarksPerQuestion(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium outline-none focus:border-violet-500"
                    />
                  </div>
                </div>
              </section>

              {/* Default Test Instructions */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-indigo-600">📝</span>
                  <h2 className="text-sm font-bold text-slate-800">
                    Default Test Instructions
                  </h2>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <div className="flex items-center gap-4 border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-600">
                    <button type="button" className="hover:text-slate-900">B</button>
                    <button type="button" className="italic hover:text-slate-900">I</button>
                    <button type="button" className="underline hover:text-slate-900">U</button>
                    <button type="button" className="line-through hover:text-slate-900">S</button>
                    <button type="button" className="hover:text-slate-900">•≡</button>
                    <button type="button" className="hover:text-slate-900">1≡</button>
                    <button type="button" className="hover:text-slate-900">🔗</button>
                  </div>
                  <textarea
                    rows={6}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="w-full p-3.5 text-xs leading-relaxed text-slate-700 outline-none"
                  />
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-5 xl:col-span-5">
              {/* Test Behaviour */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-indigo-600">🎛️</span>
                  <h2 className="text-sm font-bold text-slate-800">Test Behaviour</h2>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-bold text-slate-800">Question Shuffle</p>
                      <p className="text-[11px] text-slate-500">
                        Show questions in random order for each user
                      </p>
                    </div>
                    <ToggleSwitch checked={questionShuffle} onChange={setQuestionShuffle} />
                  </div>

                  <div className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-bold text-slate-800">Option Shuffle</p>
                      <p className="text-[11px] text-slate-500">
                        Shuffle the 4 options (A, B, C, D) randomly
                      </p>
                    </div>
                    <ToggleSwitch checked={optionShuffle} onChange={setOptionShuffle} />
                  </div>

                  <div className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-bold text-slate-800">
                        Show Correct Answer After Test
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Display correct answers in result/analysis
                      </p>
                    </div>
                    <ToggleSwitch checked={showCorrectAnswer} onChange={setShowCorrectAnswer} />
                  </div>

                  <div className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-bold text-slate-800">Show Explanation</p>
                      <p className="text-[11px] text-slate-500">
                        Display question explanation after test
                      </p>
                    </div>
                    <ToggleSwitch checked={showExplanation} onChange={setShowExplanation} />
                  </div>

                  <div className="flex items-center justify-between pt-2.5">
                    <div>
                      <p className="font-bold text-slate-800">
                        Allow Review Before Submit
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Let users review and change answers before final submit
                      </p>
                    </div>
                    <ToggleSwitch checked={allowReview} onChange={setAllowReview} />
                  </div>
                </div>
              </section>

              {/* Other Settings */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-violet-600">⚙️</span>
                  <h2 className="text-sm font-bold text-slate-800">Other Settings</h2>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-bold text-slate-800">Auto Publish New Tests</p>
                      <p className="text-[11px] text-slate-500">
                        Automatically publish newly created mock tests
                      </p>
                    </div>
                    <ToggleSwitch checked={autoPublish} onChange={setAutoPublish} />
                  </div>

                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <div>
                      <p className="font-bold text-slate-800">Set Default Status</p>
                      <p className="text-[11px] text-slate-500">
                        Default status for new mock tests
                      </p>
                    </div>
                    <select
                      value={defaultStatus}
                      onChange={(e) => setDefaultStatus(e.target.value)}
                      className="w-36 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 outline-none focus:border-violet-500"
                    >
                      <option value="Published">● Published</option>
                      <option value="Draft">● Draft</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-bold text-slate-800">
                        Make Test Free by Default
                      </p>
                      <p className="text-[11px] text-slate-500">
                        New mock tests will be free for all users
                      </p>
                    </div>
                    <ToggleSwitch checked={makeFreeByDefault} onChange={setMakeFreeByDefault} />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2.5">
                    <div>
                      <p className="font-bold text-slate-800">
                        Assign to Subscription Plan{" "}
                        <span className="font-normal text-slate-400">(Optional)</span>
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Select default plan for premium mock tests
                      </p>
                    </div>
                    <select
                      value={subscriptionPlan}
                      onChange={(e) => setSubscriptionPlan(e.target.value)}
                      className="w-36 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-violet-500"
                    >
                      <option>1 Month – ₹99</option>
                      <option>3 Months – ₹199</option>
                      <option>6 Months – ₹399</option>
                      <option>1 Year – ₹699</option>
                    </select>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Bottom Note & Action Buttons */}
          <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-4 py-2.5 text-xs text-slate-700">
              <span className="text-indigo-600">ⓘ</span>
              <span>
                <strong className="text-indigo-700">Note:</strong> These settings will be
                applied as default for all new mock tests. You can also customize settings
                for individual tests from the{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("testwise")}
                  className="font-semibold text-indigo-700 underline"
                >
                  Test-wise Settings
                </button>{" "}
                tab.
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
              >
                ↺ Reset to Default
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-105 disabled:opacity-60"
              >
                💾 {saving ? "Saving..." : "Save Settings"}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
