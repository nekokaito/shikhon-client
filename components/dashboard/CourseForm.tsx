"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";

import api from "@/lib/axios";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import LoadingSpinner from "./LoadingSpinner";

import type {
  Category,
  Course,
  CourseFormData,
  CourseLevel,
  CourseStatus,
} from "@/types/course";

export default function CourseForm({ course }: { course?: Course }) {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryError, setCategoryError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [image, setImage] = useState<File | null>(null);

  const [form, setForm] = useState<CourseFormData>({
    title: course?.title ?? "",
    slug: course?.slug ?? "",
    description: course?.description ?? "",
    category_id: course?.category_id ?? "",
    thumbnail_url: course?.thumbnail_url ?? null,
    price: Number(course?.price ?? 0),
    level: course?.level ?? "beginner",
    status: course?.status ?? "draft",
  });

  useEffect(() => {
    api
      .get<Category[]>("/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => {
        setCategoryError(true);
        toast.error("Failed to load categories");
      })
      .finally(() => setLoading(false));
  }, []);

  function updateField<K extends keyof CourseFormData>(
    key: K,
    value: CourseFormData[K],
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) return;

    if (
      !form.title.trim() ||
      !form.slug.trim() ||
      !form.description.trim() ||
      !categories.some(({ id }) => id === form.category_id) ||
      !Number.isFinite(form.price) ||
      form.price < 0
    ) {
      toast.error("Provide valid course information");
      return;
    }

    if (image && image.size > 3 * 1024 * 1024) {
      toast.error("Image must be smaller than 3 MB");
      return;
    }

    setSaving(true);

    try {
      let thumbnailUrl = form.thumbnail_url;

      if (image) {
        const formData = new FormData();
        formData.append("image", image);

        const { data } = await api.post<{ image_url: string }>(
          "/uploads/image",
          formData,
        );

        thumbnailUrl = data.image_url;

        updateField("thumbnail_url", thumbnailUrl);
        setImage(null);
      }

      const payload = {
        ...form,
        title: form.title.trim(),
        slug: form.slug.trim(),
        description: form.description.trim(),
        thumbnail_url: thumbnailUrl,
      };

      if (course) {
        await api.put(`/courses/${course.id}`, payload);
      } else {
        await api.post("/courses", payload);
      }

      toast.success(course ? "Course updated" : "Course created");

      router.push("/dashboard/instructor/courses");
    } catch (error) {
      toast.error(
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Failed to save course"
          : "Failed to save course",
      );
    } finally {
      setSaving(false);
    }
  }

  const selectClass = "h-10 w-full rounded-lg border bg-white px-3 text-sm";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-6 rounded-2xl border bg-white p-6"
    >
      <fieldset disabled={saving} className="space-y-6">
        {/* Thumbnail */}
        <div className="space-y-2">
          <Label htmlFor="thumbnail">Course Thumbnail</Label>

          {form.thumbnail_url && (
            <a
              href={form.thumbnail_url}
              target="_blank"
              rel="noreferrer"
              className="block text-sm text-primary underline"
            >
              View current thumbnail
            </a>
          )}

          <Input
            id="thumbnail"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
          />

          <p className="text-xs text-slate-500">
            JPG, PNG or WebP. Maximum 3 MB.
          </p>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Course Title</Label>

          <Input
            id="title"
            value={form.title}
            onChange={(e) => {
              const title = e.target.value;
              updateField("title", title);

              if (!course) {
                updateField(
                  "slug",
                  title
                    .toLowerCase()
                    .trim()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, ""),
                );
              }
            }}
            placeholder="Enter course title"
            required
          />
        </div>

        {/* Slug */}
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>

          <Input
            id="slug"
            value={form.slug}
            onChange={(e) => updateField("slug", e.target.value)}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            placeholder="course-url-slug"
            required
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>

          <textarea
            id="description"
            rows={5}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full rounded-lg border p-3 text-sm"
            placeholder="Describe your course"
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>

            {loading ? (
              <LoadingSpinner heightClass="h-10" />
            ) : (
              <select
                id="category"
                className={selectClass}
                value={form.category_id}
                onChange={(e) => updateField("category_id", e.target.value)}
                required
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}

            {categoryError && (
              <p className="text-xs text-red-500">
                Failed to load categories. Refresh the page.
              </p>
            )}

            {!loading && !categoryError && !categories.length && (
              <p className="text-xs text-slate-500">
                Ask an admin to create a category first.
              </p>
            )}
          </div>

          {/* Level */}
          <div className="space-y-2">
            <Label htmlFor="level">Level</Label>

            <select
              id="level"
              className={selectClass}
              value={form.level}
              onChange={(e) =>
                updateField("level", e.target.value as CourseLevel)
              }
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label htmlFor="price">Price (BDT)</Label>

            <Input
              id="price"
              type="number"
              min={0}
              step="0.01"
              value={Number.isNaN(form.price) ? "" : form.price}
              onChange={(e) => updateField("price", e.target.valueAsNumber)}
              required
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>

            <select
              id="status"
              className={selectClass}
              value={form.status}
              onChange={(e) =>
                updateField("status", e.target.value as CourseStatus)
              }
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>

              {course && <option value="archived">Archived</option>}
            </select>
          </div>
        </div>
      </fieldset>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t pt-5">
        {!saving && (
          <ButtonLink href="/dashboard/instructor/courses" variant="outline">
            Cancel
          </ButtonLink>
        )}

        <Button
          type="submit"
          disabled={
            saving || loading || categoryError || categories.length === 0
          }
        >
          {saving ? "Saving..." : course ? "Update Course" : "Create Course"}
        </Button>
      </div>
    </form>
  );
}
