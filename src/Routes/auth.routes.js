import { Router } from "express";
const router = Router();
import authController from "../controllers/auth.controller.js";

// post /api/ auth/register
router.post("/register", authController.userRegisterController);
// post /api/auth/login
router.post("/login", authController.userLoginController);
// post /api/auth/logout
router.post("/logout", authController.userLogoutController);

export default router;
