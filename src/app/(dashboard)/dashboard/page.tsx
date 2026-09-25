import { redirect } from "next/navigation";
import { ROUTES } from "@/config";

/** Default dashboard destination until a real account role is available. */
export default function DashboardLandingPage() {
  redirect(ROUTES.dashboard("student"));
}
