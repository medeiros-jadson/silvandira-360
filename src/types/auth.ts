export const ROLES = [
  "administrador",
  "direcao",
  "coordenacao",
  "professor",
  "secretaria",
  "responsavel",
  "estudante"
] as const;

export type Role = (typeof ROLES)[number];

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
};

export type SignInInput = {
  email: string;
  password?: string;
  role: Role;
};

export type PermissionAction = "view" | "create" | "update" | "delete" | "admin";

export type PermissionResource =
  | "dashboard"
  | "student-profile"
  | "learning"
  | "attendance"
  | "contacts"
  | "situation-room"
  | "calendar"
  | "ai-assistant"
  | "family-portal"
  | "teacher-portal"
  | "highlights"
  | "memory"
  | "communication"
  | "infrastructure"
  | "map"
  | "bi"
  | "settings";

export type Permission = `${PermissionAction}:${PermissionResource}`;
