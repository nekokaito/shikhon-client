"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, FolderOpen } from "lucide-react";
import { isAxiosError } from "axios";
import { toast } from "sonner";

import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import CategoryForm from "@/components/dashboard/CategoryForm";
import DashboardSearch from "@/components/dashboard/DashboardSearch";

import type { Category, CategoryFormData } from "@/types/category";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      setLoading(true);
      setError(false);

      try {
        const { data } = await api.get<Category[]>("/categories", {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setCategories(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => controller.abort();
  }, [retry]);

  function openCreateForm() {
    setEditing(null);
    setShowForm(true);
  }

  function openEditForm(category: Category) {
    setEditing(category);
    setShowForm(true);
  }

  function closeForm() {
    setEditing(null);
    setShowForm(false);
  }

  async function saveCategory(formData: CategoryFormData) {
    if (saving || deleting !== null) return;

    setSaving(true);

    try {
      const { data } = editing
        ? await api.put<Category>(`/categories/${editing.id}`, formData)
        : await api.post<Category>("/categories", formData);

      setCategories((previous) => {
        const updated = editing
          ? previous.map((item) => (item.id === editing.id ? data : item))
          : [...previous, data];

        return updated.sort((a, b) => a.name.localeCompare(b.name));
      });

      toast.success(editing ? "Category updated" : "Category created");

      closeForm();
    } catch (error) {
      toast.error(
        isAxiosError(error)
          ? error.response?.data?.message || "Failed to save category"
          : "Failed to save category",
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteCategory(category: Category) {
    if (saving || deleting !== null) return;

    if (!window.confirm(`Delete "${category.name}"?`)) return;

    setDeleting(category.id);

    try {
      await api.delete(`/categories/${category.id}`);

      setCategories((previous) =>
        previous.filter((item) => item.id !== category.id),
      );

      if (editing?.id === category.id) {
        closeForm();
      }

      toast.success("Category deleted");
    } catch (error) {
      toast.error(
        isAxiosError(error)
          ? error.response?.data?.message || "Failed to delete category"
          : "Failed to delete category",
      );
    } finally {
      setDeleting(null);
    }
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm) ||
      category.slug.toLowerCase().includes(searchTerm),
  );

  const busy = saving || deleting !== null;

  function categoryActions(category: Category) {
    return (
      <>
        <Button
          size="sm"
          variant="outline"
          disabled={busy}
          onClick={() => openEditForm(category)}
        >
          <Pencil className="size-4" />
          Edit
        </Button>
        <Button
          size="sm"
          variant="destructive"
          disabled={busy}
          onClick={() => deleteCategory(category)}
        >
          <Trash2 className="size-4" />
          {deleting === category.id ? "Deleting..." : "Delete"}
        </Button>
      </>
    );
  }

  if (loading) {
    return (
      <p className="py-10 text-center text-muted-foreground">
        Loading categories...
      </p>
    );
  }

  if (error) {
    return (
      <div className="space-y-3 py-10 text-center">
        <p className="text-muted-foreground">Failed to load categories.</p>

        <Button
          variant="outline"
          onClick={() => setRetry((previous) => previous + 1)}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Categories</h1>

          <p className="text-sm text-muted-foreground">
            Organize and manage course categories.
          </p>
        </div>

        <Button onClick={openCreateForm} disabled={busy || showForm}>
          <Plus className="size-4" />
          Add category
        </Button>
      </div>

      {/* Statistics */}
      <div className="max-w-xs space-y-3 rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Total categories</p>

          <FolderOpen className="size-5 text-primary" />
        </div>

        <p className="text-2xl font-semibold">{categories.length}</p>
      </div>

      {/* Create and edit form */}
      {showForm && (
        <CategoryForm
          key={editing?.id ?? "new"}
          category={editing}
          saving={busy}
          onSubmit={saveCategory}
          onCancel={closeForm}
        />
      )}

      {/* Search */}
      <div className="max-w-md py-1">
        <DashboardSearch
          aria-label="Search categories"
          placeholder="Search categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredCategories.length === 0 ? (
        <p className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
          No categories found.
        </p>
      ) : (
        <>
          <ul
            role="list"
            aria-label="Categories"
            className="grid gap-4 sm:grid-cols-2 xl:hidden"
          >
            {filteredCategories.map((category) => (
              <li key={category.id} className="min-w-0">
                <Card className="h-full">
                  <CardHeader className="flex-1 wrap-anywhere">
                    <h2 className="text-base font-semibold">{category.name}</h2>
                    <p className="text-muted-foreground">
                      Slug: {category.slug}
                    </p>
                  </CardHeader>
                  <CardFooter className="flex-wrap gap-2">
                    {categoryActions(category)}
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ul>

          <div className="hidden overflow-x-auto rounded-xl border bg-card xl:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Slug</th>
                  <th className="p-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCategories.map((category) => (
                  <tr
                    key={category.id}
                    className="border-b last:border-0 hover:bg-muted/30"
                  >
                    <td className="p-4 font-medium">{category.name}</td>

                    <td className="p-4 text-muted-foreground">
                      {category.slug}
                    </td>

                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        {categoryActions(category)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <p className="text-sm text-muted-foreground">
        Showing {filteredCategories.length} of {categories.length} categories
      </p>
    </div>
  );
}
