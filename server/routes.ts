import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPharmacySchema, insertProductSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Pharmacy routes
  app.get("/api/pharmacies", async (req, res) => {
    try {
      const pharmacies = await storage.getAllPharmacies();
      res.json(pharmacies);
    } catch (error) {
      console.error("Error fetching pharmacies:", error);
      res.status(500).json({ error: "Failed to fetch pharmacies" });
    }
  });

  app.get("/api/pharmacies/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const pharmacy = await storage.getPharmacy(id);
      if (!pharmacy) {
        return res.status(404).json({ error: "Pharmacy not found" });
      }
      res.json(pharmacy);
    } catch (error) {
      console.error("Error fetching pharmacy:", error);
      res.status(500).json({ error: "Failed to fetch pharmacy" });
    }
  });

  app.post("/api/pharmacies", async (req, res) => {
    try {
      const validatedData = insertPharmacySchema.parse(req.body);
      const pharmacy = await storage.createPharmacy(validatedData);
      res.status(201).json(pharmacy);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid pharmacy data", details: error.errors });
      }
      console.error("Error creating pharmacy:", error);
      res.status(500).json({ error: "Failed to create pharmacy" });
    }
  });

  app.get("/api/pharmacies/email/:email", async (req, res) => {
    try {
      const email = req.params.email;
      const pharmacy = await storage.getPharmacyByEmail(email);
      if (!pharmacy) {
        return res.status(404).json({ error: "Pharmacy not found" });
      }
      res.json(pharmacy);
    } catch (error) {
      console.error("Error fetching pharmacy by email:", error);
      res.status(500).json({ error: "Failed to fetch pharmacy" });
    }
  });

  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const pharmacyId = req.query.pharmacyId ? parseInt(req.query.pharmacyId as string) : undefined;
      const products = await storage.getProducts(pharmacyId);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const product = await storage.getProduct(id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid product data", details: error.errors });
      }
      console.error("Error creating product:", error);
      res.status(500).json({ error: "Failed to create product" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      const product = await storage.updateProduct(id, updates);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteProduct(id);
      if (!success) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json({ message: "Product deleted successfully" });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
