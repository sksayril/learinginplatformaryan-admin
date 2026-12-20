"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";

interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  logoUrl: string;
  mockTests: number;
  pyqQuestions: number;
  status: "Active" | "Inactive";
}

interface SubCategoryItem {
  id: string;
  name: string;
  parentCategoryId: string;
  parentCategoryName: string;
  logoUrl: string;
  syllabus?: string;
  examPattern?: string;
  mockTests: number;
  pyqQuestions: number;
  status: "Active" | "Inactive";
}

export default function CategoryManagementPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState<"categories" | "subcategories">("categories");
  const [selectedParentFilter, setSelectedParentFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  // Category Modal state
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);
  const [catName, setCatName] = useState("");
  const [catSubtitle, setCatSubtitle] = useState("");
  const [catLogoUrl, setCatLogoUrl] = useState("");
  const [catUploading, setCatUploading] = useState(false);
  const [catStatus, setCatStatus] = useState<"Active" | "Inactive">("Active");
  const [catSaving, setCatSaving] = useState(false);

  // SubCategory Modal state
  const [subModalOpen, setSubModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<SubCategoryItem | null>(null);
  const [subName, setSubName] = useState("");
  const [subParentId, setSubParentId] = useState("");
  const [subLogoUrl, setSubLogoUrl] = useState("");
  const [subSyllabus, setSubSyllabus] = useState("");
  const [subExamPattern, setSubExamPattern] = useState("");
  const [subUploading, setSubUploading] = useState(false);
  const [subStatus, setSubStatus] = useState<"Active" | "Inactive">("Active");
  const [subSaving, setSubSaving] = useState(false);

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
      const [catRes, subRes] = await Promise.all([
        fetch("/api/superadmin/categories"),
        fetch("/api/superadmin/subcategories"),
      ]);
      const catData = await catRes.json();
      const subData = await subRes.json();
      if (catRes.ok) setCategories(catData.categories || []);
      if (subRes.ok) setSubCategories(subData.subCategories || []);
    } catch {
      toast.error("Failed to load categories.");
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

  const uploadLogoToS3 = async (
    file: File,
    folder: string,
    setUrl: (url: string) => void,
    setUploading: (v: boolean) => void
  ) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Logo upload failed.");
        return;
      }
      setUrl(data.url);
      toast.success("Logo uploaded to S3!");
    } catch {
      toast.error("Failed to upload logo.");
    } finally {
      setUploading(false);
    }
  };

  const getSubCountForCategory = (catId: string) =>
    subCategories.filter((s) => s.parentCategoryId === catId).length;

  const openAddCategoryModal = () => {
    setEditingCategory(null);
    setCatName("");
    setCatSubtitle("");
    setCatLogoUrl("");
    setCatStatus("Active");
    setCatModalOpen(true);
  };

  const openEditCategoryModal = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setCatName(cat.name);
    setCatSubtitle(cat.subtitle);
    setCatLogoUrl(cat.logoUrl || "");
    setCatStatus(cat.status);
    setCatModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    setCatSaving(true);
    try {
      const method = editingCategory ? "PUT" : "POST";
      const payload = editingCategory
        ? {
            id: editingCategory.id,
            name: catName.trim(),
            subtitle: catSubtitle.trim(),
            logoUrl: catLogoUrl,
            status: catStatus,
          }
        : {
            name: catName.trim(),
            subtitle: catSubtitle.trim(),
            logoUrl: catLogoUrl,
            status: catStatus,
          };

      const res = await fetch("/api/superadmin/categories", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save category.");
        return;
      }

      if (editingCategory) {
        setCategories((prev) =>
          prev.map((c) => (c.id === editingCategory.id ? data.category : c))
        );
        toast.success("Category updated!");
      } else {
        setCategories((prev) => [data.category, ...prev]);
        toast.success("Category created!");
      }
      setCatModalOpen(false);
    } catch {
      toast.error("Network error while saving category.");
    } finally {
      setCatSaving(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/categories?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete category.");
        return;
      }
      setCategories((prev) => prev.filter((c) => c.id !== id));
      toast.success("Category deleted.");
    } catch {
      toast.error("Network error while deleting category.");
    }
  };

  const openAddSubModal = () => {
    if (categories.length === 0) {
      toast.error("Please create a Main Category first.");
      return;
    }
    setEditingSub(null);
    setSubName("");
    setSubParentId(categories[0].id);
    setSubLogoUrl("");
    setSubSyllabus("");
    setSubExamPattern("");
    setSubStatus("Active");
    setSubModalOpen(true);
  };

  const openEditSubModal = (sub: SubCategoryItem) => {
    setEditingSub(sub);
    setSubName(sub.name);
    setSubParentId(sub.parentCategoryId);
    setSubLogoUrl(sub.logoUrl || "");
    setSubSyllabus(sub.syllabus || "");
    setSubExamPattern(sub.examPattern || "");
    setSubStatus(sub.status);
    setSubModalOpen(true);
  };

  const handleSaveSubCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim() || !subParentId) return;
    const parentCat = categories.find((c) => c.id === subParentId);
    if (!parentCat) return;

    setSubSaving(true);
    try {
      const method = editingSub ? "PUT" : "POST";
      const payload = editingSub
        ? {
            id: editingSub.id,
            name: subName.trim(),
            parentCategoryId: parentCat.id,
            parentCategoryName: parentCat.name,
            logoUrl: subLogoUrl,
            syllabus: subSyllabus,
            examPattern: subExamPattern,
            status: subStatus,
          }
        : {
            name: subName.trim(),
            parentCategoryId: parentCat.id,
            parentCategoryName: parentCat.name,
            logoUrl: subLogoUrl,
            syllabus: subSyllabus,
            examPattern: subExamPattern,
            status: subStatus,
          };

      const res = await fetch("/api/superadmin/subcategories", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save sub-category.");
        return;
      }

      if (editingSub) {
        setSubCategories((prev) =>
          prev.map((s) => (s.id === editingSub.id ? data.subCategory : s))
        );
        toast.success("Sub Category updated!");
      } else {
        setSubCategories((prev) => [data.subCategory, ...prev]);
        toast.success("Sub Category created!");
      }
      setSubModalOpen(false);
    } catch {
      toast.error("Network error while saving sub-category.");
    } finally {
      setSubSaving(false);
    }
  };

  const handleDeleteSubCategory = async (id: string) => {
    try {
      const res = await fetch(`/api/superadmin/subcategories?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Failed to delete sub-category.");
        return;
      }
      setSubCategories((prev) => prev.filter((s) => s.id !== id));
      toast.success("Sub Category deleted.");
    } catch {
      toast.error("Network error while deleting sub-category.");
    }
  };

  const filteredCategories = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSubCategories = subCategories.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.parentCategoryName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesParent =
      selectedParentFilter === "All" || s.parentCategoryName === selectedParentFilter;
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
                📁
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Category Management
                </h1>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Create and manage exam categories and their sub-categories (MongoDB + AWS S3)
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

          {/* List Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <h2 className="text-base font-bold text-slate-800">
                {activeTab === "categories" ? "📁 Categories List" : "🗂️ Sub Categories List"}
              </h2>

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

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    activeTab === "categories"
                      ? "Search category..."
                      : "Search sub-category..."
                  }
                  className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                />

                {activeTab === "categories" && (
                  <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      className={`p-2 text-xs ${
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
                      className={`p-2 text-xs ${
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

            {loading ? (
              <div className="py-10 text-center text-xs font-medium text-slate-500">
                Loading from MongoDB...
              </div>
            ) : activeTab === "categories" ? (
              filteredCategories.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500">
                  No categories found. Click &quot;+ Add Category&quot; to create one.
                </div>
              ) : viewMode === "list" ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[740px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                        <th className="py-3 pr-3">#</th>
                        <th className="py-3 pr-4">Category (Exam)</th>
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
                          <td className="py-3.5 pr-3 font-medium text-slate-500">{idx + 1}</td>
                          <td className="py-3.5 pr-4">
                            <div className="flex items-center gap-3">
                              {cat.logoUrl ? (
                                <img
                                  src={cat.logoUrl}
                                  alt={cat.name}
                                  className="h-9 w-9 rounded-full border border-slate-200 object-cover"
                                />
                              ) : (
                                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-sm font-bold text-indigo-700">
                                  {cat.name[0]}
                                </div>
                              )}
                              <div>
                                <div className="text-sm font-bold text-slate-800">{cat.name}</div>
                                <div className="text-[11px] text-slate-500">{cat.subtitle}</div>
                              </div>
                            </div>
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
                              <span>{getSubCountForCategory(cat.id)} Sub Categories</span>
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
                              ● {cat.status}
                            </span>
                          </td>
                          <td className="py-3.5 pl-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditCategoryModal(cat)}
                                className="rounded-lg border border-indigo-200 bg-indigo-50/50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 hover:bg-indigo-100"
                              >
                                ✎ Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat.id)}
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
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCategories.map((cat) => (
                    <div key={cat.id} className="rounded-xl border border-slate-200 p-4">
                      <div className="flex items-center gap-3">
                        {cat.logoUrl ? (
                          <img
                            src={cat.logoUrl}
                            alt={cat.name}
                            className="h-10 w-10 rounded-full border border-slate-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-700">
                            {cat.name[0]}
                          </div>
                        )}
                        <div>
                          <h3 className="text-sm font-bold text-slate-800">{cat.name}</h3>
                          <p className="text-[11px] text-slate-500">{cat.subtitle}</p>
                        </div>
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
                          {getSubCountForCategory(cat.id)} Sub Categories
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
            ) : filteredSubCategories.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                No sub-categories found. Click &quot;+ Add Sub Category&quot; to create one.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                      <th className="py-3 pr-3">#</th>
                      <th className="py-3 pr-4">Sub Category</th>
                      <th className="py-3 px-3">Parent Category</th>
                      <th className="py-3 px-3 text-center">Status</th>
                      <th className="py-3 pl-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSubCategories.map((sub, idx) => (
                      <tr key={sub.id} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-3 font-medium text-slate-500">{idx + 1}</td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2.5">
                            {sub.logoUrl ? (
                              <img
                                src={sub.logoUrl}
                                alt={sub.name}
                                className="h-8 w-8 rounded-full border border-slate-200 object-cover"
                              />
                            ) : (
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">
                                {sub.name[0]}
                              </div>
                            )}
                            <span className="font-bold text-slate-800">{sub.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                            {sub.parentCategoryName}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                            ● {sub.status}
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
                <label className="mb-1 block font-semibold text-slate-700">Category Name *</label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. SSC"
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
                  placeholder="e.g. Staff Selection Commission"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Category Logo (AWS S3)
                </label>
                <div className="flex items-center gap-3">
                  {catLogoUrl && (
                    <img
                      src={catLogoUrl}
                      alt="Logo preview"
                      className="h-10 w-10 rounded-full border border-slate-200 object-cover"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) uploadLogoToS3(file, "categories", setCatLogoUrl, setCatUploading);
                    }}
                    className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                  />
                </div>
                {catUploading && (
                  <p className="mt-1 text-[11px] font-medium text-indigo-600">
                    Uploading logo to S3...
                  </p>
                )}
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Status</label>
                <select
                  value={catStatus}
                  onChange={(e) => setCatStatus(e.target.value as "Active" | "Inactive")}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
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
                  disabled={catSaving || catUploading}
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                >
                  {catSaving ? "Saving..." : editingCategory ? "Save Changes" : "Create Category"}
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
                  Parent Category *
                </label>
                <select
                  value={subParentId}
                  onChange={(e) => setSubParentId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Sub Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="e.g. CGL"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Sub Category Logo (AWS S3)
                </label>
                <div className="flex items-center gap-3">
                  {subLogoUrl && (
                    <img
                      src={subLogoUrl}
                      alt="Sub logo preview"
                      className="h-10 w-10 rounded-full border border-slate-200 object-cover"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) uploadLogoToS3(file, "subcategories", setSubLogoUrl, setSubUploading);
                    }}
                    className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                  />
                </div>
                {subUploading && (
                  <p className="mt-1 text-[11px] font-medium text-indigo-600">
                    Uploading logo to S3...
                  </p>
                )}
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Status</label>
                <select
                  value={subStatus}
                  onChange={(e) => setSubStatus(e.target.value as "Active" | "Inactive")}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Syllabus Details
                </label>
                <textarea
                  rows={3}
                  value={subSyllabus}
                  onChange={(e) => setSubSyllabus(e.target.value)}
                  placeholder="Enter subject-wise syllabus topics..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Exam Pattern Details
                </label>
                <textarea
                  rows={3}
                  value={subExamPattern}
                  onChange={(e) => setSubExamPattern(e.target.value)}
                  placeholder="e.g. 100 Questions, 200 Marks, 60 Mins, -0.50 Negative..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-500"
                />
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
                  disabled={subSaving || subUploading}
                  className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
                >
                  {subSaving ? "Saving..." : editingSub ? "Save Changes" : "Create Sub Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
