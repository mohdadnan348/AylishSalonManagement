import Gallery from "../../models/Gallery.model.js";
import cloudinary from "cloudinary";

/**
 * CREATE GALLERY IMAGE
 */
export const createGalleryImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image file is required",
      });
    }

    const image = await Gallery.create({
      title: req.body.title || "Salon Work",
      category: req.body.category || "general",
      image: {
        url: req.file.path,
        publicId: req.file.filename,
      },
      isActive: true,
    });

    res.status(201).json({
      success: true,
      data: image,
    });
  } catch (error) {
    console.error("Gallery upload error:", error);
    next(error);
  }
};

/**
 * ===============================
 * GET ALL GALLERY IMAGES
 * ===============================
 */
export const getGalleryImages = async (req, res) => {
  const filter = req.galleryAdmin ? {} : { isActive: true };
  if (req.query.category && typeof req.query.category === "string") filter.category = req.query.category;
  const images = await Gallery.find(filter).sort({ createdAt: -1 });

  res.json({
    success: true,
    data: images,
  });
};

/**
 * ===============================
 * TOGGLE ACTIVE
 * ===============================
 */
export const toggleGalleryStatus = async (req, res) => {
  const img = await Gallery.findById(req.params.id);
  if (!img) return res.status(404).json({ success: false });

  img.isActive = !img.isActive;
  await img.save();

  res.json({ success: true, data: img });
};

/**
 * ===============================
 * DELETE IMAGE
 * ===============================
 */
export const deleteGalleryImage = async (req, res) => {
  const img = await Gallery.findById(req.params.id);
  if (!img) return res.status(404).json({ success: false });

  // 🔥 delete from cloudinary also
  if (img.image?.publicId) {
    cloudinary.v2.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
    await cloudinary.v2.uploader.destroy(img.image.publicId);
  }

  await img.deleteOne();

  res.json({ success: true });
};
