export type UserRole = 'admin' | 'clinician';

export interface User {
  id: string;
  username: string;
  password: string; // In production, use hashed passwords!
  role: UserRole;
}
