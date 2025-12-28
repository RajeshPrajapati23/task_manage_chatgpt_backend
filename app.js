import express, { urlencoded } from "express";
const app = express();
import "./utils/mailer.js";
// import "./utils/Schedular.js";

app.use(express.urlencoded({ limit: "100kb", extended: true })); // defualt
app.use(express.json());
app.use(express.static("uploads"));

// router import
import user_router from "./routes/user.route.js";
import task_router from "./routes/task.route.js";
import { sendMail } from "./utils/mailer.js";

app.use("/api/users/v1", user_router);
app.use("/api/v1/tasks", task_router);

app.use((err, req, res, next) => {
  console.error("🔥 Global Error:", err);

  // If error already has statusCode
  const status = err.statusCode || 500;

  // Default message if none provided
  const message = err.message || "Internal Server Error";

  return res.status(status).json({
    succ: false,
    msg: message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
});
export { app };
