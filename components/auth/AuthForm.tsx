"use client";

import {
  useState,
  type ComponentProps,
  type FormEventHandler,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";

import GoogleLoginButton from "@/components/auth/GoogleLoginButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthFormProps = {
  title: string;
  description: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  submitLabel: string;
  pendingLabel: string;
  loading: boolean;
  alternate: { prompt: string; href: string; label: string };
  children: ReactNode;
};

export function AuthForm({
  title,
  description,
  onSubmit,
  submitLabel,
  pendingLabel,
  loading,
  alternate,
  children,
}: AuthFormProps) {
  return (
    <>
      <header>
        <h1 className="font-(family-name:--font-bubblegum-sans) text-4xl sm:text-5xl">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      </header>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        {children}
        <Button
          type="submit"
          className="h-11 w-full gap-2 rounded-xl font-semibold [--ring:var(--color-violet-500)]"
          disabled={loading}
        >
          {loading ? pendingLabel : submitLabel}
          {loading ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <ArrowRight aria-hidden="true" className="size-4" />
          )}
        </Button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs text-slate-500">
        <span aria-hidden="true" className="h-px flex-1 bg-violet-100" />
        or
        <span aria-hidden="true" className="h-px flex-1 bg-violet-100" />
      </div>

      <div className="flex justify-center">
        <GoogleLoginButton />
      </div>

      <p className="mt-5 text-center text-sm text-slate-600">
        {alternate.prompt}{" "}
        <Link
          href={alternate.href}
          className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
        >
          {alternate.label}
        </Link>
      </p>
    </>
  );
}

export function AuthInput({
  className,
  ...props
}: ComponentProps<typeof Input>) {
  return (
    <Input
      className={`h-11 rounded-xl bg-violet-50/50 px-3 [--input:var(--color-violet-200)] [--ring:var(--color-violet-500)] ${className ?? ""}`}
      {...props}
    />
  );
}

export function AuthPasswordInput({
  id,
  minLength,
  ...props
}: Omit<ComponentProps<typeof Input>, "type" | "className"> & { id: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const hintId = minLength ? `${id}-hint` : undefined;

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Password</Label>
      <div className="relative">
        <AuthInput
          {...props}
          id={id}
          type={showPassword ? "text" : "password"}
          className="pr-11"
          minLength={minLength}
          aria-describedby={hintId}
        />
        <button
          type="button"
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-controls={id}
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center rounded-xl text-slate-500 hover:text-violet-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-600"
        >
          {showPassword ? (
            <EyeOff aria-hidden="true" size={18} />
          ) : (
            <Eye aria-hidden="true" size={18} />
          )}
        </button>
      </div>
      {minLength && (
        <p id={hintId} className="text-xs text-slate-600">
          At least {minLength} characters.
        </p>
      )}
    </div>
  );
}
