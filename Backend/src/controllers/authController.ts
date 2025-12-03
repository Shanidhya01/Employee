import User from "../models/User";
import bcrypt from "bcrypt";
import { signUser } from "../utils/jwt";
import { Request, Response } from "express";
import { loginSchema } from "../validators/auth";

export async function login(req: Request, res: Response) {
  try {
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({ email: data.email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(data.password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = signUser({ userId: user._id.toString(), role: user.role });

    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        employeeId: user.employeeId
      }
    });
  } catch (err: any) {
    return res.status(400).json({ message: err.message });
  }
}
