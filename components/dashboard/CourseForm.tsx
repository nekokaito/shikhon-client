"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Upload } from "lucide-react";
import { toast } from "sonner";

import api from "@/lib/axios";
import { publicMediaUrl } from "@/lib/courses";
import CourseThumbnail from "@/components/courses/CourseThumbnail";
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

const thumbnailTypes = ["image/jpeg", "image/png", "image/webp"];
const maxThumbnailSize = 3 * 1024 * 1024;

export default function CourseForm({ course }: { course?: Course }) {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryError, setCategoryError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [thumbnail, setThumbnail] = useState<{
    file: File;
    previewUrl: string;
    uploadedUrl?: string;
  } | null>(null);
  const [thumbnailError, setThumbnailError] = useState("");
  const previewUrl = thumbnail?.previewUrl;

  const [form, setForm] = useState<CourseFormData>({
    title: course?.title ?? "",
    slug: course?.slug ?? "",
    description: course?.description ?? "",
    category_id: course?.category_id ?? "",
    price: Number(course?.price ?? 0),
    level: course?.level ?? "beginner",
    status: course?.status ?? "draft",
  });

  useEffect(() => {
    if (previewUrl) return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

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

  function handleThumbnailChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    // The filename is displayed from state so the same file can be selected again.
    event.currentTarget.value = "";

    if (
      !thumbnailTypes.includes(file.type) ||
      file.size === 0 ||
      file.size > maxThumbnailSize
    ) {
      setThumbnailError("Choose a JPG, PNG or WebP image up to 3 MB.");
      return;
    }

    setThumbnailError("");
    setThumbnail({ file, previewUrl: URL.createObjectURL(file) });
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

    setSaving(true);

    try {
      let thumbnailUrl = thumbnail?.uploadedUrl;

      if (thumbnail && !thumbnailUrl) {
        const formData = new FormData();
        formData.append("image", thumbnail.file);

        const { data } = await api.post<{ image_url: string }>(
          "/uploads/image",
          formData,
        );

        if (
          typeof data.image_url !== "string" ||
          !publicMediaUrl(data.image_url)
        ) {
          toast.error("The upload did not return a valid image URL");
          return;
        }

        thumbnailUrl = data.image_url;
        setThumbnail({ ...thumbnail, uploadedUrl: thumbnailUrl });
      }

      const payload = {
        ...form,
        title: form.title.trim(),
        slug: form.slug.trim(),
        description: form.description.trim(),
      };

      if (course) {
        await api.put(`/courses/${course.id}`, {
          ...payload,
          thumbnail_url: thumbnailUrl,
        });
      } else {
        await api.post("/courses", {
          ...payload,
          thumbnail_url: thumbnailUrl ?? null,
        });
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

  const selectClass =
    "h-10 w-full rounded-lg border bg-muted/40 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30";
  const hasThumbnail = Boolean(previewUrl || course?.thumbnail_url);

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-6 rounded-2xl border bg-white p-4 shadow-sm sm:p-6"
    >
      <fieldset disabled={saving} className="space-y-6">
        {/* Thumbnail */}
        <div className="grid gap-4 rounded-xl border bg-muted p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center sm:p-4">
          <div className="overflow-hidden rounded-lg border bg-white">
            <CourseThumbnail
              url={course?.thumbnail_url ?? null}
              previewUrl={previewUrl}
              alt={
                previewUrl
                  ? "Selected thumbnail preview"
                  : "Current course thumbnail"
              }
            />
          </div>

          <div className="min-w-0 space-y-2">
            <p id="thumbnail-label" className="text-sm font-medium">
              Course Thumbnail
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="thumbnail"
                type="file"
                accept={thumbnailTypes.join(",")}
                aria-labelledby="thumbnail-label"
                aria-describedby={
                  thumbnailError
                    ? "thumbnail-help thumbnail-error"
                    : "thumbnail-help"
                }
                aria-invalid={Boolean(thumbnailError)}
                className="peer sr-only"
                onChange={handleThumbnailChange}
              />
              <Label
                htmlFor="thumbnail"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-primary/20 bg-white px-3 py-2 text-primary hover:bg-primary/5 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:pointer-events-none peer-disabled:opacity-50"
              >
                <Upload className="size-4" aria-hidden="true" />
                {hasThumbnail ? "Change image" : "Choose image"}
              </Label>
              {thumbnail && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setThumbnail(null);
                    setThumbnailError("");
                  }}
                >
                  Undo selection
                </Button>
              )}
            </div>
            {thumbnail && (
              <p
                className="truncate text-sm font-medium"
                title={thumbnail.file.name}
                aria-live="polite"
              >
                {thumbnail.file.name}
              </p>
            )}
            <p id="thumbnail-help" className="text-xs text-slate-600">
              JPG, PNG or WebP. Maximum 3 MB.
            </p>
            {thumbnailError && (
              <p
                id="thumbnail-error"
                className="text-sm text-red-600"
                role="alert"
              >
                {thumbnailError}
              </p>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Course Title</Label>

          <Input
            id="title"
            className="h-10"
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
            className="h-10"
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
            className="w-full rounded-lg border p-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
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
              className="h-10"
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
