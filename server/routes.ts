import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { readFileSync } from "fs";
import { join } from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Finance data endpoint
  app.get("/api/finance-data", (req, res) => {
    try {
      const financeDataPath = join(process.cwd(), "public", "data", "finance-data.json");
      const financeData = readFileSync(financeDataPath, "utf-8");
      const parsedData = JSON.parse(financeData);
      res.json(parsedData);
    } catch (error) {
      console.error("Error reading finance data:", error);
      res.status(500).json({ error: "Failed to load finance data" });
    }
  });

  // User profiles endpoints
  app.get("/api/user-profiles/:email", (req, res) => {
    try {
      const profilesPath = join(process.cwd(), "public", "data", "user-profiles.json");
      const profilesData = readFileSync(profilesPath, "utf-8");
      const parsedData = JSON.parse(profilesData);
      const userEmail = req.params.email;
      const userProfile = parsedData.profiles[userEmail];
      
      if (userProfile) {
        res.json(userProfile);
      } else {
        res.status(404).json({ error: "Profile not found" });
      }
    } catch (error) {
      console.error("Error reading user profile:", error);
      res.status(500).json({ error: "Failed to load user profile" });
    }
  });

  app.post("/api/user-profiles/:email", (req, res) => {
    try {
      const profilesPath = join(process.cwd(), "public", "data", "user-profiles.json");
      const profilesData = readFileSync(profilesPath, "utf-8");
      const parsedData = JSON.parse(profilesData);
      const userEmail = req.params.email;
      const profileData = req.body;
      
      // Add timestamp
      profileData.lastUpdated = new Date().toISOString();
      
      // Save profile data
      parsedData.profiles[userEmail] = profileData;
      
      // Write back to file
      const fs = require('fs');
      fs.writeFileSync(profilesPath, JSON.stringify(parsedData, null, 2));
      
      res.json({ success: true, profile: profileData });
    } catch (error) {
      console.error("Error saving user profile:", error);
      res.status(500).json({ error: "Failed to save user profile" });
    }
  });

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  return httpServer;
}
