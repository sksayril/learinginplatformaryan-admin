"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/superadmin/layout/Sidebar";
import Topbar from "@/components/superadmin/layout/Topbar";
import StatCards from "@/components/superadmin/dashboard/StatCards";
import QuickActions from "@/components/superadmin/dashboard/QuickActions";
import RecentMockTests from "@/components/superadmin/dashboard/RecentMockTests";
import SubscriptionPlans from "@/components/superadmin/dashboard/SubscriptionPlans";
import BottomWidgets from "@/components/superadmin/dashboard/BottomWidgets";

const DATE_RANGES = ["Last 7 Days", "Last 30 Days", "Last 90 Days", "This Year"];

export default function SuperAdminDashboardPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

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

  return (
    <div className="flex min-h-screen bg-[#f4f6fb] text-slate-900">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        collapsed={sidebarCollapsed}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onToggleSidebar={handleToggleSidebar} />

        <main className="flex-1 space-y-5 p-4 sm:p-6">
          {/* Page Header */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Dashboard
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Overview of your exam platform
              </p>
            </div>

            <div className="relative self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setDateMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                <span>📅</span>
                <span>{dateRange}</span>
                <span className="text-slate-400">⌄</span>
              </button>

              {dateMenuOpen && (
                <div className="absolute right-0 z-20 mt-1.5 w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                  {DATE_RANGES.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => {
                        setDateRange(range);
                        setDateMenuOpen(false);
                      }}
                      className={`block w-full rounded-lg px-3 py-1.5 text-left text-xs font-medium transition ${
                        dateRange === range
                          ? "bg-indigo-50 font-semibold text-indigo-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 4 Stat Cards */}
          <StatCards />

          {/* Quick Actions */}
          <QuickActions />

          {/* Middle Row: Recent Mock Tests & Subscription Plans */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="xl:col-span-7">
              <RecentMockTests />
            </div>
            <div className="xl:col-span-5">
              <SubscriptionPlans />
            </div>
          </div>

          {/* Bottom Row: Category Overview, Recent PDF Uploads, Users Growth */}
          <BottomWidgets />
        </main>
      </div>
    </div>
  );
}
