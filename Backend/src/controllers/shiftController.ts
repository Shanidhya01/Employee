import Shift from "../models/Shift";
import Employee from "../models/Employee";
import User from "../models/User";
import { createShiftSchema } from "../validators/shift";
import { Request, Response } from "express";
import { AuthRequest } from "../middleware/auth";

function toDate(date: string, time: string) {
  return new Date(`${date}T${time}:00`);
}

export async function createShift(req: AuthRequest, res: Response) {
  try {
    const data = createShiftSchema.parse(req.body);
    const { employeeId, date, startTime, endTime } = data;

    const start = toDate(date, startTime);
    const end = toDate(date, endTime);

    if (end <= start)
      return res.status(400).json({ message: "End time must be after start time" });

    const durationMins = (end.getTime() - start.getTime()) / 60000;
    if (durationMins < 240)
      return res.status(400).json({ message: "Shift must be at least 4 hours" });

    const employee = await Employee.findById(employeeId);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    // Overlap check
    const existing = await Shift.find({
      employeeId,
      date: new Date(`${date}T00:00:00`)
    });

    for (const s of existing) {
      if (start < s.endTime && end > s.startTime) {
        return res.status(400).json({ message: "Shift overlaps with existing shift" });
      }
    }

    const shift = await Shift.create({
      employeeId,
      date: new Date(`${date}T00:00:00`),
      startTime: start,
      endTime: end
    });

    res.status(201).json(shift);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}

export async function listShifts(req: AuthRequest, res: Response) {
  let employee = req.query.employee as string | undefined;
  const date = req.query.date as string | undefined;

  if (req.user?.role === "USER") {
    const user = await User.findById(req.user.userId);
    employee = user?.employeeId?.toString();
  }

  const query: any = {};
  if (employee) query.employeeId = employee;
  if (date) {
    query.date = new Date(`${date}T00:00:00`);
  }

  const shifts = await Shift.find(query).populate("employeeId");

  res.json(shifts);
}

export async function deleteShift(req: AuthRequest, res: Response) {
  const id = req.params.id;

  const shift = await Shift.findById(id);
  if (!shift) return res.status(404).json({ message: "Shift not found" });

  await Shift.findByIdAndDelete(id);

  res.json({ message: "Deleted" });
}
