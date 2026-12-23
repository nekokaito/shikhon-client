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

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const user = await register({
        name: name.trim(),
        email,
        password,
      });

      toast.success("Account created successfully");
      router.replace(getRedirectPath(user.role));
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : null;

      toast.error(message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm
      title="Create your account"
      description="Start your learning journey with Shikhon."
      onSubmit={handleSubmit}
      submitLabel="Create account"
      pendingLabel="Creating account..."
      loading={loading}
      alternate={{
        prompt: "Already have an account?",
        href: "/login",
        label: "Sign in",
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="name">Full name</Label>
        <AuthInput
          id="name"
          placeholder="Your name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="register-email">Email</Label>
        <AuthInput
          id="register-email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <AuthPasswordInput
        id="register-password"
        placeholder="Create a password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        minLength={6}
        required
      />
    </AuthForm>
  );
}
