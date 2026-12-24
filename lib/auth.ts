import type { Role } from "@/types/auth";

export function getRedirectPath(role: Role) {
  const next = new URLSearchParams(window.location.search).get("next");

  if (
    next &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.includes("\\")
  ) {
    const destination = new URL(next, window.location.origin);
    const pathname = destination.pathname.replace(/\/+$/, "");
    if (
      destination.origin === window.location.origin &&
      pathname !== "/login" &&
      pathname !== "/register"
    ) {
      return next;
    }
  }

  return `/dashboard/${role}`;
}
