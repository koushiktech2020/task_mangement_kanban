import express, { Application, Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";
import taskRoutes from "./routes/task.routes";
import authRoutes from "./routes/auth.routes";
import columnRoutes from "./routes/column.routes";
import { notFoundHandler, globalErrorHandler } from "./middlewares/errorHandler";

/* ════ ▶ EXPRESS APP SETUP ════ */

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

/* ════ ▶ HEALTH CHECK ════ */

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Task Management API is running",
  });
});

/* ════ ▶ ROUTES ════ */

app.use("/api/auth", authRoutes);
app.use("/api/columns", columnRoutes);
app.use("/api/tasks", taskRoutes);

/* ════ ▶ ERROR HANDLERS (must be last) ════ */

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
