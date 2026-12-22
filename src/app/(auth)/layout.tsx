import type { ReactNode } from "react";
import { AuthErrorToast } from "@/components/auth/auth-error-toast";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#F7F3FC] px-4 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-[#A66BD2]/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-[#A66BD2]/15 blur-3xl"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-xl shadow-[#A66BD2]/10 sm:p-8">
        <AuthErrorToast />
        {children}
      </div>
    </main>
  );
}
