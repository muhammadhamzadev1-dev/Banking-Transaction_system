import { Router } from "express";

import createTransactionController, {
  createInitialFundsTransaction,
} from "../controllers/transaction.controller.js";

import authMiddleware, {
  authSystemUserMiddleware,
} from "../middleware/auth.middleware.js";

const transactionRoutes = Router();

/**
 * POST /api/transactions
 * Create a normal transaction
 */
transactionRoutes.post("/", authMiddleware, createTransactionController);

/**
 * POST /api/transactions/system/initial-funds
 * Create initial funds transaction
 */
transactionRoutes.post(
  "/system/initial-funds",
  authMiddleware,
  authSystemUserMiddleware,
  createInitialFundsTransaction,
);

export default transactionRoutes;
