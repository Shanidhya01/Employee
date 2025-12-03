import mongoose, { Schema, Types, model } from "mongoose";

interface IUser {
  name: string;
  email: string;
  password: string;
  role: "ADMIN" | "USER";
  employeeId?: Types.ObjectId | null; // allow undefined or null
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["ADMIN", "USER"], required: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", default: undefined } // prefer undefined over null
  },
  { timestamps: true }
);

export default mongoose.models.User || model<IUser>("User", UserSchema);
