import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { requireRole } from "../middleware/role";
import { createShift, listShifts, deleteShift } from "../controllers/shiftController";

const router = Router();

// create shift (admin only)
router.post("/", authenticate, requireRole("ADMIN"), createShift);

// list shifts (admin can filter; user only sees own)
router.get("/", authenticate, listShifts);

// delete (admin only)
router.delete("/:id", authenticate, requireRole("ADMIN"), deleteShift);

export default router;
