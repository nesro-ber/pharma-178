import { pgTable, text, serial, integer, boolean, real, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const pharmacies = pgTable("pharmacies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  address: text("address").notNull(),
  phoneNumber: text("phone_number").notNull(),
  googleMapsUrl: text("google_maps_url").notNull(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  type: varchar("type", { length: 20 }).notNull(), // 'Pharmaceutique' | 'Parapharma' | 'Cosmétique'
  pharmacyLocation: text("pharmacy_location").notNull(),
  pharmacyComment: text("pharmacy_comment").notNull(),
  price: real("price").notNull(),
  inStock: boolean("in_stock").notNull().default(true),
  prescribedBy: text("prescribed_by"),

  pharmacyId: integer("pharmacy_id").notNull(),
  imageUrl: text("image_url"),
  phoneNumber: text("phone_number"),
  googleMapsUrl: text("google_maps_url"),
});

// User schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Pharmacy schemas
export const insertPharmacySchema = createInsertSchema(pharmacies).omit({
  id: true,
});

export type InsertPharmacy = z.infer<typeof insertPharmacySchema>;
export type Pharmacy = typeof pharmacies.$inferSelect;

// Product schemas
export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
}).extend({
  type: z.enum(['Pharmaceutique', 'Parapharma', 'Cosmétique']),
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
