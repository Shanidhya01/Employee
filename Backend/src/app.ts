import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import employeeRoutes from "./routes/employees";
import shiftRoutes from "./routes/shifts";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ status: "ok", service: "Employee Shift Board API" }));

app.use("/auth", authRoutes);
app.use("/employees", employeeRoutes);
app.use("/shifts", shiftRoutes);

export default app;
