import app from "./app";
import { connectDB } from "./db";
import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB();

  // Only start server locally, not on Vercel
  if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  }
}

start();

// Export the app for Vercel serverless function
export default app;
