import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  app.post(api.products.create.path, async (req, res) => {
    try {
      const input = api.products.create.input.parse(req.body);
      const product = await storage.createProduct(input);
      res.status(201).json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.categories.list.path, async (req, res) => {
    const categories = await storage.getCategories();
    res.json(categories);
  });

  app.get(api.orders.list.path, async (req, res) => {
    const orders = await storage.getOrders();
    res.json(orders);
  });

  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.users.profile.path, async (req, res) => {
    const user = await storage.getUserByFirebaseUid(req.params.firebaseUid);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  });

  app.post(api.users.sync.path, async (req, res) => {
    try {
      const input = api.users.sync.input.parse(req.body);
      const user = await storage.syncUser(input);
      res.status(200).json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data
  setTimeout(async () => {
    try {
      const categories = await storage.getCategories();
      if (categories.length === 0) {
        const cat1 = await storage.createCategory({ name: "Electronics", slug: "electronics", description: "Gadgets and devices", imageUrl: null });
        const cat2 = await storage.createCategory({ name: "Apparel", slug: "apparel", description: "Clothing and accessories", imageUrl: null });
        
        await storage.createProduct({
          name: "Wireless Headphones",
          slug: "wireless-headphones",
          description: "High quality wireless headphones with noise cancellation.",
          price: 19999,
          currency: "USD",
          categoryId: cat1.id,
          images: [{ url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80", alt: "Headphones" }],
          stock: 50,
          status: "active",
          featured: true
        });
        
        await storage.createProduct({
          name: "Cotton T-Shirt",
          slug: "cotton-t-shirt",
          description: "Comfortable 100% cotton t-shirt.",
          price: 2499,
          currency: "USD",
          categoryId: cat2.id,
          images: [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80", alt: "T-Shirt" }],
          stock: 200,
          status: "active",
          featured: false
        });
      }
    } catch(err) {
      console.error("Failed to seed db", err);
    }
  }, 1000);

  return httpServer;
}