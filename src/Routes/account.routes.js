import express from "express";
// middleware
import authMiddleware from "../middleware/auth.middleware.js";

import createAccountController, {
  getUserAccountController,
  getAccountBalanceController,
} from "../controllers/account.controller.js";
// Router
const router = express.Router();

/**
 *- POST
 *- Create a new account
 *- Protected Route
 */
router.post("/", authMiddleware, createAccountController);

/**
 *- GET
 *- get all account
 *- Protected Route
 */
router.get("/", authMiddleware, getUserAccountController);

/**
 *- GET / api/accounts/balance/:accoundId
 *- GET Balance of all accounts of the legged-in user
 *- Protected Route
 */
// router.get("/balance/:accountId", authMiddleware, getUserAccountController);
router.get("/balance/:accountId", authMiddleware, getAccountBalanceController);

export default router;
