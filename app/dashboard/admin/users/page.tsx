"use client";

import { useEffect, useState } from "react";
import {
  Users,
  GraduationCap,
  BookOpen,
  ShieldBan,
  Search,
} from "lucide-react";
import { isAxiosError } from "axios";
import { toast } from "sonner";

import api from "@/lib/axios";
import useAuth from "@/hooks/useAuth";
import UserTable from "@/components/dashboard/UserTable";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ManagedUser, Role } from "@/types/auth";

export default function AdminUsersPage() {
  const { user } = useAuth();

  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setLoading(true);
      setError(false);

      try {
        const { data } = await api.get<ManagedUser[]>("/users", {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setUsers(data);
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

    loadUsers();

    return () => controller.abort();
  }, [retry]);

  async function updateUser(
    id: string,
    endpoint: "role" | "status",
    body: { role: Role } | { is_blocked: boolean },
  ) {
    if (id === user?.id || updating) return;

    setUpdating(id);

    try {
      const { data } = await api.patch<ManagedUser>(
        `/users/${id}/${endpoint}`,
        body,
      );

      setUsers((previous) =>
        previous.map((item) => (item.id === id ? data : item)),
      );

      toast.success("User updated successfully");
    } catch (error) {
      toast.error(
        isAxiosError(error)
          ? error.response?.data?.message || "Failed to update user"
          : "Failed to update user",
      );
    } finally {
      setUpdating(null);
    }
  }

  function handleRoleChange(id: string, role: Role) {
    if (!window.confirm(`Change this user's role to ${role}?`)) {
      return;
    }

    updateUser(id, "role", { role });
  }

  function handleStatusChange(id: string, isBlocked: boolean) {
    if (!window.confirm(`${isBlocked ? "Block" : "Unblock"} this user?`)) {
      return;
    }

    updateUser(id, "status", { is_blocked: isBlocked });
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredUsers = users.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.email.toLowerCase().includes(searchTerm);

    const matchesRole =
      roleFilter === "all" || item.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const stats = [
    {
      label: "Total users",
      value: users.length,
      icon: Users,
    },
    {
      label: "Students",
      value: users.filter((item) => item.role === "student").length,
      icon: GraduationCap,
    },
    {
      label: "Instructors",
      value: users.filter((item) => item.role === "instructor").length,
      icon: BookOpen,
    },
    {
      label: "Blocked users",
      value: users.filter((item) => item.is_blocked).length,
      icon: ShieldBan,
    },
  ];

  if (!user) return null;

  if (loading) {
    return (
      <p className="py-10 text-center text-muted-foreground">
        Loading users...
      </p>
    );
  }

  if (error) {
    return (
      <div className="space-y-3 py-10 text-center">
        <p className="text-muted-foreground">
          Failed to load users.
        </p>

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
      <div>
        <h1 className="text-2xl font-semibold">User management</h1>
        <p className="text-sm text-muted-foreground">
          Manage registered users and their permissions.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="space-y-3 rounded-xl border bg-card p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-muted-foreground">
                {label}
              </p>

              <Icon className="size-5 shrink-0 text-primary" />
            </div>

            <p className="text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      {/* Search and filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            aria-label="Search users"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="h-9 rounded-md border bg-background px-3 text-sm"
        >
          <option value="all">All roles</option>
          <option value="student">Students</option>
          <option value="instructor">Instructors</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      <UserTable
        users={filteredUsers}
        currentUserId={user.id}
        updating={updating}
        onRoleChange={handleRoleChange}
        onStatusChange={handleStatusChange}
      />

      <p className="text-sm text-muted-foreground">
        Showing {filteredUsers.length} of {users.length} users
      </p>
    </div>
  );
}