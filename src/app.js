import express from "express";
import authRouter from "./Routes/auth.routes.js";
import accountRouter from "./Routes/account.routes.js";
import cookieParser from "cookie-parser";
import transactionRoutes from "./Routes/transaction.routes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/transactions", transactionRoutes);

export default app;
