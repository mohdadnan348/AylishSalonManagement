import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import Appointment from "./models/Appointment.model.js";
if (!process.env.MONGO_URI || (process.env.JWT_SECRET || "").length < 32) throw new Error("Configure MONGO_URI and JWT_SECRET (32+ characters)");
await connectDB();
await Appointment.init();
app.listen(process.env.PORT || 5000, "0.0.0.0", () => console.log("API ready"));
