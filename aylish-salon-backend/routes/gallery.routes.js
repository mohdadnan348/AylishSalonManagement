import express from "express";
import {
  createGalleryImage,
  getGalleryImages,
  toggleGalleryStatus,
  deleteGalleryImage,
} from "../controllers/gallery/gallery.controller.js";

import upload from "../middlewares/upload.middleware.js";
import { protectAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();
const safe = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);

/**
 * =====================================
 * CREATE GALLERY IMAGE (ADMIN)
 * POST /api/gallery
 * FormData: image, title?
 * =====================================
 */
router.post(
  "/",
  protectAdmin,
  upload.single("image"), // 🔥 multer first
  createGalleryImage
);

/**
 * =====================================
 * GET ALL GALLERY IMAGES (PUBLIC)
 * GET /api/gallery
 * =====================================
 */
router.get("/", safe(getGalleryImages));
router.get("/admin", protectAdmin, safe(async (req, res) => {
  req.galleryAdmin = true;
  return getGalleryImages(req, res);
}));

/**
 * =====================================
 * TOGGLE ACTIVE / INACTIVE (ADMIN)
 * PATCH /api/gallery/:id/toggle
 * =====================================
 */
router.patch(
  "/:id/toggle",
  protectAdmin,
  safe(toggleGalleryStatus)
);

/**
 * =====================================
 * DELETE GALLERY IMAGE (ADMIN)
 * DELETE /api/gallery/:id
 * =====================================
 */
router.delete(
  "/:id",
  protectAdmin,
  safe(deleteGalleryImage)
);

export default router;
