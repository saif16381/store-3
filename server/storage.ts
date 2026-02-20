import { db } from "./db";
import { users, products, categories, orders, type InsertUser, type InsertProduct, type InsertCategory, type InsertOrder, type User, type Product, type Category, type Order } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUserByFirebaseUid(uid: string): Promise<User | undefined>;
  syncUser(user: InsertUser): Promise<User>;
  
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  getOrders(): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
}

export class DatabaseStorage implements IStorage {
  async getUserByFirebaseUid(uid: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.firebaseUid, uid));
    return user;
  }
  
  async syncUser(insertUser: InsertUser): Promise<User> {
    const existing = await this.getUserByFirebaseUid(insertUser.firebaseUid);
    if (existing) {
      const [updated] = await db.update(users).set(insertUser).where(eq(users.firebaseUid, insertUser.firebaseUid)).returning();
      return updated;
    }
    const [created] = await db.insert(users).values(insertUser).returning();
    return created;
  }
  
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }
  
  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }
  
  async createProduct(product: InsertProduct): Promise<Product> {
    const [created] = await db.insert(products).values(product).returning();
    return created;
  }
  
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }
  
  async createCategory(category: InsertCategory): Promise<Category> {
    const [created] = await db.insert(categories).values(category).returning();
    return created;
  }
  
  async getOrders(): Promise<Order[]> {
    return await db.select().from(orders);
  }
  
  async createOrder(order: InsertOrder): Promise<Order> {
    const [created] = await db.insert(orders).values(order).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();