import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { requireRole } from "../middleware/role";
import { createShift, listShifts, deleteShift } from "../controllers/shiftController";

const router = Router();

router.post("/", authenticate, requireRole("ADMIN"), createShift);

router.get("/", authenticate, listShifts);

router.delete("/:id", authenticate, requireRole("ADMIN"), deleteShift);

export default router;
