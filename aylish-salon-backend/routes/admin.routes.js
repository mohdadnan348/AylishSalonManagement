import express from "express";
import {
  adminLogin,
  createAdmin,
} from "../controllers/admin/adminAuth.controller.js";

const router = express.Router();

// One time only (remove after setup)
// Admin creation is CLI-only.

// Login
router.post("/login", adminLogin);

export default router;
