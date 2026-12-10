"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface CategoryItem {
  id: number;
  name: string;
  subtitle: string;
  badgeEmoji: string;
  badgeBg: string;
  iconBg: string;
  mockTests: number;
  pyqQuestions: string;
  status: "Active" | "Inactive";
}

interface SubCategoryItem {
  id: number;
  name: string;
  parentCategory: string;
  mockTests: number;
  pyqQuestions: string;
  status: "Active" | "Inactive";
}

const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: 1,
    name: "SSC",
    subtitle: "Staff Selection Commission",
    badgeEmoji: "🏛️",
    badgeBg: "bg-red-50 border-red-200",
    iconBg: "bg-red-50 text-red-600",
    mockTests: 142,
    pyqQuestions: "48,230",
    status: "Active",
  },
  {
    id: 2,
    name: "RRB",
    subtitle: "Railway Recruitment Board",
    badgeEmoji: "🚆",
    badgeBg: "bg-sky-50 border-sky-200",
    iconBg: "bg-sky-50 text-sky-600",
    mockTests: 86,
    pyqQuestions: "32,120",
    status: "Active",
  },
  {
    id: 3,
    name: "UPSC",
    subtitle: "Union Public Service Commission",
    badgeEmoji: "⚖️",
    badgeBg: "bg-violet-50 border-violet-200",
    iconBg: "bg-violet-50 text-violet-600",
    mockTests: 52,
    pyqQuestions: "18,450",
    status: "Active",
  },
  {
    id: 4,
    name: "Banking",
    subtitle: "Banking & Financial Exams",
    badgeEmoji: "🏦",
    badgeBg: "bg-blue-50 border-blue-200",
    iconBg: "bg-blue-50 text-blue-600",
    mockTests: 64,
    pyqQuestions: "20,760",
    status: "Active",
  },
  {
    id: 5,
    name: "State Exams",
    subtitle: "State Government Exams",
    badgeEmoji: "🗺️",
    badgeBg: "bg-emerald-50 border-emerald-200",
    iconBg: "bg-emerald-50 text-emerald-600",
    mockTests: 38,
    pyqQuestions: "6,480",
    status: "Active",
  },
  {
    id: 6,
    name: "Teaching",
    subtitle: "Teaching Exams (TET, CTET, etc.)",
    badgeEmoji: "🎓",
    badgeBg: "bg-purple-50 border-purple-200",
    iconBg: "bg-purple-50 text-purple-600",
    mockTests: 10,
    pyqQuestions: "2,410",
    status: "Active",
  },
];

const INITIAL_SUBCATEGORIES: SubCategoryItem[] = [
  { id: 1, name: "CGL", parentCategory: "SSC", mockTests: 58, pyqQuestions: "21,400", status: "Active" },
  { id: 2, name: "CHSL", parentCategory: "SSC", mockTests: 42, pyqQuestions: "14,200", status: "Active" },
  { id: 3, name: "MTS", parentCategory: "SSC", mockTests: 28, pyqQuestions: "8,630", status: "Active" },
  { id: 4, name: "GD Constable", parentCategory: "SSC", mockTests: 14, pyqQuestions: "4,000", status: "Active" },
  { id: 5, name: "NTPC", parentCategory: "RRB", mockTests: 46, pyqQuestions: "18,120", status: "Active" },
  { id: 6, name: "Group D", parentCategory: "RRB", mockTests: 40, pyqQuestions: "14,000", status: "Active" },
  { id: 7, name: "Prelims", parentCategory: "UPSC", mockTests: 32, pyqQuestions: "12,450", status: "Active" },
  { id: 8, name: "Mains", parentCategory: "UPSC", mockTests: 20, pyqQuestions: "6,000", status: "Active" },
];

