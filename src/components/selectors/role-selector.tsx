"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface Role {
  id: string;
  name: string;
  color: number;
  position: number;
}

interface RoleSelectorProps {
  serverId: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function RoleSelector({
  serverId,
  value,
  onValueChange,
  placeholder,
  disabled = false,
}: RoleSelectorProps) {
  const { t } = useLanguage();
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRoles();
  }, [serverId]);

  const fetchRoles = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/guilds/${serverId}/roles`);

      if (!response.ok) {
        throw new Error("Failed to fetch roles");
      }

      const data = await response.json();

      // Sort by position (highest first)
      const sortedRoles = data.sort((a: Role, b: Role) => b.position - a.position);
      setRoles(sortedRoles);
    } catch (err) {
      console.error("Error fetching roles:", err);
      setError("Failed to load roles");
      setRoles([]);
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (color: number) => {
    if (color === 0) return "#99aab5";
    return `#${color.toString(16).padStart(6, "0")}`;
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>{t("loading")}</span>
      </div>
    );
  }

  if (error || roles.length === 0) {
    return (
      <div className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive">
        {error || "No roles found"}
      </div>
    );
  }

  const selectedRole = roles.find((r) => r.id === value);

  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder || t("staff_role_placeholder")}>
          {selectedRole && (
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: getRoleColor(selectedRole.color) }}
              />
              <span>{selectedRole.name}</span>
            </div>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {roles.map((role) => (
          <SelectItem key={role.id} value={role.id}>
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: getRoleColor(role.color) }}
              />
              <span>{role.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
