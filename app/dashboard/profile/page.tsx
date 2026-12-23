"use client";

import { UserRound } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import ProfileForm from "@/components/dashboard/ProfileForm";
import ChangePasswordForm from "@/components/dashboard/ChangePasswordForm";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="rounded-3xl border border-violet-100 bg-white p-5 sm:p-7">
        <UserRound aria-hidden="true" className="mb-3 size-6 text-primary" />
        <h1 className="font-heading text-3xl font-bold sm:text-4xl">
          My profile
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Manage your personal information and account security.
        </p>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <ProfileForm key={user.id} user={user} />
        <ChangePasswordForm />
      </div>
    </div>
  );
}
