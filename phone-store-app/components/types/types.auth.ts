export type UserRole = "Admin" | "Customer" | "Vandor";

export interface User {
  id: string;
  fullname: string;
  email: string;
  role: UserRole;
}
