import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertShipmentSchema, insertQuoteSchema, insertSubscriberSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // ===== PUBLIC ROUTES =====
  
  // Track shipment by tracking number
  app.get("/api/shipments/track/:trackingNumber", async (req, res) => {
    try {
      const { trackingNumber } = req.params;
      const shipment = await storage.getShipmentByTrackingNumber(trackingNumber);
      
      if (!shipment) {
        return res.status(404).json({ error: "Shipment not found" });
      }
      
      res.json(shipment);
    } catch (error) {
      console.error("Error tracking shipment:", error);
      res.status(500).json({ error: "Failed to track shipment" });
    }
  });
  
  // Submit a quote request
  app.post("/api/quotes", async (req, res) => {
    try {
      const result = insertQuoteSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).toString() 
        });
      }
      
      const quote = await storage.createQuote(result.data);
      res.status(201).json(quote);
    } catch (error) {
      console.error("Error creating quote:", error);
      res.status(500).json({ error: "Failed to create quote" });
    }
  });
  
  // Subscribe to delivery notifications
  app.post("/api/subscribe", async (req, res) => {
    try {
      const result = insertSubscriberSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).toString() 
        });
      }
      
      const subscriber = await storage.createSubscriber(result.data);
      res.status(201).json(subscriber);
    } catch (error) {
      console.error("Error creating subscriber:", error);
      res.status(500).json({ error: "Failed to subscribe" });
    }
  });
  
  // ===== ADMIN ROUTES =====
  // TODO: Add authentication middleware
  
  // Get all shipments
  app.get("/api/admin/shipments", async (req, res) => {
    try {
      const shipments = await storage.getAllShipments();
      res.json(shipments);
    } catch (error) {
      console.error("Error fetching shipments:", error);
      res.status(500).json({ error: "Failed to fetch shipments" });
    }
  });
  
  // Create new shipment
  app.post("/api/admin/shipments", async (req, res) => {
    try {
      const result = insertShipmentSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).toString() 
        });
      }
      
      const shipment = await storage.createShipment(result.data);
      res.status(201).json(shipment);
    } catch (error) {
      console.error("Error creating shipment:", error);
      res.status(500).json({ error: "Failed to create shipment" });
    }
  });
  
  // Update shipment
  app.patch("/api/admin/shipments/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const shipment = await storage.updateShipment(id, req.body);
      
      if (!shipment) {
        return res.status(404).json({ error: "Shipment not found" });
      }
      
      res.json(shipment);
    } catch (error) {
      console.error("Error updating shipment:", error);
      res.status(500).json({ error: "Failed to update shipment" });
    }
  });
  
  // Delete shipment
  app.delete("/api/admin/shipments/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteShipment(id);
      
      if (!success) {
        return res.status(404).json({ error: "Shipment not found" });
      }
      
      res.json({ message: "Shipment deleted successfully" });
    } catch (error) {
      console.error("Error deleting shipment:", error);
      res.status(500).json({ error: "Failed to delete shipment" });
    }
  });
  
  // Get all quotes
  app.get("/api/admin/quotes", async (req, res) => {
    try {
      const quotes = await storage.getAllQuotes();
      res.json(quotes);
    } catch (error) {
      console.error("Error fetching quotes:", error);
      res.status(500).json({ error: "Failed to fetch quotes" });
    }
  });
  
  // Update quote status
  app.patch("/api/admin/quotes/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      
      const quote = await storage.updateQuoteStatus(id, status);
      
      if (!quote) {
        return res.status(404).json({ error: "Quote not found" });
      }
      
      res.json(quote);
    } catch (error) {
      console.error("Error updating quote:", error);
      res.status(500).json({ error: "Failed to update quote" });
    }
  });

  return httpServer;
}
