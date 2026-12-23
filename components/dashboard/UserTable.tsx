"use client";

import Image from "next/image";
import { UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import type { ManagedUser, Role } from "@/types/auth";

interface UserTableProps {
  users: ManagedUser[];
  currentUserId: string;
  updating: string | null;
  onRoleChange: (id: string, role: Role) => void;
  onStatusChange: (id: string, isBlocked: boolean) => void;
}

const roles: Role[] = ["student", "instructor", "admin"];

function UserIdentity({
  user,
  isCurrentUser,
}: {
  user: ManagedUser;
  isCurrentUser: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
        {user.avatar_url ? (
          <Image
            src={user.avatar_url}
            alt=""
            width={40}
            height={40}
            className="size-full object-cover"
          />
        ) : (
          <UserRound
            aria-hidden="true"
            className="size-5 text-muted-foreground"
          />
        )}
      </div>
      <div className="min-w-0 wrap-anywhere">
        <p className="font-medium">
          {user.name} {isCurrentUser && "(You)"}
        </p>
        <p className="text-xs text-muted-foreground">{user.email}</p>
      </div>
    </div>
  );
}

function UserStatus({ blocked }: { blocked: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
        blocked
          ? "bg-red-500/10 text-red-600"
          : "bg-green-500/10 text-green-600"
      }`}
    >
      {blocked ? "Blocked" : "Active"}
    </span>
  );
}

export default function UserTable({
  users,
  currentUserId,
  updating,
  onRoleChange,
  onStatusChange,
}: UserTableProps) {
  function roleSelect(user: ManagedUser) {
    return (
      <select
        aria-label={`Role for ${user.name}`}
        value={user.role}
        disabled={user.id === currentUserId || updating !== null}
        onChange={(event) => onRoleChange(user.id, event.target.value as Role)}
        className="h-9 rounded-md border bg-background px-3 capitalize disabled:opacity-50"
      >
        {roles.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>
    );
  }

  function statusButton(user: ManagedUser) {
    return (
      <Button
        size="sm"
        variant={user.is_blocked ? "outline" : "destructive"}
        disabled={user.id === currentUserId || updating !== null}
        onClick={() => onStatusChange(user.id, !user.is_blocked)}
      >
        {updating === user.id
          ? "Updating..."
          : user.is_blocked
            ? "Unblock"
            : "Block"}
      </Button>
    );
  }

  if (!users.length) {
    return (
      <div className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
        No users found.
      </div>
    );
  }

  return (
    <>
      <ul
        role="list"
        aria-label="Users"
        className="grid gap-4 sm:grid-cols-2 xl:hidden"
      >
        {users.map((user) => (
          <li key={user.id} className="min-w-0">
            <Card className="h-full">
              <CardHeader className="flex flex-1 items-start justify-between gap-2">
                <UserIdentity
                  user={user}
                  isCurrentUser={user.id === currentUserId}
                />
                <UserStatus blocked={user.is_blocked} />
              </CardHeader>
              <CardFooter className="flex-wrap justify-between gap-2">
                {roleSelect(user)}
                {statusButton(user)}
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-xl border bg-card xl:block">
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
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b last:border-0 hover:bg-muted/30"
              >
                <td className="p-4">
                  <UserIdentity
                    user={user}
                    isCurrentUser={user.id === currentUserId}
                  />
                </td>
                <td className="p-4">{roleSelect(user)}</td>
                <td className="p-4">
                  <UserStatus blocked={user.is_blocked} />
                </td>
                <td className="p-4 text-right">{statusButton(user)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
