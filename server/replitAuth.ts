import express from "express";
import type { RequestHandler } from "express";
import session from "express-session";
import { storage } from "./storage";

// Simple session-based authentication
export function getSession() {
  return session({
    secret: process.env.SESSION_SECRET || "corrydor-demo-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
    },
  });
}

export async function setupAuth(app: express.Express) {
  app.use(getSession());

  // Login route
  app.post("/api/login", async (req, res) => {
    try {
      const { email, password, role = "user" } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      // Simple demo authentication - in production, verify password properly
      let user = await storage.getUser(email);
      if (!user) {
        user = await storage.upsertUser({
          id: email,
          email,
          firstName: email.split("@")[0],
          role,
        });
      }

      // Set session
      (req.session as any).user = user;
      res.json(user);
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Register route
  app.post("/api/register", async (req, res) => {
    try {
      const { email, firstName, lastName, role = "user" } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const existingUser = await storage.getUser(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = await storage.upsertUser({
        id: email,
        email,
        firstName,
        lastName,
        role,
      });

      (req.session as any).user = user;
      res.json(user);
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });

  app.post("/api/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ message: "Logged out" });
    });
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = (req.session as any)?.user;

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  (req as any).user = { claims: { sub: user.id } };
  next();
};