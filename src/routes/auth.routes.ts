import rateLimit from "express-rate-limit";
import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { authenticateToken, authorizeRole } from "../middleware/auth";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many login attempts. Please try again later.",
  },
});
// Public
router.post("/register", authController.register);
router.post("/login", loginLimiter, authController.login);
// Private: any logged-in user
router.get("/profile", authenticateToken, authController.profile);

// Private: ADMIN only
router.get("/admin/users", authenticateToken, authorizeRole("ADMIN"), authController.listUsers);

export default router;
