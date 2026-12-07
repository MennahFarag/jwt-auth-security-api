import { Request, Response } from "express";
import { authService } from "../services/auth.service";

export const authController = {
  async register(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body ?? {};
   if (
  typeof username !== "string" ||
  typeof password !== "string" ||
  username.trim().length < 3 ||
  username.length > 30 ||
  password.length < 8 ||
  Buffer.byteLength(password, "utf8") > 72
) {
  res.status(400).json({
    error: "Invalid username or password"
  });
  return;
}
    // Self-registration always creates a USER; roles can't be chosen by the client.
    const user = await authService.register(username, password, "USER");
    if (!user) {
      res.status(409).json({ error: "Username already taken" });
      return;
    }
    res.status(201).json({ id: user.id, username: user.username, role: user.role });
  },

  async login(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body ?? {};
    if (
  typeof username !== "string" ||
  typeof password !== "string" ||
  username.trim().length === 0 ||
  username.length > 30 ||
  password.length === 0 ||
  Buffer.byteLength(password, "utf8") > 72
) {
  res.status(400).json({
    error: "Invalid username or password"
  });
  return;
}
    const token = await authService.login(username, password);
    if (!token) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }
    res.json({ token });
  },

  profile(req: Request, res: Response): void {
    res.json({ user: req.user });
  },

  listUsers(_req: Request, res: Response): void {
    res.json(authService.listUsers());
  },
};
