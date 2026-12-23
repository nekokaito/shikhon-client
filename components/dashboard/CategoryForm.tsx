"use client";

import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Category, CategoryFormData } from "@/types/category";

interface Props {
  category: Category | null;
  saving: boolean;
  onSubmit: (data: CategoryFormData) => void;
  onCancel: () => void;
}

function generateSlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export default function CategoryForm({
  category,
  saving,
  onSubmit,
  onCancel,
}: Props) {
  const [name, setName] = useState(category?.name || "");
  const [slug, setSlug] = useState(category?.slug || "");

  function handleNameChange(value: string) {
    setName(value);

    if (!category) {
      setSlug(generateSlug(value));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !slug.trim()) return;

    onSubmit({
      name: name.trim(),
      slug: slug.trim().toLowerCase(),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border bg-card p-5"
    >
      <h2 className="font-semibold">
        {category ? "Edit category" : "Create category"}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Category name
          </label>

          <Input
            id="name"
            placeholder="Web Development"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            disabled={saving}
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="slug" className="text-sm font-medium">
            Slug
          </label>

          <Input
            id="slug"
            placeholder="web-development"
            value={slug}
            onChange={(e) => setSlug(generateSlug(e.target.value))}
            disabled={saving}
            required
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={saving}
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={saving || !name.trim() || !slug.trim()}>
          {saving ? "Saving..." : category ? "Save changes" : "Create category"}
        </Button>
      </div>
    </form>
  );
}
