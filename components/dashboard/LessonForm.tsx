"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type { Lesson, LessonFormData } from "@/types/lesson";

interface Props {
  courseId: string;
  lesson?: Lesson;
  nextPosition: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function LessonForm({
  courseId,
  lesson,
  nextPosition,
  onSuccess,
  onCancel,
}: Props) {
  const [saving, setSaving] = useState(false);

  const duration = lesson?.duration_seconds ?? 0;
  const [minutes, setMinutes] = useState(String(Math.floor(duration / 60)));
  const [seconds, setSeconds] = useState(String(duration % 60));

  const [form, setForm] = useState<Omit<LessonFormData, "duration_seconds">>({
    title: lesson?.title ?? "",
    description: lesson?.description ?? "",
    video_url: lesson?.video_url ?? "",
    position: lesson?.position ?? nextPosition,
    is_preview: lesson?.is_preview ?? false,
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.title.trim() || !form.video_url.trim()) {
      return toast.error("Title and video URL are required");
    }

    const minuteValue = Number(minutes);
    const secondValue = Number(seconds);
    const durationSeconds = minuteValue * 60 + secondValue;
    if (
      !minutes ||
      !seconds ||
      !Number.isInteger(minuteValue) ||
      minuteValue < 0 ||
      !Number.isInteger(secondValue) ||
      secondValue < 0 ||
      secondValue > 59 ||
      durationSeconds > 2_147_483_647
    ) {
      return toast.error(
        "Enter a valid duration in minutes and seconds (0–59).",
      );
    }

    setSaving(true);

    try {
      const data = {
        ...form,
        duration_seconds: durationSeconds,
        title: form.title.trim(),
        video_url: form.video_url.trim(),
      };

      if (lesson) {
        await api.put(`/lessons/${lesson.id}`, data);
      } else {
        await api.post(`/lessons/course/${courseId}`, data);
      }

      toast.success(lesson ? "Lesson updated" : "Lesson created");
      onSuccess();
    } catch {
      toast.error("Failed to save lesson");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="title">Lesson title</Label>
        <Input
          id="title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Introduction to JavaScript"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="What will students learn?"
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="video">Video URL</Label>
        <Input
          id="video"
          type="url"
          value={form.video_url}
          onChange={(e) => setForm({ ...form, video_url: e.target.value })}
          placeholder="https://..."
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <fieldset className="grid grid-cols-2 gap-4 sm:col-span-2">
          <legend className="mb-2 text-sm font-medium">Duration</legend>
          <div className="space-y-2">
            <Label htmlFor="duration-minutes">Minutes</Label>
            <Input
              id="duration-minutes"
              type="number"
              min={0}
              step={1}
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="duration-seconds">Seconds</Label>
            <Input
              id="duration-seconds"
              type="number"
              min={0}
              max={59}
              step={1}
              value={seconds}
              onChange={(e) => setSeconds(e.target.value)}
              required
            />
          </div>
        </fieldset>

        <div className="space-y-2 self-end">
          <Label htmlFor="position">Lesson position</Label>
          <Input
            id="position"
            type="number"
            min={1}
            step={1}
            value={form.position}
            onChange={(e) =>
              setForm({
                ...form,
                position: Number(e.target.value),
              })
            }
            required
          />
        </div>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.is_preview}
          onChange={(e) => setForm({ ...form, is_preview: e.target.checked })}
          className="size-4 accent-primary"
        />
        Allow students to preview this lesson for free
      </label>

      <div className="flex justify-end gap-2 border-t pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : lesson ? "Update lesson" : "Create lesson"}
        </Button>
      </div>
    </form>
  );
}
