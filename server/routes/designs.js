import express from "express";
import { v4 as uuidv4 } from "uuid";
import { authMiddleware, optionalAuthMiddleware } from "../middleware/auth.js";
import {
  createDesign,
  getDesignById,
  getUserDesigns,
  deleteDesign,
  updateDesign,
  createDesignImage,
  getDesignImages,
  likeDesign,
  unlikeDesign,
  hasUserLikedDesign,
  createAILog,
  createExportLog,
} from "../db.js";
import { generateDesignVariations } from "../services/aiService.js";
import { storagePut } from "../storage.js";

const router = express.Router();

// Generate design from prompt
router.post("/generate", authMiddleware, async (req, res) => {
  try {
    const { prompt, categoryId, title } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    // Create design record
    const design = await createDesign({
      userId: req.user.id,
      title: title || "Untitled Design",
      promptText: prompt,
      categoryId: categoryId || null,
      status: "generating",
      isPublic: 1,
    });

    // Generate design variations (mock for now)
    const startTime = Date.now();
    const variations = await generateDesignVariations(prompt);
    const generationTime = Date.now() - startTime;

    // Save AI log
    await createAILog({
      designId: design.insertId,
      originalPrompt: prompt,
      refinedPrompt: prompt, // In real implementation, use Nemotron
      aiModelUsed: "DALL-E-3",
      generationTime: Math.round(generationTime / 1000),
      status: "success",
    });

    // Save design images
    const imageUrls = [];
    for (let i = 0; i < variations.length; i++) {
      const imageUrl = variations[i];
      imageUrls.push(imageUrl);

      await createDesignImage({
        designId: design.insertId,
        imageType: `variation_${i + 1}`,
        url: imageUrl,
        width: 1920,
        height: 1080,
      });
    }

    // Update design status
    await updateDesign(design.insertId, { status: "completed" });

    res.json({
      id: design.insertId,
      title: title || "Untitled Design",
      prompt,
      variations: imageUrls,
      status: "completed",
    });
  } catch (error) {
    console.error("Error generating design:", error);
    res.status(500).json({ error: "Failed to generate design" });
  }
});

// Get user's designs
router.get("/my-designs", authMiddleware, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    const userDesigns = await getUserDesigns(req.user.id, limit, offset);

    // Get images for each design
    const designsWithImages = await Promise.all(
      userDesigns.map(async (design) => {
        const images = await getDesignImages(design.id);
        return {
          ...design,
          images,
        };
      })
    );

    res.json(designsWithImages);
  } catch (error) {
    console.error("Error fetching user designs:", error);
    res.status(500).json({ error: "Failed to fetch designs" });
  }
});

// Get design by ID
router.get("/:id", optionalAuthMiddleware, async (req, res) => {
  try {
    const design = await getDesignById(req.params.id);

    if (!design) {
      return res.status(404).json({ error: "Design not found" });
    }

    // Check if user has permission to view private designs
    if (!design.isPublic && req.user?.id !== design.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    const images = await getDesignImages(design.id);

    // Check if user has liked this design
    let isLiked = false;
    if (req.user) {
      isLiked = await hasUserLikedDesign(req.user.id, design.id);
    }

    res.json({
      ...design,
      images,
      isLiked,
    });
  } catch (error) {
    console.error("Error fetching design:", error);
    res.status(500).json({ error: "Failed to fetch design" });
  }
});

// Delete design
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const design = await getDesignById(req.params.id);

    if (!design) {
      return res.status(404).json({ error: "Design not found" });
    }

    // Check ownership
    if (design.userId !== req.user.id) {
      return res.status(403).json({ error: "Access denied" });
    }

    await deleteDesign(req.params.id);

    res.json({ success: true, message: "Design deleted" });
  } catch (error) {
    console.error("Error deleting design:", error);
    res.status(500).json({ error: "Failed to delete design" });
  }
});

// Like design
router.post("/:id/like", authMiddleware, async (req, res) => {
  try {
    const design = await getDesignById(req.params.id);

    if (!design) {
      return res.status(404).json({ error: "Design not found" });
    }

    const liked = await likeDesign(req.user.id, req.params.id);

    res.json({
      success: true,
      liked,
      likesCount: design.likesCount + (liked ? 1 : 0),
    });
  } catch (error) {
    console.error("Error liking design:", error);
    res.status(500).json({ error: "Failed to like design" });
  }
});

// Unlike design
router.post("/:id/unlike", authMiddleware, async (req, res) => {
  try {
    const design = await getDesignById(req.params.id);

    if (!design) {
      return res.status(404).json({ error: "Design not found" });
    }

    await unlikeDesign(req.user.id, req.params.id);

    res.json({
      success: true,
      likesCount: Math.max(0, design.likesCount - 1),
    });
  } catch (error) {
    console.error("Error unliking design:", error);
    res.status(500).json({ error: "Failed to unlike design" });
  }
});

// Export design
router.post("/:id/export", authMiddleware, async (req, res) => {
  try {
    const { format } = req.body; // png, pdf, style-guide

    if (!["png", "pdf", "style-guide"].includes(format)) {
      return res.status(400).json({ error: "Invalid export format" });
    }

    const design = await getDesignById(req.params.id);

    if (!design) {
      return res.status(404).json({ error: "Design not found" });
    }

    // Check ownership
    if (design.userId !== req.user.id) {
      return res.status(403).json({ error: "Access denied" });
    }

    // Log export
    await createExportLog({
      designId: req.params.id,
      exportFormat: format,
      filePath: `exports/${req.user.id}/${design.id}_${format}`,
      status: "success",
    });

    // In real implementation, generate actual file
    res.json({
      success: true,
      format,
      downloadUrl: `/api/designs/${req.params.id}/download?format=${format}`,
    });
  } catch (error) {
    console.error("Error exporting design:", error);
    res.status(500).json({ error: "Failed to export design" });
  }
});

export default router;
