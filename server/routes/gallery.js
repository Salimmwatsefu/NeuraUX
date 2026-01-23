import express from "express";
import { optionalAuthMiddleware } from "../middleware/auth.js";
import { getPublicGallery, getDesignImages, hasUserLikedDesign } from "../db.js";

const router = express.Router();

// Get public gallery with filters
router.get("/", optionalAuthMiddleware, async (req, res) => {
  try {
    const categoryId = req.query.categoryId ? parseInt(req.query.categoryId) : null;
    const limit = parseInt(req.query.limit) || 20;
    const offset = parseInt(req.query.offset) || 0;
    const search = req.query.search || "";

    const designs = await getPublicGallery(categoryId, limit, offset, search);

    // Get images and like status for each design
    const designsWithData = await Promise.all(
      designs.map(async (design) => {
        const images = await getDesignImages(design.id);
        let isLiked = false;
        if (req.user) {
          isLiked = await hasUserLikedDesign(req.user.id, design.id);
        }
        return {
          ...design,
          images,
          isLiked,
        };
      })
    );

    res.json({
      designs: designsWithData,
      total: designs.length,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching gallery:", error);
    res.status(500).json({ error: "Failed to fetch gallery" });
  }
});

export default router;
