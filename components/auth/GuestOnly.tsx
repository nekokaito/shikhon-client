"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import LoadingSpinner from "@/components/dashboard/LoadingSpinner";
import useAuth from "@/hooks/useAuth";
import { getRedirectPath } from "@/lib/auth";

export default function GuestOnly({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.replace(getRedirectPath(user.role));
  }, [loading, user, router]);

  if (loading || user) return <LoadingSpinner heightClass="min-h-dvh" />;

  return children;
}
