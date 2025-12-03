import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "../src/models/User";
import Employee from "../src/models/Employee";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("Connected to MongoDB for seeding");
    // ================================
    const adminEmail = "hire-me@anshumat.org";
    const adminPassword = "HireMe@2025!";

    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      const hashed = await bcrypt.hash(adminPassword, 10);

      await User.create({
        name: "Assignment Admin",
        email: adminEmail,
        password: hashed,
        role: "ADMIN",
        // employeeId: null
      });

      console.log("✔ Admin user created:", adminEmail);
    } else {
      console.log("✔ Admin already exists");
    }

    const userEmail = "employee@example.com";
    const userPassword = "password123";

    let normalUser = await User.findOne({ email: userEmail });

    if (!normalUser) {
      const hashed = await bcrypt.hash(userPassword, 10);

      normalUser = await User.create({
        name: "Normal User",
        email: userEmail,
        password: hashed,
        role: "USER"
      });

      console.log("✔ Normal user created:", userEmail);
    } else {
      console.log("✔ Normal user already exists");
    }

    const employeeExists = await Employee.findOne({ userId: normalUser._id });

    if (!employeeExists) {
      const emp = await Employee.create({
        name: "John Doe",
        employeeCode: "EMP001",
        department: "Operations",
        userId: normalUser._id
      });

      normalUser.employeeId = emp._id;
      await normalUser.save();

      console.log("✔ Employee created and linked to user");
    } else {
      console.log("✔ Employee already linked");
    }

    console.log("🎉 Seeding completed!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
}

seed();
