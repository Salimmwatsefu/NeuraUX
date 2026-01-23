import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing JWT auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Email address - unique identifier for login */
  email: varchar("email", { length: 320 }).notNull().unique(),
  /** Hashed password (PBKDF2) */
  password: text("password").notNull(),
  name: text("name"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  colorCode: varchar("colorCode", { length: 20 }),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const designs = mysqlTable("designs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  promptText: text("promptText").notNull(),
  description: text("description"),
  categoryId: int("categoryId"),
  isPublic: int("isPublic").default(1).notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const designImages = mysqlTable("designImages", {
  id: int("id").autoincrement().primaryKey(),
  designId: int("designId").notNull(),
  url: text("url").notNull(),
  width: int("width"),
  height: int("height"),
  mimeType: varchar("mimeType", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const likes = mysqlTable("likes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  designId: int("designId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const aiGenerationLogs = mysqlTable("aiGenerationLogs", {
  id: int("id").autoincrement().primaryKey(),
  designId: int("designId").notNull(),
  userId: int("userId").notNull(),
  prompt: text("prompt").notNull(),
  model: varchar("model", { length: 100 }),
  status: mysqlEnum("status", ["pending", "success", "failed"]).default("pending").notNull(),
  errorMessage: text("errorMessage"),
  generationTime: int("generationTime"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const exportLogs = mysqlTable("exportLogs", {
  id: int("id").autoincrement().primaryKey(),
  designId: int("designId").notNull(),
  userId: int("userId").notNull(),
  format: varchar("format", { length: 50 }).notNull(),
  status: mysqlEnum("status", ["pending", "success", "failed"]).default("pending").notNull(),
  downloadUrl: text("downloadUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
