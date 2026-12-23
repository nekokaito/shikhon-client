"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";

import useAuth from "@/hooks/useAuth";
import type { Role } from "@/types/auth";

type Props = {
  children: ReactNode;
  role?: Role;
};

function LoadingSpinner() {
  return (
    <div className="grid min-h-screen place-items-center">
      <Loader2 className="size-8 animate-spin text-primary" />
    </div>
  );
}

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
    return <LoadingSpinner />;
  }

  return children;
}

export default function ProtectedRoute(props: Props) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ProtectedRouteContent {...props} />
    </Suspense>
  );
}
