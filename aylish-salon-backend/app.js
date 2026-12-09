
import express from "express";
import cors from "cors";
import morgan from "morgan";

import adminRoutes from "./routes/admin.routes.js";
import serviceRoutes from "./routes/service.routes.js";
import packageRoutes from "./routes/package.routes.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import galleryRoutes from "./routes/gallery.routes.js";
import settingsRoutes from "./routes/settings.routes.js";
import offerRoutes from "./routes/offer.routes.js";

const app = express();

// ===============================
// SECURITY
// ===============================
app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});

// ===============================
// CORS CONFIGURATION
// ===============================
const allowedOrigins = (
  process.env.FRONTEND_ORIGINS ||
  "http://localhost:5173,http://127.0.0.1:5173"
)
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

console.log("Allowed CORS Origins:", allowedOrigins);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.warn("CORS blocked origin:", origin);

    const error = new Error("Origin not allowed by CORS");
    error.status = 403;
    return callback(error);
  },

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Accept",
    "X-Requested-With",
  ],

  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(morgan("dev"));
app.use(cors(corsOptions));

// ===============================
// RATE LIMITING
// ===============================
const buckets = new Map();

setInterval(() => {
  for (const [key, value] of buckets) {
    if (value.until < Date.now()) {
      buckets.delete(key);
    }
  }
}, 60000).unref();

app.use((req, res, next) => {
  const login = req.path === "/api/admin/login";
  const booking = req.path === "/api/appointments";

  if (req.method !== "POST" || (!login && !booking)) {
    return next();
  }

  const key = req.ip + req.path;
  let value = buckets.get(key);

  if (!value || value.until < Date.now()) {
    value = {
      count: 0,
      until: Date.now() + 900000,
    };

    buckets.set(key, value);
  }

  if (++value.count > (login ? 10 : 20)) {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Try again later.",
    });
  }

  next();
});

// ===============================
// BODY PARSERS
// ===============================
app.use(express.json({ limit: "1mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  })
);

// ===============================
// API ROUTES
// ===============================
app.use("/api/admin", adminRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/offers", offerRoutes);

// ===============================
// HEALTH CHECK
// ===============================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Aylish Salon Backend is running",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

// ===============================
// 404 HANDLER
// ===============================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// ===============================
// GLOBAL ERROR HANDLER
// ===============================
app.use((err, req, res, next) => {
  console.error("Global Error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  const status =
    err.code === "LIMIT_FILE_SIZE"
      ? 413
      : err.name === "MulterError"
      ? 400
      : err.status || 500;

  res.status(status).json({
    success: false,
    message:
      status >= 500
        ? "Internal Server Error"
        : err.message,
  });
});

export default app;
