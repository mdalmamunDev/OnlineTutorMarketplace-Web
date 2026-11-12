import type { ReactNode } from "react";
import { RequireAuth } from "@/features/auth";

/** Every `/dashboard` route requires a signed-in session. */
export default function DashboardGroupLayout({ children }: { children: ReactNode }) {
  return <RequireAuth>{children}</RequireAuth>;
}
