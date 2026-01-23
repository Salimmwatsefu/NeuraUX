import { eq, and, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  users,
  designs,
  designImages,
  categories,
  likes,
  aiGenerationLogs,
  exportLogs,
} from "../drizzle/schema.js";

let _db = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// User queries
export async function createUser(userData) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(users).values(userData);
  return getUserByEmail(userData.email);
}

export async function getUserByEmail(email) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserLastSignedIn(userId) {
  const db = await getDb();
  if (!db) return undefined;
  await db.update(users).set({ lastSignedIn: new Date() }).where(eq(users.id, userId));
  return getUserById(userId);
}

// Design queries
export async function createDesign(designData) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(designs).values(designData);
  return result[0];
}

export async function getDesignById(id) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(designs)
    .where(eq(designs.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserDesigns(userId, limit = 50, offset = 0) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(designs)
    .where(eq(designs.userId, userId))
    .orderBy(desc(designs.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function deleteDesign(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(designs).where(eq(designs.id, id));
}

export async function updateDesign(id, updateData) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(designs).set(updateData).where(eq(designs.id, id));
}

// Design Images queries
export async function createDesignImage(imageData) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(designImages).values(imageData);
  return result[0];
}

export async function getDesignImages(designId) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(designImages)
    .where(eq(designImages.designId, designId));
}

// Category queries
export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(categories)
    .where(eq(categories.isActive, 1))
    .orderBy(asc(categories.name));
}

export async function getCategoryById(id) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(categories)
    .where(eq(categories.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Like queries
export async function likeDesign(userId, designId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if already liked
  const existing = await db
    .select()
    .from(likes)
    .where(and(eq(likes.userId, userId), eq(likes.designId, designId)))
    .limit(1);

  if (existing.length > 0) {
    return false; // Already liked
  }

  await db.insert(likes).values({ userId, designId });

  // Update likes count
  const design = await getDesignById(designId);
  if (design) {
    await updateDesign(designId, { likesCount: design.likesCount + 1 });
  }

  return true;
}

export async function unlikeDesign(userId, designId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .delete(likes)
    .where(and(eq(likes.userId, userId), eq(likes.designId, designId)));

  // Update likes count
  const design = await getDesignById(designId);
  if (design && design.likesCount > 0) {
    await updateDesign(designId, { likesCount: design.likesCount - 1 });
  }

  return true;
}

export async function hasUserLikedDesign(userId, designId) {
  const db = await getDb();
  if (!db) return false;
  const result = await db
    .select()
    .from(likes)
    .where(and(eq(likes.userId, userId), eq(likes.designId, designId)))
    .limit(1);
  return result.length > 0;
}

// Gallery queries
export async function getPublicGallery(
  categoryId = null,
  limit = 20,
  offset = 0,
  searchQuery = ""
) {
  const db = await getDb();
  if (!db) return [];

  let query = db
    .select()
    .from(designs)
    .where(eq(designs.isPublic, 1));

  if (categoryId) {
    query = query.where(eq(designs.categoryId, categoryId));
  }

  if (searchQuery) {
    // Simple search in title and description
    query = query.where(
      (col) =>
        col.title.like(`%${searchQuery}%`) ||
        col.description.like(`%${searchQuery}%`)
    );
  }

  return await query
    .orderBy(desc(designs.createdAt))
    .limit(limit)
    .offset(offset);
}

// AI Generation Log queries
export async function createAILog(logData) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(aiGenerationLogs).values(logData);
  return result[0];
}

// Export Log queries
export async function createExportLog(logData) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(exportLogs).values(logData);
  return result[0];
}
