"use client";

import Image from "next/image";
import { UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ManagedUser, Role } from "@/types/auth";

interface UserTableProps {
  users: ManagedUser[];
  currentUserId: string;
  updating: string | null;
  onRoleChange: (id: string, role: Role) => void;
  onStatusChange: (id: string, isBlocked: boolean) => void;
}

const roles: Role[] = ["student", "instructor", "admin"];

export default function UserTable({
  users,
  currentUserId,
  updating,
  onRoleChange,
  onStatusChange,
}: UserTableProps) {
  if (!users.length) {
    return (
      <div className="rounded-xl border p-10 text-center text-muted-foreground">
        No users found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-muted/50">
          <tr>
            <th className="p-4 font-medium">User</th>
            <th className="p-4 font-medium">Role</th>
            <th className="p-4 font-medium">Status</th>
            <th className="p-4 text-right font-medium">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => {
            const isCurrentUser = user.id === currentUserId;
            const disabled = isCurrentUser || updating !== null;

            return (
              <tr
                key={user.id}
                className="border-b last:border-0 hover:bg-muted/30"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
                      {user.avatar_url ? (
                        <Image
                          src={user.avatar_url}
                          alt={user.name}
                          width={40}
                          height={40}
                          className="size-full object-cover"
                        />
                      ) : (
                        <UserRound className="size-5 text-muted-foreground" />
                      )}
                    </div>

                    <div>
                      <p className="font-medium">
                        {user.name} {isCurrentUser && "(You)"}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="p-4">
                  <select
                    aria-label={`Role for ${user.name}`}
                    value={user.role}
                    disabled={disabled}
                    onChange={(e) =>
                      onRoleChange(user.id, e.target.value as Role)
                    }
                    className="h-9 rounded-md border bg-background px-3 capitalize disabled:opacity-50"
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </td>

                <td className="p-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.is_blocked
                        ? "bg-red-500/10 text-red-600"
                        : "bg-green-500/10 text-green-600"
                    }`}
                  >
                    {user.is_blocked ? "Blocked" : "Active"}
                  </span>
                </td>

                <td className="p-4 text-right">
                  <Button
                    size="sm"
                    variant={user.is_blocked ? "outline" : "destructive"}
                    disabled={disabled}
                    onClick={() =>
                      onStatusChange(user.id, !user.is_blocked)
                    }
                  >
                    {updating === user.id
                      ? "Updating..."
                      : user.is_blocked
                        ? "Unblock"
                        : "Block"}
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}