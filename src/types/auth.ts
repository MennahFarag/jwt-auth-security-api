export type Role = "USER" | "ADMIN";

export interface User {
  id: number;
  username: string;
  passwordHash: string; // bcrypt hash, never the plain password
  role: Role;
}

// Identity claims stored inside the JWT
export interface TokenPayload {
  sub: number;
  username: string;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}
