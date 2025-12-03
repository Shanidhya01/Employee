import Employee from "../models/Employee";
import { Request, Response } from "express";

export async function listEmployees(req: Request, res: Response) {
  const employees = await Employee.find();
  res.json(employees);
}
