"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { UserRound, Camera } from "lucide-react";
import { toast } from "sonner";

import api from "@/lib/axios";
import { updateProfile } from "@/lib/profile";
import useAuth from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { User } from "@/types/auth";
import Image from "next/image";

export default function ProfileForm({ user }: { user: User }) {
  const { updateUser } = useAuth();

  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const hasChanges =
    name.trim() !== user.name || avatar !== (user.avatar_url ?? "");

  async function handleUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      return toast.error("Select a JPG, PNG or WebP image");
    }

    if (file.size > 3 * 1024 * 1024) {
      return toast.error("Maximum image size is 3 MB");
    }

    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);

    try {
      const { data } = await api.post("/uploads/avatar", formData);

      setAvatar(data.image_url);
      toast.success("Photo uploaded");
    } catch {
      toast.error("Failed to upload photo");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      return toast.error("Name is required");
    }

    setSaving(true);

    try {
      const data = await updateProfile({
        name: name.trim(),
        avatar_url: avatar || null,
      });

      updateUser(data);
      setName(data.name);
      setAvatar(data.avatar_url ?? "");

      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  function resetForm() {
    setName(user.name);
    setAvatar(user.avatar_url ?? "");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-violet-100 bg-white p-4 shadow-sm shadow-violet-950/5 sm:p-6"
    >
      <h2 className="flex items-center gap-3 font-heading text-xl font-bold">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-primary">
          <UserRound aria-hidden="true" className="size-5" />
        </span>
        Personal information
      </h2>

      <div className="flex items-center gap-4 rounded-2xl bg-violet-50 p-3 sm:p-4">
        <div className="relative">
          <div className="flex size-16 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-violet-100 sm:size-24">
            {avatar ? (
              <Image
                src={avatar}
                alt="Profile picture"
                width={96}
                height={96}
                className="size-full object-cover"
              />
            ) : (
              <UserRound className="size-7 text-primary" />
            )}
          </div>

          <label
            htmlFor="avatar"
            className={`absolute bottom-0 right-0 rounded-full border bg-background p-2 transition-colors hover:bg-muted ${
              uploading || saving
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }`}
          >
            <Camera className="size-4" />
            <span className="sr-only">Change photo</span>
          </label>

          <input
            id="avatar"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            disabled={uploading || saving}
            className="sr-only"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{user.name}</h3>

          <p className="mt-1 text-xs text-muted-foreground">
            {uploading ? "Uploading photo..." : "JPG, PNG or WebP. Max 3 MB."}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          className="h-11"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={saving}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          value={user.email}
          className="h-11 bg-muted"
          disabled
        />
      </div>

      <div className="flex flex-wrap justify-end gap-3 border-t border-violet-100 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={resetForm}
          disabled={!hasChanges || saving || uploading}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={!hasChanges || saving || uploading}>
          {saving ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
