import type { Role } from "@/types/auth";

export function getRedirectPath(role: Role) {
  const next = new URLSearchParams(window.location.search).get("next");

  if (
    next &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.includes("\\")
  ) {
    return next;
  }

  return `/dashboard/${role}`;
}
