import { Router } from "express";
import * as authMiddleware from "../middleware/auth.middleware.js";

const transactionRoutes = Router();

/**
 * - POST /api/transections
 * -Create a new transaction
 */

transactionRoutes.post(
  "/",
  authMiddleware.authMiddleware,
  async (req, res) => {},
);
export default transactionRoutes;
