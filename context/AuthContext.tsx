"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";

import axios from "axios";
import api from "@/lib/axios";
import { getProfile } from "@/lib/profile";

import type {
  User,
  AuthResponse,
  LoginData,
  RegisterData,
  AuthContextType,
} from "@/types/auth";

export const AuthContext = createContext<
  (AuthContextType & { updateUser: (updatedUser: User) => void }) | null
>(null);


export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const token = localStorage.getItem("token");

        if (!token) return;

        setUser(await getProfile());
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          [401, 403].includes(error.response?.status ?? 0)
        ) {
          localStorage.removeItem("token");
        } else {
          console.error("Could not restore the user profile.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  // Save authentication session
  function saveSession(data: AuthResponse) {
    localStorage.setItem("token", data.token);
    setUser(data.user);

    return data.user;
  }

  // Email and password login
  async function login(data: LoginData) {
    const res = await api.post<AuthResponse>("/auth/login", data);

    return saveSession(res.data);
  }

  // Register a new student
  async function register(data: RegisterData) {
    const res = await api.post<AuthResponse>("/auth/register", data);

    return saveSession(res.data);
  }

  // Google login
  async function googleLogin(credential: string) {
    const res = await api.post<AuthResponse>("/auth/google", { credential });

    return saveSession(res.data);
  }

  // Update User

  function updateUser(updatedUser: User) {
    setUser(updatedUser);
  }

  // Logout
  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        googleLogin,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
