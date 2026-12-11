"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "react-toastify";

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  collapsed?: boolean;
}

interface MenuGroup {
  id: string;
  label: string;
  items?: string[];
  icon: React.ReactNode;
}

const MENU_GROUPS: MenuGroup[] = [
  {
    id: "category",
    label: "Category Management",
    items: ["Categories", "Sub Categories"],
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
  },
  {
    id: "mocktest",
    label: "Mock Test",
    items: ["Manage Mock Tests", "Create Mock Test", "Mock Test Settings"],
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    id: "pyq",
    label: "PYQ Management",
    items: ["Add PYQ Question", "Manage PYQ Questions"],
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    id: "pdf",
    label: "PDF Management",
    items: ["Add PDF Paper", "Manage PDF Papers"],
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "subscription",
    label: "Subscription",
    items: ["Subscription Plans", "Transactions", "Transaction Settings"],
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "notification",
    label: "Notification",
    items: ["Push Notification", "Announcements"],
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
  {
    id: "users",
    label: "User Management",
    items: ["All Users", "Sub-admin (Roles)"],
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const GROUP_TO_MODULE: Record<string, string> = {
  category: "Category Management",
  mocktest: "Mock Test Management",
  pyq: "PYQ Management",
  pdf: "PDF Management",
  subscription: "Subscription & Plans",
  notification: "Notification & Announcements",
  users: "User Management",
  settings: "Settings (System & Integrations)",
};

export default function Sidebar({
  mobileOpen,
  onCloseMobile,
  collapsed = false,
}: SidebarProps) {
  const pathname = usePathname();
  const [isSubAdmin, setIsSubAdmin] = useState(false);
  const [permissions, setPermissions] = useState<Record<
    string,
    { view?: boolean }
  > | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const sub = sessionStorage.getItem("superadmin_is_subadmin") === "true";
      setIsSubAdmin(sub);
      const raw = sessionStorage.getItem("superadmin_permissions");
      if (raw && raw !== "null") {
        try {
          setPermissions(JSON.parse(raw));
        } catch {
          setPermissions(null);
        }
      }
    }
  }, []);

  const hasAccess = (groupId: string) => {
    if (!isSubAdmin || !permissions) return true;
    const mod = GROUP_TO_MODULE[groupId];
    if (!mod) return true;
    return !!permissions[mod]?.view;
  };
  const isDashboard = pathname === "/superadmin/dashboard";
  const isCategories = pathname?.startsWith("/superadmin/categories");
  const isManageMockTests = pathname === "/superadmin/mock-tests";
  const isCreateMockTest = pathname === "/superadmin/mock-tests/create";
  const isMockTestSettings = pathname === "/superadmin/mock-tests/settings";
  const isAddPyq = pathname === "/superadmin/pyq/add";
  const isPyq = pathname === "/superadmin/pyq";
  const isAddPdf = pathname === "/superadmin/pdfs/add";
  const isPdfs = pathname === "/superadmin/pdfs";
  const isSubPlans = pathname === "/superadmin/subscription/plans";
  const isSubTxns = pathname === "/superadmin/subscription/transactions";
  const isTxnSettings = pathname === "/superadmin/subscription/settings";
  const isNotifications = pathname === "/superadmin/notifications";
  const isAnnouncements = pathname === "/superadmin/notifications/announcements";
  const isAllUsers = pathname === "/superadmin/users";
  const isSubAdminRoles = pathname?.startsWith("/superadmin/users/roles");
  const isSubAdminUsers = pathname?.startsWith("/superadmin/users/sub-admins");

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    category: true,
    mocktest: true,
    pyq: true,
    pdf: true,
    subscription: true,
    notification: true,
    users: true,
  });

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const content = (
    <aside className="flex h-full w-64 flex-col bg-[#0b132b] text-slate-300 select-none">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 py-5">
        <Link href="/superadmin/dashboard" className="flex items-center gap-2.5">
          <svg viewBox="0 0 48 48" className="h-8 w-8">
            <polygon points="24,6 4,16 24,26 44,16" fill="#38bdf8" />
            <path d="M12 21v9c0 4 5.4 7 12 7s12-3 12-7v-9l-12 6-12-6z" fill="#ffffff" />
          </svg>
          <div>
            <div className="text-lg font-extrabold leading-none text-white">
              Exam<span className="text-sky-400">Prep</span>
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-400">
              Admin Panel
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
        >
          ✕
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 pb-6">
        {/* Dashboard Item */}
        <Link
          href="/superadmin/dashboard"
          onClick={onCloseMobile}
          className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
            isDashboard
              ? "bg-gradient-to-r from-[#4f46e5] to-[#6366f1] text-white shadow-md shadow-indigo-600/30"
              : "text-slate-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Dashboard
        </Link>

        {/* Menu Groups */}
        {MENU_GROUPS.map((group) => {
          const isOpen = !!openGroups[group.id];
          const hasItems = group.items && group.items.length > 0;
          const allowed = hasAccess(group.id);

          return (
            <div key={group.id} className="pt-1">
              <button
                type="button"
                onClick={() => {
                  if (!allowed) {
                    toast.error("You do not have permission to access this feature.");
                    return;
                  }
                  if (hasItems) toggleGroup(group.id);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] font-semibold transition ${
                  allowed
                    ? "text-slate-200 hover:bg-white/5"
                    : "cursor-not-allowed text-slate-500 opacity-75 hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-slate-400">{group.icon}</span>
                  {group.label}
                </span>
                {!allowed ? (
                  <span className="text-xs" title="Locked">
                    🔒
                  </span>
                ) : (
                  hasItems && (
                    <svg
                      className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                        isOpen ? "rotate-0" : "-rotate-90"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  )
                )}
              </button>

              {allowed && hasItems && isOpen && (
                <ul className="mt-0.5 space-y-0.5 pl-9 pr-2">
                  {group.items!.map((item) => {
                    const href =
                      item === "Categories" || item === "Sub Categories"
                        ? "/superadmin/categories"
                        : item === "Manage Mock Tests"
                        ? "/superadmin/mock-tests"
                        : item === "Create Mock Test"
                        ? "/superadmin/mock-tests/create"
                        : item === "Mock Test Settings"
                        ? "/superadmin/mock-tests/settings"
                        : item === "Add PYQ Question"
                        ? "/superadmin/pyq/add"
                        : item === "Manage PYQ Questions"
                        ? "/superadmin/pyq"
                        : item === "Add PDF Paper"
                        ? "/superadmin/pdfs/add"
                        : item === "Manage PDF Papers"
                        ? "/superadmin/pdfs"
                        : item === "Subscription Plans"
                        ? "/superadmin/subscription/plans"
                        : item === "Transactions"
                        ? "/superadmin/subscription/transactions"
                        : item === "Transaction Settings"
                        ? "/superadmin/subscription/settings"
                        : item === "Push Notification"
                        ? "/superadmin/notifications"
                        : item === "Announcements"
                        ? "/superadmin/notifications/announcements"
                        : item === "All Users"
                        ? "/superadmin/users"
                        : item === "Sub-admin (Roles)"
                        ? "/superadmin/users/roles"
                        : null;
                    const isItemActive =
                      (isCategories && item === "Categories") ||
                      (isManageMockTests && item === "Manage Mock Tests") ||
                      (isCreateMockTest && item === "Create Mock Test") ||
                      (isMockTestSettings && item === "Mock Test Settings") ||
                      (isAddPyq && item === "Add PYQ Question") ||
                      (isPyq && item === "Manage PYQ Questions") ||
                      (isAddPdf && item === "Add PDF Paper") ||
                      (isPdfs && item === "Manage PDF Papers") ||
                      (isSubPlans && item === "Subscription Plans") ||
                      (isSubTxns && item === "Transactions") ||
                      (isTxnSettings && item === "Transaction Settings") ||
                      (isNotifications && item === "Push Notification") ||
                      (isAnnouncements && item === "Announcements") ||
                      (isAllUsers && item === "All Users") ||
                      ((isSubAdminRoles || isSubAdminUsers) && item === "Sub-admin (Roles)");

                    return (
                      <li key={item}>
                        {href ? (
                          <Link
                            href={href}
                            onClick={onCloseMobile}
                            className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                              isItemActive
                                ? "bg-indigo-500/30 font-semibold text-white"
                                : "text-slate-400 hover:text-white"
                            }`}
                          >
                            <span className="h-1 w-1 rounded-full bg-current" />
                            {item}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-slate-400 transition hover:text-white"
                          >
                            <span className="h-1 w-1 rounded-full bg-slate-500" />
                            {item}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar (never scrolls with main content) */}
      <div
        className={`hidden lg:block lg:sticky lg:top-0 lg:h-screen lg:shrink-0 transition-all duration-200 ${
          collapsed ? "lg:w-0 lg:overflow-hidden" : "lg:w-64"
        }`}
      >
        {content}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
