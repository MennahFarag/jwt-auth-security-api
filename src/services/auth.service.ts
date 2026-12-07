import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, Role, TokenPayload } from "../types/auth";

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET is not defined");
}

export const JWT_SECRET: string = secret;

const SALT_ROUNDS = 12;

// Password Hashing
function hashPasswordSync(password: string): string {
  return bcrypt.hashSync(password, SALT_ROUNDS);
}

// Password Verification
async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  return bcrypt.compare(password, storedHash);
}

// In-memory database
const users: User[] = [
  {
    id: 1,
    username: "admin",
    passwordHash: hashPasswordSync("admin123"),
    role: "ADMIN",
  },
  {
    id: 2,
    username: "user",
    passwordHash: hashPasswordSync("user123"),
    role: "USER",
  },
];

let nextId = 3;

export const authService = {
  // Register
  async register(
    username: string,
    password: string,
    role: Role = "USER"
  ): Promise<User | null> {

    if (users.some((u) => u.username === username))
      return null;

    const passwordHash = await bcrypt.hash(
      password,
      SALT_ROUNDS
    );
    if (users.some((u) => u.username === username)) {
  return null;
}

    const user: User = {
      id: nextId++,
      username,
      passwordHash,
      role,
    };

    users.push(user);

    return user;
  },

  // Login
  async login(
    username: string,
    password: string
  ): Promise<string | null> {

    const user = users.find((u) => u.username === username);

    if (!user) return null;

    const match = await verifyPassword(
      password,
      user.passwordHash
    );

    if (!match) return null;

    const payload: TokenPayload = {
      sub: user.id,
      username: user.username,
      role: user.role,
    };

    return jwt.sign(payload, JWT_SECRET, {
      expiresIn: "1h",
    });
  },

  // Get all users without passwords
  listUsers() {
    return users.map(({ passwordHash, ...safe }) => safe);
  },
};