/** `GET /api/user/me` and the `user` returned by auth endpoints (docs-hub/architecture/api-design.md). */
export interface CurrentUser {
  id: number;
  email: string;
  name: string;
  phone: string;
  systemRole: "customer" | "admin";
  emailVerified: boolean;
  /** ISO 8601 timestamp. */
  createdAt: string;
}
