import express from "express";
import authRouter from "./Routes/auth.routes.js";
import accountRouter from "./Routes/account.routes.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/accounts", accountRouter);

export default app;
