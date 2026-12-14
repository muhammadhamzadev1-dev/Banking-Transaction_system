import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import createAccountController from "../controllers/account.controller.js";
const router = express.Router();

/**
 *- POST
 *- Create a new account
 *- Protected Route
 */
router.post("/", authMiddleware, createAccountController);

export default router;
