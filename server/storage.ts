import { 
  type User, 
  type InsertUser,
  type Call,
  type InsertCall,
  type Lead,
  type InsertLead,
  type UpdateLead,
  type WeatherAlert,
  type InsertWeatherAlert,
  users,
  calls,
  leads,
  weatherAlerts,
} from "@shared/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { eq, desc, and, sql } from "drizzle-orm";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.SUPABASE_DATABASE_URL || process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Calls
  getCalls(userId: string, limit?: number): Promise<Call[]>;
  getCall(id: string): Promise<Call | undefined>;
  createCall(call: InsertCall): Promise<Call>;
  
  // Leads
  getLeads(userId: string): Promise<Lead[]>;
  getLead(id: string): Promise<Lead | undefined>;
  getLeadByPhone(userId: string, phoneNumber: string): Promise<Lead | undefined>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: UpdateLead): Promise<Lead | undefined>;
  deleteLead(id: string): Promise<boolean>;
  
  // Weather Alerts
  getWeatherAlerts(userId: string): Promise<WeatherAlert[]>;
  getWeatherAlert(id: string): Promise<WeatherAlert | undefined>;
  createWeatherAlert(alert: InsertWeatherAlert): Promise<WeatherAlert>;
  updateWeatherAlert(id: string, campaignLaunched: boolean, contactsTargeted: number): Promise<WeatherAlert | undefined>;
  
  // Dashboard Stats
  getDashboardStats(userId: string): Promise<{
    callsAnswered: number;
    missedRecovered: number;
    inspectionsBooked: number;
    quotesSent: number;
    jobsWon: number;
    estimatedRevenue: number;
    reviewsCollected: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Calls
  async getCalls(userId: string, limit: number = 50): Promise<Call[]> {
    return await db.select()
      .from(calls)
      .where(eq(calls.userId, userId))
      .orderBy(desc(calls.createdAt))
      .limit(limit);
  }

  async getCall(id: string): Promise<Call | undefined> {
    const result = await db.select().from(calls).where(eq(calls.id, id)).limit(1);
    return result[0];
  }

  async createCall(call: InsertCall): Promise<Call> {
    const result = await db.insert(calls).values(call).returning();
    return result[0];
  }

  // Leads
  async getLeads(userId: string): Promise<Lead[]> {
    return await db.select()
      .from(leads)
      .where(eq(leads.userId, userId))
      .orderBy(desc(leads.updatedAt));
  }

  async getLead(id: string): Promise<Lead | undefined> {
    const result = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
    return result[0];
  }

  async getLeadByPhone(userId: string, phoneNumber: string): Promise<Lead | undefined> {
    // Normalize phone number for comparison (strip non-digits)
    const normalized = phoneNumber.replace(/\D/g, '');
    const result = await db.select().from(leads).where(
      and(eq(leads.userId, userId), sql`REGEXP_REPLACE(phone_number, '[^0-9]', '', 'g') = ${normalized}`)
    ).limit(1);
    return result[0];
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const result = await db.insert(leads).values(lead).returning();
    return result[0];
  }

  async updateLead(id: string, lead: UpdateLead): Promise<Lead | undefined> {
    const result = await db.update(leads)
      .set({ ...lead, updatedAt: new Date() })
      .where(eq(leads.id, id))
      .returning();
    return result[0];
  }

  async deleteLead(id: string): Promise<boolean> {
    const result = await db.delete(leads).where(eq(leads.id, id)).returning();
    return result.length > 0;
  }

  // Weather Alerts
  async getWeatherAlerts(userId: string): Promise<WeatherAlert[]> {
    return await db.select()
      .from(weatherAlerts)
      .where(eq(weatherAlerts.userId, userId))
      .orderBy(desc(weatherAlerts.createdAt))
      .limit(10);
  }

  async getWeatherAlert(id: string): Promise<WeatherAlert | undefined> {
    const result = await db.select().from(weatherAlerts).where(eq(weatherAlerts.id, id)).limit(1);
    return result[0];
  }

  async createWeatherAlert(alert: InsertWeatherAlert): Promise<WeatherAlert> {
    const result = await db.insert(weatherAlerts).values(alert).returning();
    return result[0];
  }

  async updateWeatherAlert(id: string, campaignLaunched: boolean, contactsTargeted: number): Promise<WeatherAlert | undefined> {
    const result = await db.update(weatherAlerts)
      .set({ campaignLaunched, contactsTargeted })
      .where(eq(weatherAlerts.id, id))
      .returning();
    return result[0];
  }

  // Dashboard Stats
  async getDashboardStats(userId: string): Promise<{
    callsAnswered: number;
    missedRecovered: number;
    inspectionsBooked: number;
    quotesSent: number;
    jobsWon: number;
    estimatedRevenue: number;
    reviewsCollected: number;
  }> {
    // Count calls
    const callsResult = await db.select({
      answered: sql<number>`COUNT(CASE WHEN status = 'answered' THEN 1 END)`,
      missed: sql<number>`COUNT(CASE WHEN status = 'missed' THEN 1 END)`,
      booked: sql<number>`COUNT(CASE WHEN booked = true THEN 1 END)`,
    }).from(calls).where(eq(calls.userId, userId));

    // Count leads
    const leadsResult = await db.select({
      quoted: sql<number>`COUNT(CASE WHEN stage = 'Quoted' THEN 1 END)`,
      won: sql<number>`COUNT(CASE WHEN stage = 'Won' THEN 1 END)`,
      revenue: sql<number>`COALESCE(SUM(CASE WHEN stage = 'Won' THEN estimated_value ELSE 0 END), 0)`,
    }).from(leads).where(eq(leads.userId, userId));

    return {
      callsAnswered: Number(callsResult[0]?.answered || 0),
      missedRecovered: Number(callsResult[0]?.missed || 0),
      inspectionsBooked: Number(callsResult[0]?.booked || 0),
      quotesSent: Number(leadsResult[0]?.quoted || 0),
      jobsWon: Number(leadsResult[0]?.won || 0),
      estimatedRevenue: Number(leadsResult[0]?.revenue || 0),
      reviewsCollected: 0, // Placeholder for future implementation
    };
  }
}

export const storage = new DatabaseStorage();
