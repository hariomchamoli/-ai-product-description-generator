import {
  pgTable,
  text,
  timestamp,
  uuid,
  jsonb,
  integer,
  varchar,
  boolean,
} from "drizzle-orm/pg-core";

// ─────────────────────────────────────────────
// Users Table — basic auth (email + password)
// ─────────────────────────────────────────────
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  // In a real app you would hash this — stored as bcrypt hash
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─────────────────────────────────────────────
// Product Descriptions Table — AI generation history
// ─────────────────────────────────────────────
export const productDescriptions = pgTable("product_descriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  // Optional link to registered user; null = anonymous session
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  // Product input fields
  productName: varchar("product_name", { length: 200 }).notNull(),
  ingredients: text("ingredients").notNull(),
  weight: varchar("weight", { length: 80 }).notNull(),
  features: text("features").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  tone: varchar("tone", { length: 50 }).notNull(), // premium | traditional | health
  // AI-generated outputs (stored as JSON object with all three tones)
  generatedOutputs: jsonb("generated_outputs").notNull(), // { premium, traditional, health }
  // Soft flag for user-saved items
  isSaved: boolean("is_saved").default(false).notNull(),
  // Rough token/char count for analytics
  charCount: integer("char_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─────────────────────────────────────────────
// Analytics Table — aggregate counters per day
// ─────────────────────────────────────────────
export const analytics = pgTable("analytics", {
  id: uuid("id").defaultRandom().primaryKey(),
  date: varchar("date", { length: 10 }).notNull().unique(), // YYYY-MM-DD
  totalGenerations: integer("total_generations").default(0).notNull(),
  totalUsers: integer("total_users").default(0).notNull(),
  totalSaved: integer("total_saved").default(0).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Types inferred from schema
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type ProductDescription = typeof productDescriptions.$inferSelect;
export type NewProductDescription = typeof productDescriptions.$inferInsert;
export type Analytics = typeof analytics.$inferSelect;
