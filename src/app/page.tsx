import { redirect } from "next/navigation";
import { ROUTES } from "@/config";

/**
 * The marketing home page does not exist yet (it is on the list), so `/`
 * forwards into the sign-up flow. Without this, the root URL would 404.
 *
 * Delete this file - and `ROUTES.home` usages - when the real home page lands.
 */
export default function HomePage() {
  redirect(ROUTES.register);

  return null;
}
