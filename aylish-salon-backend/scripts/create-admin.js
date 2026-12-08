import "dotenv/config";
import mongoose from "mongoose";
import Admin from "../models/Admin.model.js";
const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
if (!ADMIN_EMAIL || !ADMIN_NAME || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12) throw new Error("Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD (12+ characters)");
await mongoose.connect(process.env.MONGO_URI);
try { await Admin.create({name: ADMIN_NAME, email: ADMIN_EMAIL.trim().toLowerCase(), password: ADMIN_PASSWORD}); console.log("Admin created"); } finally { await mongoose.disconnect(); }
