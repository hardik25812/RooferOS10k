import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCallSchema, insertLeadSchema, updateLeadSchema, insertWeatherAlertSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Mock user ID for prototype (in production, this would come from auth session)
  const MOCK_USER_ID = "demo-user";

  // Supabase config endpoint for client-side auth
  app.get("/api/config", (req, res) => {
    res.json({
      supabaseUrl: process.env.SUPABASE_URL || '',
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
    });
  });

  // Dashboard Stats
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getDashboardStats(MOCK_USER_ID);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // Calls
  app.get("/api/calls", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const callsList = await storage.getCalls(MOCK_USER_ID, limit);
      res.json(callsList);
    } catch (error) {
      console.error("Error fetching calls:", error);
      res.status(500).json({ error: "Failed to fetch calls" });
    }
  });

  app.get("/api/calls/:id", async (req, res) => {
    try {
      const call = await storage.getCall(req.params.id);
      if (!call) {
        return res.status(404).json({ error: "Call not found" });
      }
      res.json(call);
    } catch (error) {
      console.error("Error fetching call:", error);
      res.status(500).json({ error: "Failed to fetch call" });
    }
  });

  app.post("/api/calls", async (req, res) => {
    try {
      const validatedData = insertCallSchema.parse({
        ...req.body,
        userId: MOCK_USER_ID,
      });
      const call = await storage.createCall(validatedData);
      res.status(201).json(call);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid call data", details: error.errors });
      }
      console.error("Error creating call:", error);
      res.status(500).json({ error: "Failed to create call" });
    }
  });

  // Leads
  app.get("/api/leads", async (req, res) => {
    try {
      const leadsList = await storage.getLeads(MOCK_USER_ID);
      res.json(leadsList);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  app.get("/api/leads/:id", async (req, res) => {
    try {
      const lead = await storage.getLead(req.params.id);
      if (!lead) {
        return res.status(404).json({ error: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      console.error("Error fetching lead:", error);
      res.status(500).json({ error: "Failed to fetch lead" });
    }
  });

  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse({
        ...req.body,
        userId: MOCK_USER_ID,
      });
      const lead = await storage.createLead(validatedData);
      res.status(201).json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid lead data", details: error.errors });
      }
      console.error("Error creating lead:", error);
      res.status(500).json({ error: "Failed to create lead" });
    }
  });

  app.patch("/api/leads/:id", async (req, res) => {
    try {
      const validatedData = updateLeadSchema.parse(req.body);
      const lead = await storage.updateLead(req.params.id, validatedData);
      if (!lead) {
        return res.status(404).json({ error: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid lead data", details: error.errors });
      }
      console.error("Error updating lead:", error);
      res.status(500).json({ error: "Failed to update lead" });
    }
  });

  app.delete("/api/leads/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteLead(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Lead not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting lead:", error);
      res.status(500).json({ error: "Failed to delete lead" });
    }
  });

  // Weather Alerts
  app.get("/api/weather-alerts", async (req, res) => {
    try {
      const alerts = await storage.getWeatherAlerts(MOCK_USER_ID);
      res.json(alerts);
    } catch (error) {
      console.error("Error fetching weather alerts:", error);
      res.status(500).json({ error: "Failed to fetch weather alerts" });
    }
  });

  app.post("/api/weather-alerts", async (req, res) => {
    try {
      const validatedData = insertWeatherAlertSchema.parse({
        ...req.body,
        userId: MOCK_USER_ID,
      });
      const alert = await storage.createWeatherAlert(validatedData);
      res.status(201).json(alert);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid alert data", details: error.errors });
      }
      console.error("Error creating weather alert:", error);
      res.status(500).json({ error: "Failed to create weather alert" });
    }
  });

  app.patch("/api/weather-alerts/:id/launch-campaign", async (req, res) => {
    try {
      const { contactsTargeted } = req.body;
      const alert = await storage.updateWeatherAlert(
        req.params.id, 
        true, 
        contactsTargeted || 0
      );
      if (!alert) {
        return res.status(404).json({ error: "Weather alert not found" });
      }
      res.json(alert);
    } catch (error) {
      console.error("Error launching campaign:", error);
      res.status(500).json({ error: "Failed to launch campaign" });
    }
  });

  // ===========================================
  // VAPI WEBHOOK - Live Phone Call Integration
  // ===========================================
  app.post("/api/webhooks/vapi", async (req, res) => {
    try {
      const payload = req.body;
      
      // Log incoming webhook for debugging
      console.log("[VAPI Webhook] Received:", JSON.stringify(payload, null, 2));
      
      // Extract call data from Vapi payload
      // Vapi sends different event types - we care about "end-of-call-report"
      const eventType = payload.message?.type || payload.type;
      
      if (eventType === "end-of-call-report" || eventType === "call.ended" || !eventType) {
        // Extract relevant fields (adjust based on actual Vapi payload structure)
        const callerNumber = payload.message?.customer?.number 
          || payload.customer?.number 
          || payload.call?.customer?.number
          || payload.phoneNumber
          || "Unknown";
          
        const callerName = payload.message?.customer?.name 
          || payload.customer?.name 
          || payload.call?.customer?.name
          || payload.callerName
          || "Unknown Caller";
          
        const transcript = payload.message?.transcript 
          || payload.transcript 
          || "";
          
        const summary = payload.message?.summary 
          || payload.summary 
          || payload.message?.analysis?.summary
          || "Call received via Vapi";
          
        const intent = payload.message?.analysis?.intent 
          || payload.intent 
          || "lead";
          
        const duration = payload.message?.durationSeconds 
          || payload.durationSeconds 
          || payload.call?.duration
          || 0;
          
        const appointmentBooked = payload.message?.analysis?.appointmentBooked 
          || payload.appointmentBooked 
          || false;

        // Normalize phone number
        const normalizedPhone = callerNumber.replace(/\D/g, '');
        
        // Check if lead already exists by phone number
        let lead = await storage.getLeadByPhone(MOCK_USER_ID, normalizedPhone);
        
        if (lead) {
          // Update existing lead with new contact info
          lead = await storage.updateLead(lead.id, {
            lastContactedAt: new Date(),
            notes: lead.notes 
              ? `${lead.notes}\n---\n[${new Date().toISOString()}] New call received: ${summary}`
              : `[${new Date().toISOString()}] Call received: ${summary}`,
          });
          console.log(`[VAPI Webhook] Updated existing lead: ${lead?.id}`);
        } else {
          // Create new lead
          lead = await storage.createLead({
            userId: MOCK_USER_ID,
            name: callerName,
            phoneNumber: callerNumber,
            address: "Address pending - follow up required",
            estimatedValue: 0,
            stage: "New",
            issueType: mapIntentToIssueType(intent),
            notes: `[${new Date().toISOString()}] Initial call: ${summary}`,
            nextAction: "Call back to gather more information",
            lastContactedAt: new Date(),
          });
          console.log(`[VAPI Webhook] Created new lead: ${lead.id}`);
        }

        // Create call record linked to the interaction
        const call = await storage.createCall({
          userId: MOCK_USER_ID,
          caller: callerName,
          phoneNumber: callerNumber,
          status: "answered",
          duration: formatDuration(duration),
          summary: summary,
          transcript: transcript || null,
          intent: mapVapiIntent(intent),
          booked: appointmentBooked,
        });
        console.log(`[VAPI Webhook] Created call record: ${call.id}`);

        // ============================================
        // HOOKS FOR FUTURE INTEGRATIONS
        // ============================================
        
        // HOOK: Google Calendar Booking (future implementation)
        if (appointmentBooked) {
          // TODO: When Google Calendar is connected:
          // await googleCalendar.createEvent({
          //   title: `Roof Inspection - ${callerName}`,
          //   customer: { name: callerName, phone: callerNumber },
          //   notes: summary,
          // });
          console.log("[HOOK] Calendar booking triggered - integration pending");
        }

        // HOOK: SMS Confirmation (future implementation)
        // TODO: When Twilio/SMS is connected:
        // await smsService.sendConfirmation({
        //   to: callerNumber,
        //   message: `Thanks for calling! We'll be in touch shortly.`,
        // });
        console.log("[HOOK] SMS confirmation triggered - integration pending");

        res.status(200).json({
          success: true,
          leadId: lead?.id,
          callId: call.id,
          message: "Call processed successfully",
        });
      } else {
        // Acknowledge other event types but don't process
        console.log(`[VAPI Webhook] Ignoring event type: ${eventType}`);
        res.status(200).json({ success: true, message: "Event acknowledged" });
      }
    } catch (error) {
      console.error("[VAPI Webhook] Error processing call:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to process call webhook" 
      });
    }
  });

  return httpServer;
}

// Helper: Map Vapi intent to issue type
function mapIntentToIssueType(intent: string): string {
  const intentLower = intent.toLowerCase();
  if (intentLower.includes("leak")) return "leak";
  if (intentLower.includes("hail")) return "hail";
  if (intentLower.includes("replace")) return "replacement";
  if (intentLower.includes("shingle")) return "shingles";
  if (intentLower.includes("repair")) return "repair";
  return "repair"; // default
}

// Helper: Map Vapi intent to our call intent
function mapVapiIntent(intent: string): "lead" | "spam" | "vendor" | "existing_customer" {
  const intentLower = intent.toLowerCase();
  if (intentLower.includes("spam")) return "spam";
  if (intentLower.includes("vendor")) return "vendor";
  if (intentLower.includes("existing") || intentLower.includes("customer")) return "existing_customer";
  return "lead"; // default
}

// Helper: Format seconds to mm:ss
function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