export default function CategoryManagementPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [subCategories, setSubCategories] = useState<SubCategoryItem[]>(INITIAL_SUBCATEGORIES);

  const [activeTab, setActiveTab] = useState<"categories" | "subcategories">("categories");
  const [selectedParentFilter, setSelectedParentFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  // Category Modal state
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);
  const [catName, setCatName] = useState("");
  const [catSubtitle, setCatSubtitle] = useState("");
  const [catEmoji, setCatEmoji] = useState("📚");
  const [catStatus, setCatStatus] = useState<"Active" | "Inactive">("Active");

  // SubCategory Modal state
  const [subModalOpen, setSubModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<SubCategoryItem | null>(null);
  const [subName, setSubName] = useState("");
  const [subParent, setSubParent] = useState("SSC");
  const [subStatus, setSubStatus] = useState<"Active" | "Inactive">("Active");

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

  const getSubCountForCategory = (catName: string) =>
    subCategories.filter((s) => s.parentCategory === catName).length;

  const openAddCategoryModal = () => {
    setEditingCategory(null);
    setCatName("");
    setCatSubtitle("");
    setCatEmoji("📚");
    setCatStatus("Active");
    setCatModalOpen(true);
  };

  const openEditCategoryModal = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setCatName(cat.name);
    setCatSubtitle(cat.subtitle);
    setCatEmoji(cat.badgeEmoji);
    setCatStatus(cat.status);
    setCatModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCategory.id
            ? {
                ...c,
                name: catName.trim(),
                subtitle: catSubtitle.trim() || "Exam Category",
                badgeEmoji: catEmoji || "📚",
                status: catStatus,
              }
            : c
        )
      );
    } else {
      const nextId = categories.length ? Math.max(...categories.map((c) => c.id)) + 1 : 1;
      setCategories((prev) => [
        ...prev,
        {
          id: nextId,
          name: catName.trim(),
          subtitle: catSubtitle.trim() || "Exam Category",
          badgeEmoji: catEmoji || "📚",
          badgeBg: "bg-indigo-50 border-indigo-200",
          iconBg: "bg-indigo-50 text-indigo-600",
          mockTests: 0,
          pyqQuestions: "0",
          status: catStatus,
        },
      ]);
    }
    setCatModalOpen(false);
  };

  const handleDeleteCategory = (id: number) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const openAddSubModal = () => {
    setEditingSub(null);
    setSubName("");
    setSubParent(categories[0]?.name || "SSC");
    setSubStatus("Active");
    setSubModalOpen(true);
  };

  const openEditSubModal = (sub: SubCategoryItem) => {
    setEditingSub(sub);
    setSubName(sub.name);
    setSubParent(sub.parentCategory);
    setSubStatus(sub.status);
    setSubModalOpen(true);
  };

  const handleSaveSubCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim()) return;

    if (editingSub) {
      setSubCategories((prev) =>
        prev.map((s) =>
          s.id === editingSub.id
            ? { ...s, name: subName.trim(), parentCategory: subParent, status: subStatus }
            : s
        )
      );
    } else {
      const nextId = subCategories.length ? Math.max(...subCategories.map((s) => s.id)) + 1 : 1;
      setSubCategories((prev) => [
        ...prev,
        {
          id: nextId,
          name: subName.trim(),
          parentCategory: subParent,
          mockTests: 0,
          pyqQuestions: "0",
          status: subStatus,
        },
      ]);
    }
    setSubModalOpen(false);
  };

  const handleDeleteSubCategory = (id: number) => {
    setSubCategories((prev) => prev.filter((s) => s.id !== id));
  };

  const filteredCategories = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSubCategories = subCategories.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.parentCategory.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesParent =
      selectedParentFilter === "All" || s.parentCategory === selectedParentFilter;
    return matchesSearch && matchesParent;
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
          searchPlaceholder="Search categories, sub-categories..."
        />

        <main className="flex-1 space-y-5 p-4 sm:p-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <span>Category Management</span>
            <span>›</span>
            <span className="font-semibold text-slate-800">
              {activeTab === "categories" ? "Categories" : "Sub Categories"}
            </span>
          </nav>

          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Category Management
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Create and manage exam categories and their sub-categories
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={
                activeTab === "categories" ? openAddCategoryModal : openAddSubModal
              }
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-105 sm:self-auto sm:text-sm"
            >
              <span>+</span>
              <span>
                {activeTab === "categories" ? "Add Category" : "Add Sub Category"}
              </span>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab("categories")}
              className={`flex items-center gap-2 border-b-2 pb-2.5 text-xs font-semibold transition sm:text-sm ${
                activeTab === "categories"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>📁</span>
              <span>Categories ({categories.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("subcategories")}
              className={`flex items-center gap-2 border-b-2 pb-2.5 text-xs font-semibold transition sm:text-sm ${
                activeTab === "subcategories"
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>🗂️</span>
              <span>Sub Categories ({subCategories.length})</span>
            </button>
          </div>

          {/* 4 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="flex items-center gap-3.5 rounded-2xl bg-[#eaf2ff] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                📁
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Total Categories</p>
                <p className="mt-0.5 text-2xl font-extrabold text-slate-900">
                  {categories.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#f1ebff] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600">
                🗂️
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Total Sub Categories</p>
                <p className="mt-0.5 text-2xl font-extrabold text-slate-900">
                  {subCategories.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#e6f8ec] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                📝
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Total Mock Tests</p>
                <p className="mt-0.5 text-2xl font-extrabold text-slate-900">392</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#fff0e1] p-4 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                ❓
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Total PYQ Questions</p>
                <p className="mt-0.5 text-2xl font-extrabold text-slate-900">1,28,450</p>
              </div>
            </div>
          </div>

          {/* Categories or Sub Categories List */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <span className="text-lg">
                  {activeTab === "categories" ? "📁" : "🗂️"}
                </span>
                <h2 className="text-base font-bold text-slate-800">
                  {activeTab === "categories" ? "Categories List" : "Sub Categories List"}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeTab === "subcategories" && (
                  <select
                    value={selectedParentFilter}
                    onChange={(e) => setSelectedParentFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                  >
                    <option value="All">All Categories</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                )}

                <div className="relative flex-1 sm:w-56">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      activeTab === "categories"
                        ? "Search category..."
                        : "Search sub-category..."
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-3.5 pr-9 text-xs text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                  />
                  <svg
                    className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>

                {activeTab === "categories" && (
                  <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      aria-label="Grid view"
                      className={`p-2 text-xs transition ${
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
                      aria-label="List view"
                      className={`p-2 text-xs transition ${
                        viewMode === "list"
                          ? "bg-indigo-600 text-white"
                          : "text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      ☰
                    </button>
                  </div>
                )}
              </div>
            </div>

            {activeTab === "categories" ? (
              viewMode === "list" ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                        <th className="py-3 pr-3">#</th>
                        <th className="py-3 pr-4">Category (Exam)</th>
                        <th className="py-3 px-3 text-center">Icon</th>
                        <th className="py-3 px-3">Sub Categories</th>
                        <th className="py-3 px-3 text-center">Mock Tests</th>
                        <th className="py-3 px-3 text-center">PYQ Questions</th>
                        <th className="py-3 px-3 text-center">Status</th>
                        <th className="py-3 pl-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredCategories.map((cat, idx) => (
                        <tr key={cat.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 pr-3 font-medium text-slate-500">
                            {idx + 1}
                          </td>

                          <td className="py-3.5 pr-4">
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-base ${cat.badgeBg}`}
                              >
                                {cat.badgeEmoji}
                              </div>
                              <div>
                                <div className="text-sm font-bold text-slate-800">
                                  {cat.name}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  {cat.subtitle}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-3 text-center">
                            <span
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm ${cat.iconBg}`}
                            >
                              {cat.badgeEmoji}
                            </span>
                          </td>

                          <td className="py-3.5 px-3">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedParentFilter(cat.name);
                                setActiveTab("subcategories");
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                            >
                              <span>{getSubCountForCategory(cat.name)} Sub Categories</span>
                              <span className="text-slate-400">⌄</span>
                            </button>
                          </td>

                          <td className="py-3.5 px-3 text-center font-semibold text-slate-700">
                            {cat.mockTests}
                          </td>

                          <td className="py-3.5 px-3 text-center font-semibold text-slate-700">
                            {cat.pyqQuestions}
                          </td>

                          <td className="py-3.5 px-3 text-center">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                cat.status === "Active"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  cat.status === "Active" ? "bg-emerald-500" : "bg-slate-400"
                                }`}
                              />
                              {cat.status}
                            </span>
                          </td>

                          <td className="py-3.5 pl-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditCategoryModal(cat)}
                                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50/50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 transition hover:bg-indigo-100"
                              >
                                ✎ Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50/50 px-2.5 py-1 text-[11px] font-semibold text-red-600 transition hover:bg-red-100"
                              >
                                🗑 Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-xl border border-slate-200 p-4 transition hover:shadow-sm"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full border text-lg ${cat.badgeBg}`}
                          >
                            {cat.badgeEmoji}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-slate-800">{cat.name}</h3>
                            <p className="text-[11px] text-slate-500">{cat.subtitle}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                          {cat.status}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedParentFilter(cat.name);
                            setActiveTab("subcategories");
                          }}
                          className="font-semibold text-indigo-600 hover:underline"
                        >
                          {getSubCountForCategory(cat.name)} Sub Categories
                        </button>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => openEditCategoryModal(cat)}
                            className="text-indigo-600 hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(cat.id)}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                      <th className="py-3 pr-3">#</th>
                      <th className="py-3 pr-4">Sub Category</th>
                      <th className="py-3 px-3">Parent Category</th>
                      <th className="py-3 px-3 text-center">Mock Tests</th>
                      <th className="py-3 px-3 text-center">PYQ Questions</th>
                      <th className="py-3 px-3 text-center">Status</th>
                      <th className="py-3 pl-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSubCategories.map((sub, idx) => (
                      <tr key={sub.id} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-3 font-medium text-slate-500">{idx + 1}</td>
                        <td className="py-3 pr-4 font-bold text-slate-800">{sub.name}</td>
                        <td className="py-3 px-3">
                          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                            {sub.parentCategory}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-semibold text-slate-700">
                          {sub.mockTests}
                        </td>
                        <td className="py-3 px-3 text-center font-semibold text-slate-700">
                          {sub.pyqQuestions}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditSubModal(sub)}
                              className="rounded-lg border border-indigo-200 bg-indigo-50/50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 hover:bg-indigo-100"
                            >
                              ✎ Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSubCategory(sub.id)}
                              className="rounded-lg border border-red-200 bg-red-50/50 px-2.5 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-100"
                            >
                              🗑 Delete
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
        </main>
      </div>

      {/* Add/Edit Category Modal */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">
              {editingCategory ? "Edit Category" : "Add New Category"}
            </h3>
            <form onSubmit={handleSaveCategory} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Defence"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Description / Subtitle
                </label>
                <input
                  type="text"
                  value={catSubtitle}
                  onChange={(e) => setCatSubtitle(e.target.value)}
                  placeholder="e.g. NDA, CDS, AFCAT Exams"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Icon (Emoji)
                  </label>
                  <input
                    type="text"
                    value={catEmoji}
                    onChange={(e) => setCatEmoji(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Status
                  </label>
                  <select
                    value={catStatus}
                    onChange={(e) => setCatStatus(e.target.value as "Active" | "Inactive")}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105"
                >
                  {editingCategory ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add/Edit Sub Category Modal */}
      {subModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">
              {editingSub ? "Edit Sub Category" : "Add New Sub Category"}
            </h3>
            <form onSubmit={handleSaveSubCategory} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Sub Category Name
                </label>
                <input
                  type="text"
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="e.g. CPO"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Parent Category
                  </label>
                  <select
                    value={subParent}
                    onChange={(e) => setSubParent(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Status
                  </label>
                  <select
                    value={subStatus}
                    onChange={(e) => setSubStatus(e.target.value as "Active" | "Inactive")}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setSubModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105"
                >
                  {editingSub ? "Save Changes" : "Create Sub Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
