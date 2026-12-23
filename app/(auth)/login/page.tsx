"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";

import useAuth from "@/hooks/useAuth";
import { getRedirectPath } from "@/lib/auth";
import {
  AuthForm,
  AuthInput,
  AuthPasswordInput,
} from "@/components/auth/AuthForm";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const user = await login({ email, password });

      toast.success("Login successful");
      router.replace(getRedirectPath(user.role));
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

      toast.error(message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm
      title="Welcome back"
      description="Sign in to continue learning with Shikhon."
      onSubmit={handleSubmit}
      submitLabel="Sign in"
      pendingLabel="Signing in..."
      loading={loading}
      alternate={{
        prompt: "New to Shikhon?",
        href: "/register",
        label: "Create account",
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="login-email">Email</Label>
        <AuthInput
          id="login-email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <AuthPasswordInput
        id="login-password"
        placeholder="Enter your password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
    </AuthForm>
  );
}
