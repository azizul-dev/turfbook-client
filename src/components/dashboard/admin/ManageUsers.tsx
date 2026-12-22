"use client";

import { useState } from "react";
import { Ban, Search, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import type { Role, User } from "@/types";
import useAuth from "@/hooks/useAuth";
import useData from "@/hooks/useData";
import useDebounce from "@/hooks/useDebounce";
import { getUsers, updateUserRole, updateUserStatus } from "@/services/admin";
import { formatDate } from "@/lib/utils";
import { Avatar } from "@/components/layout/UserMenu";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmDialog from "../ConfirmDialog";
import LoadError from "../LoadError";

const roles: Role[] = ["customer", "owner", "admin"];

// "a customer", but "an owner" / "an admin"
const withArticle = (role: Role) => (role === "customer" ? `a ${role}` : `an ${role}`);

// What the admin is about to do; the pop-up asks "are you sure?" first
type PendingChange =
  | { type: "role"; user: User; role: Role }
  | { type: "status"; user: User };

export default function ManageUsers() {
  const { user: me } = useAuth();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "all">("all");
  const debouncedSearch = useDebounce(search, 400);

  const { data: users, isLoading, isReloading, error, reload } = useData(
    () => getUsers({ search: debouncedSearch, role: roleFilter }),
    `${debouncedSearch}|${roleFilter}`,
  );

  const [change, setChange] = useState<PendingChange | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function applyChange() {
    if (!change || !me) return;
    setIsSaving(true);
    try {
      if (change.type === "role") {
        await updateUserRole(change.user._id, change.role, me._id);
        toast.success(`${change.user.name} is now ${withArticle(change.role)}`);
      } else {
        const next = change.user.status === "active" ? "blocked" : "active";
        await updateUserStatus(change.user._id, next, me._id);
        toast.success(`${change.user.name} is ${next === "blocked" ? "blocked" : "active again"}`);
      }
      setChange(null);
      reload();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setIsSaving(false);
    }
  }

  // Role dropdown and block button, used in the table and in the mobile cards
  function Controls({ user }: { user: User }) {
    const isMe = user._id === me?._id;
    if (isMe) return <span className="badge badge-ghost badge-sm">This is you</span>;
    return (
      <div className="flex flex-wrap items-center justify-end gap-2">
        <select
          value={user.role}
          onChange={(event) => setChange({ type: "role", user, role: event.target.value as Role })}
          className="select select-sm w-32 capitalize"
          aria-label={`Role of ${user.name}`}
        >
          {roles.map((role) => (
            <option key={role} value={role} className="capitalize">{role}</option>
          ))}
        </select>
        <button
          onClick={() => setChange({ type: "status", user })}
          className={`btn btn-sm ${user.status === "active" ? "btn-ghost text-error" : "btn-success btn-outline"}`}
        >
          {user.status === "active" ? <><Ban size={14} /> Block</> : <><ShieldCheck size={14} /> Unblock</>}
        </button>
      </div>
    );
  }

  // Text for the "are you sure?" pop-up
  const dialogText = !change
    ? ""
    : change.type === "role"
      ? `${change.user.name} will become ${withArticle(change.role)}.` +
        (change.role === "admin" ? " Admins can manage every user and payment." : "")
      : change.user.status === "active"
        ? `${change.user.name} will not be able to log in until you unblock them.`
        : `${change.user.name} will be able to log in again.`;

  return (
    <div className="space-y-6">
      {/* Search and filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="input w-full sm:max-w-sm">
          {isReloading ? <span className="loading loading-spinner loading-sm text-primary" /> : <Search size={18} className="text-base-content/50" />}
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or email" />
        </label>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value as Role | "all")} className="select w-full sm:w-44">
          <option value="all">All roles</option>
          {roles.map((role) => (
            <option key={role} value={role} className="capitalize">{role}s</option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="skeleton h-80 w-full" />
      ) : error || !users ? (
        <LoadError message={error ?? "Could not load users"} onRetry={reload} />
      ) : users.length === 0 ? (
        <EmptyState title="No users found" text="Try another name, email or role." />
      ) : (
        <>
          {/* Table on large screens */}
          <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-200 lg:block">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th className="text-right">Role & access</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-base-300/40">
                    <td>
                      <div className="flex items-center gap-3">
                        <Avatar user={user} size={38} />
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-base-content/60">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap">{formatDate(user.createdAt)}</td>
                    <td>
                      <span className={`badge badge-sm badge-soft capitalize ${user.status === "active" ? "badge-success" : "badge-error"}`}>
                        {user.status}
                      </span>
                    </td>
                    <td><Controls user={user} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards on mobile and tablet */}
          <div className="grid gap-3 md:grid-cols-2 lg:hidden">
            {users.map((user) => (
              <div key={user._id} className="rounded-box border border-base-300 bg-base-200 p-4">
                <div className="flex items-center gap-3">
                  <Avatar user={user} size={42} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-base-content/60">{user.email}</p>
                  </div>
                  <span className={`badge badge-sm badge-soft capitalize ${user.status === "active" ? "badge-success" : "badge-error"}`}>
                    {user.status}
                  </span>
                </div>
                <div className="mt-3">
                  <Controls user={user} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmDialog
        open={change !== null}
        title={change?.type === "role" ? "Change role?" : change?.user.status === "active" ? "Block this user?" : "Unblock this user?"}
        text={dialogText}
        confirmLabel="Yes, do it"
        isWorking={isSaving}
        onConfirm={applyChange}
        onClose={() => setChange(null)}
      />
    </div>
  );
}
