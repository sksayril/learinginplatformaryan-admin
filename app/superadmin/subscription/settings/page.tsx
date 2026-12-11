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

export default function TransactionSettingsPage() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [activeTab, setActiveTab] = useState("Payment Gateways");

  // Razorpay
  const [rzpEnabled, setRzpEnabled] = useState(true);
  const [rzpMode, setRzpMode] = useState<"test" | "live">("live");
  const [rzpShowSecret, setRzpShowSecret] = useState(false);

  // Stripe
  const [stripeEnabled, setStripeEnabled] = useState(true);
  const [stripeMode, setStripeMode] = useState<"test" | "live">("live");
  const [stripeShowSecret, setStripeShowSecret] = useState(false);

  // UPI
  const [upiEnabled, setUpiEnabled] = useState(false);

  // Webhook
  const [webhookUrl] = useState("https://examprep.com/api/payment/webhook");
  const [showWebhookSecret, setShowWebhookSecret] = useState(false);

  // Invoice & Billing
  const [invoicePrefix, setInvoicePrefix] = useState("EXM");
  const [nextInvoiceNo, setNextInvoiceNo] = useState("1001");
  const [companyName, setCompanyName] = useState("ExamPrep EduTech");
  const [autoInvoice, setAutoInvoice] = useState(true);
  const [sendReceipt, setSendReceipt] = useState(true);
  const [allowDownload, setAllowDownload] = useState(true);

  // Transaction Rules
  const [verification, setVerification] = useState("Automatic (Webhook)");
  const [expiryTime, setExpiryTime] = useState("30 Minutes");
  const [retryLimit, setRetryLimit] = useState("3 Times");
  const [allowPartial, setAllowPartial] = useState(true);
  const [enableRefunds, setEnableRefunds] = useState(true);
  const [enablePromo, setEnablePromo] = useState(false);

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.replace("/superadmin/login");
      return;
    }
    fetch("/api/superadmin/subscription/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          const s = data.settings;
          setRzpEnabled(s.rzpEnabled ?? true);
          setRzpMode(s.rzpMode ?? "live");
          setStripeEnabled(s.stripeEnabled ?? true);
          setStripeMode(s.stripeMode ?? "live");
          setUpiEnabled(s.upiEnabled ?? false);
          setInvoicePrefix(s.invoicePrefix ?? "EXM");
          setNextInvoiceNo(s.nextInvoiceNo ?? "1001");
          setCompanyName(s.companyName ?? "ExamPrep EduTech");
          setAutoInvoice(s.autoInvoice ?? true);
          setSendReceipt(s.sendReceipt ?? true);
          setAllowDownload(s.allowDownload ?? true);
          setVerification(s.verification ?? "Automatic (Webhook)");
          setExpiryTime(s.expiryTime ?? "30 Minutes");
          setRetryLimit(s.retryLimit ?? "3 Times");
          setAllowPartial(s.allowPartial ?? true);
          setEnableRefunds(s.enableRefunds ?? true);
          setEnablePromo(s.enablePromo ?? false);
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

  const showToast = (msg: string) => {
    toast.info(msg);
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/superadmin/subscription/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rzpEnabled,
          rzpMode,
          stripeEnabled,
          stripeMode,
          upiEnabled,
          webhookUrl,
          invoicePrefix,
          nextInvoiceNo,
          companyName,
          autoInvoice,
          sendReceipt,
          allowDownload,
          verification,
          expiryTime,
          retryLimit,
          allowPartial,
          enableRefunds,
          enablePromo,
        }),
      });
      if (!res.ok) {
        toast.error("Failed to save transaction settings.");
        return;
      }
      toast.success("Transaction settings saved to MongoDB!");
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
          searchPlaceholder="Search users, transactions, plans..."
        />

        <main className="flex-1 space-y-5 p-4 sm:p-6">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/superadmin/dashboard" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>›</span>
            <Link href="/superadmin/subscription/plans" className="hover:text-indigo-600">
              Subscription
            </Link>
            <span>›</span>
            <span className="font-semibold text-slate-800">Transaction Settings</span>
          </nav>

          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600">
              ⚙️
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Transaction Settings
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Configure payment gateways, webhook, invoice and transaction rules.
              </p>
            </div>
          </div>

          {/* Horizontal Tabs */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs">
            {[
              { label: "Payment Gateways", icon: "💳" },
              { label: "Webhook & API", icon: "🔗" },
              { label: "Invoice & Billing", icon: "🧾" },
              { label: "Transaction Rules", icon: "🛡️" },
              { label: "Notification", icon: "🔔" },
              { label: "Currency & Tax", icon: "🌐" },
            ].map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(tab.label)}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === tab.label
                    ? "bg-gradient-to-r from-[#4f46e5] to-[#6366f1] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Main 2-Column Layout */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left 6 Columns: Payment Gateways */}
            <div className="space-y-4 xl:col-span-6">
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-4">
                <div>
                  <h2 className="text-sm font-bold text-slate-800">💳 Payment Gateways</h2>
                  <p className="text-[11px] text-slate-500">
                    Enable and configure payment methods for subscription payments.
                  </p>
                </div>

                {/* Razorpay */}
                <div className="rounded-xl border border-slate-200 p-4 text-xs space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-blue-700">Razorpay</span>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                          ✓ Connected
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Accept payments via Cards, UPI, NetBanking &amp; Wallets.
                      </p>
                    </div>
                    <ToggleSwitch checked={rzpEnabled} onChange={setRzpEnabled} />
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Key ID <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        defaultValue="rzp_test_******************"
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Key Secret <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type={rzpShowSecret ? "text" : "password"}
                          defaultValue="secret_key_123456"
                          className="w-full rounded-lg border border-slate-200 px-3 py-1.5 pr-8 outline-none focus:border-indigo-500"
                        />
                        <button
                          type="button"
                          onClick={() => setRzpShowSecret((s) => !s)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                        >
                          👁
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <span className="font-semibold text-slate-600">Mode</span>
                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="rzp-mode"
                        checked={rzpMode === "test"}
                        onChange={() => setRzpMode("test")}
                        className="accent-violet-600"
                      />
                      Test (Sandbox)
                    </label>
                    <label className="flex cursor-pointer items-center gap-1.5 font-semibold text-violet-700">
                      <input
                        type="radio"
                        name="rzp-mode"
                        checked={rzpMode === "live"}
                        onChange={() => setRzpMode("live")}
                        className="accent-violet-600"
                      />
                      Live (Production)
                    </label>
                  </div>
                </div>

                {/* Stripe */}
                <div className="rounded-xl border border-slate-200 p-4 text-xs space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-indigo-700">Stripe</span>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                          ✓ Connected
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Accept international &amp; domestic card payments.
                      </p>
                    </div>
                    <ToggleSwitch checked={stripeEnabled} onChange={setStripeEnabled} />
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Publishable Key <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        defaultValue="pk_test_******************"
                        className="w-full rounded-lg border border-slate-200 px-3 py-1.5 outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">
                        Secret Key <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type={stripeShowSecret ? "text" : "password"}
                          defaultValue="sk_test_123456"
                          className="w-full rounded-lg border border-slate-200 px-3 py-1.5 pr-8 outline-none focus:border-indigo-500"
                        />
                        <button
                          type="button"
                          onClick={() => setStripeShowSecret((s) => !s)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                        >
                          👁
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <span className="font-semibold text-slate-600">Mode</span>
                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="stripe-mode"
                        checked={stripeMode === "test"}
                        onChange={() => setStripeMode("test")}
                        className="accent-violet-600"
                      />
                      Test (Sandbox)
                    </label>
                    <label className="flex cursor-pointer items-center gap-1.5 font-semibold text-violet-700">
                      <input
                        type="radio"
                        name="stripe-mode"
                        checked={stripeMode === "live"}
                        onChange={() => setStripeMode("live")}
                        className="accent-violet-600"
                      />
                      Live (Production)
                    </label>
                  </div>
                </div>

                {/* UPI (Manual) */}
                <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-slate-800">UPI (Manual)</span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                        Not Configured
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Show UPI QR / UPI ID for manual payment verification.
                    </p>
                  </div>
                  <ToggleSwitch checked={upiEnabled} onChange={setUpiEnabled} />
                </div>
              </section>
            </div>

            {/* Right 6 Columns */}
            <div className="space-y-4 xl:col-span-6">
              {/* Webhook & API */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs text-xs space-y-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-800">🔗 Webhook &amp; API</h2>
                  <p className="text-[11px] text-slate-500">
                    Configure webhook to automatically update payment status.
                  </p>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Webhook URL</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={webhookUrl}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(webhookUrl);
                        showToast("Webhook URL copied!");
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-2 font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      ❐
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Webhook Secret (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type={showWebhookSecret ? "text" : "password"}
                      defaultValue="whsec_examprep_123456"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-8 outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowWebhookSecret((s) => !s)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      👁
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700">
                  <span>✓ Webhook is active and receiving events.</span>
                  <button
                    type="button"
                    onClick={() => showToast("Viewing webhook logs...")}
                    className="text-indigo-600 hover:underline"
                  >
                    View Logs ↗
                  </button>
                </div>
              </section>

              {/* Invoice & Billing */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs text-xs space-y-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-800">🧾 Invoice &amp; Billing</h2>
                  <p className="text-[11px] text-slate-500">
                    Configure invoice, receipt and billing details.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Invoice Prefix
                    </label>
                    <input
                      type="text"
                      value={invoicePrefix}
                      onChange={(e) => setInvoicePrefix(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Next Invoice No.
                    </label>
                    <input
                      type="text"
                      value={nextInvoiceNo}
                      onChange={(e) => setNextInvoiceNo(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-1.5 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <ToggleSwitch checked={autoInvoice} onChange={setAutoInvoice} />
                    Auto Generate Invoice
                  </label>
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <ToggleSwitch checked={sendReceipt} onChange={setSendReceipt} />
                    Send Receipt to User (Email)
                  </label>
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <ToggleSwitch checked={allowDownload} onChange={setAllowDownload} />
                    Allow Invoice Download
                  </label>
                </div>
              </section>

              {/* Transaction Rules */}
              <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs text-xs space-y-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-800">🎛️ Transaction Rules</h2>
                  <p className="text-[11px] text-slate-500">
                    Define transaction behavior and payment validation rules.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Payment Verification
                    </label>
                    <select
                      value={verification}
                      onChange={(e) => setVerification(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:border-indigo-500"
                    >
                      <option>Automatic (Webhook)</option>
                      <option>Manual Approval</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Order Expiry Time
                    </label>
                    <select
                      value={expiryTime}
                      onChange={(e) => setExpiryTime(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:border-indigo-500"
                    >
                      <option>15 Minutes</option>
                      <option>30 Minutes</option>
                      <option>60 Minutes</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      Payment Retry Limit
                    </label>
                    <select
                      value={retryLimit}
                      onChange={(e) => setRetryLimit(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:border-indigo-500"
                    >
                      <option>3 Times</option>
                      <option>5 Times</option>
                      <option>Unlimited</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <ToggleSwitch checked={allowPartial} onChange={setAllowPartial} />
                    Allow Partial Payment
                  </label>
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <ToggleSwitch checked={enableRefunds} onChange={setEnableRefunds} />
                    Enable Refunds
                  </label>
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <ToggleSwitch checked={enablePromo} onChange={setEnablePromo} />
                    Enable Gift / Promo Code
                  </label>
                </div>
              </section>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => showToast("Transaction settings reset to default.")}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
            >
              ↺ Reset to Default
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveSettings}
              className="rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#6366f1] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:brightness-105 disabled:opacity-60"
            >
              💾 {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
