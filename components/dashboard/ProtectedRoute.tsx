"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

import LoadingSpinner from "./LoadingSpinner";
import useAuth from "@/hooks/useAuth";
import type { Role } from "@/types/auth";

type Props = {
  children: ReactNode;
  role?: Role;
};

function ProtectedRouteContent({ children, role }: Props) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      const next = pathname + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(next)}`);
      return;
    }

    if (role && user.role !== role) {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [user, loading, role, router, pathname]);

  if (loading || !user || (role && user.role !== role)) {
    return <LoadingSpinner heightClass="min-h-screen" />;
  }

  return children;
}

export default function ProtectedRoute(props: Props) {
  return (
    <Suspense fallback={<LoadingSpinner heightClass="min-h-screen" />}>
      <ProtectedRouteContent {...props} />
    </Suspense>
  );
}
