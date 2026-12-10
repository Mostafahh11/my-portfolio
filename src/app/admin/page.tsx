import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getPortfolioData,
  readContactMessages,
} from "@/lib/portfolio-store";
import { AdminLogin } from "@/components/Admin/AdminLogin";
import { AdminDashboard } from "@/components/Admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Dashboard | Mostafa Hassan",
  description: "Portfolio management dashboard.",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  await connection();
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLogin />;
  }

  const [data, messages] = await Promise.all([
    getPortfolioData(),
    readContactMessages(),
  ]);

  return <AdminDashboard initialData={data} initialMessages={messages} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell">
          <p style={{ color: "var(--text-muted)" }}>Loading dashboard...</p>
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
