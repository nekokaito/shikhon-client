import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Category } from "@/types/course";

export const defaultCourseFilters = {
  search: "",
  category: "",
  level: "",
  sort: "latest",
};

type Filters = typeof defaultCourseFilters;
const selectClass =
  "h-11 w-full rounded-xl border border-border bg-white px-3 text-base transition-colors outline-none hover:border-primary/40 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 md:text-sm";

export default function CourseFilters({
  filters,
  categories,
  onChange,
  onClear,
}: {
  filters: Filters;
  categories: Category[];
  onChange: (field: keyof Filters, value: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="grid gap-4 rounded-3xl border border-primary/15 bg-white p-4 shadow-sm shadow-violet-950/5 sm:grid-cols-2 sm:p-5 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:items-end">
      <div className="space-y-2 sm:col-span-2 lg:col-span-1">
        <Label htmlFor="course-search">Search courses</Label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-primary"
          />
          <Input
            id="course-search"
            type="search"
            value={filters.search}
            onChange={(event) => onChange("search", event.target.value)}
            maxLength={200}
            placeholder="Search by course title"
            className="h-11 rounded-xl border-border bg-white pl-10 hover:border-primary/40 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          />
        </div>
      </div>
      <div className="min-w-0 space-y-2">
        <Label htmlFor="course-category">Category</Label>
        <select
          id="course-category"
          className={selectClass}
          value={filters.category}
          onChange={(event) => onChange("category", event.target.value)}
        >
          <option value="">All categories</option>
          {categories.map(({ slug, name }) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <div className="min-w-0 space-y-2">
        <Label htmlFor="course-level">Difficulty</Label>
        <select
          id="course-level"
          className={selectClass}
          value={filters.level}
          onChange={(event) => onChange("level", event.target.value)}
        >
          <option value="">All levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>
      <div className="min-w-0 space-y-2">
        <Label htmlFor="course-sort">Sort by</Label>
        <select
          id="course-sort"
          className={selectClass}
          value={filters.sort}
          onChange={(event) => onChange("sort", event.target.value)}
        >
          <option value="latest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>
      <Button
        variant="outline"
        className="h-11 rounded-xl border-primary/20 px-4 font-semibold text-primary hover:bg-violet-50 hover:text-primary"
        onClick={onClear}
      >
        Clear filters
      </Button>
    </div>
  );
}
