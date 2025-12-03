import { Router } from "express";
import { listEmployees } from "../controllers/employeeController";
import { authenticate } from "../middleware/auth";
import { requireRole } from "../middleware/role";

const router = Router();

router.get("/", authenticate, requireRole("ADMIN"), listEmployees);

export default router;
