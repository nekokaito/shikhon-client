"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { isAxiosError } from "axios";
import { toast } from "sonner";

import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (newPassword.length < 6) {
      return toast.error("Password must contain at least 6 characters");
    }

    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    if (currentPassword === newPassword) {
      return toast.error("New password must be different");
    }

    setSaving(true);

    try {
      await api.put("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowPassword(false);

      toast.success("Password changed successfully");
    } catch (error) {
      toast.error(
        isAxiosError(error)
          ? error.response?.data?.message || "Failed to change password"
          : "Failed to change password",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-violet-100 bg-white p-4 shadow-sm shadow-violet-950/5 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-primary">
          <ShieldCheck aria-hidden="true" className="size-5" />
        </span>

        <div>
          <h2 className="font-heading text-xl font-bold">Change password</h2>
          <p className="text-sm text-muted-foreground">
            Keep your account secure.
          </p>
        </div>
      </div>

      <div className="space-y-2 border-t border-violet-100 pt-5">
        <Label htmlFor="current-password">Current password</Label>

        <Input
          id="current-password"
          className="h-11"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          disabled={saving}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="new-password">New password</Label>

        <Input
          id="new-password"
          className="h-11"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          disabled={saving}
          minLength={6}
          required
        />

        <p className="text-xs text-muted-foreground">At least 6 characters.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm new password</Label>

        <Input
          id="confirm-password"
          className="h-11"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={saving}
          required
        />
      </div>

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setShowPassword(!showPassword)}
        aria-pressed={showPassword}
      >
        {showPassword ? (
          <EyeOff className="size-4" />
        ) : (
          <Eye className="size-4" />
        )}

        {showPassword ? "Hide passwords" : "Show passwords"}
      </Button>

      <div className="flex justify-end border-t border-violet-100 pt-4">
        <Button
          type="submit"
          disabled={
            saving || !currentPassword || !newPassword || !confirmPassword
          }
        >
          {saving ? "Changing..." : "Change password"}
        </Button>
      </div>
    </form>
  );
}
