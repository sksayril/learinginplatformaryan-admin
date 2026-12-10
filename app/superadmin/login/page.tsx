import type { Metadata } from "next";
import LoginBrandingPanel from "@/components/superadmin/auth/LoginBrandingPanel";
import LoginFormCard from "@/components/superadmin/auth/LoginFormCard";

export const metadata: Metadata = {
  title: "Super Admin Login | ExamPrep",
  description: "Login to your ExamPrep Super Admin console",
};

export default function SuperAdminLoginPage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f2465] via-[#1b2b7a] to-[#3c1d7a] px-4 py-8 sm:px-8">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-3xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Branding & Illustration */}
        <section className="lg:col-span-7">
          <LoginBrandingPanel />
        </section>

        {/* Right Login Card */}
        <section className="flex justify-center lg:col-span-5 lg:justify-end">
          <LoginFormCard />
        </section>
      </div>
    </main>
  );
}
