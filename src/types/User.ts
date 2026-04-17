// Shared user/role types used across auth context, routes, and pages.
export type Role = "admin" | "customer";

export interface AppUser {
  id: string;
  email: string;
  name: string;
  role: Role;
}
