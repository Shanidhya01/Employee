import { z } from "zod";

export const createShiftSchema = z.object({
  employeeId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId"),

  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),

  startTime: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Start time must be HH:mm"),

  endTime: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "End time must be HH:mm")
});
