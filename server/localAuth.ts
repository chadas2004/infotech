import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import type { Express, RequestHandler } from "express";
import { storage } from "./storage";

export function setupLocalAuth(app: Express) {
  // Configure passport local strategy
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const admin = await storage.getAdminByUsername(username);
        
        if (!admin) {
          return done(null, false, { message: "Nom d'utilisateur ou mot de passe incorrect" });
        }

        const isValidPassword = await bcrypt.compare(password, admin.passwordHash);
        
        if (!isValidPassword) {
          return done(null, false, { message: "Nom d'utilisateur ou mot de passe incorrect" });
        }

        return done(null, { id: admin.id, username: admin.username });
      } catch (error) {
        return done(error);
      }
    })
  );

  // Login route
  app.post("/api/admin/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: "Erreur serveur" });
      }
      
      if (!user) {
        return res.status(401).json({ message: info?.message || "Authentification échouée" });
      }

      req.login(user, (loginErr) => {
        if (loginErr) {
          return res.status(500).json({ message: "Erreur de connexion" });
        }
        return res.json({ message: "Connexion réussie", user });
      });
    })(req, res, next);
  });

  // Logout route
  app.post("/api/admin/logout", (req, res) => {
    req.logout(() => {
      res.json({ message: "Déconnexion réussie" });
    });
  });

  // Check auth status
  app.get("/api/admin/status", (req, res) => {
    if (req.isAuthenticated() && req.user) {
      res.json({ authenticated: true, user: req.user });
    } else {
      res.json({ authenticated: false });
    }
  });
}

// Middleware to check if user is authenticated as admin
export const isAdmin: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated() && req.user) {
    return next();
  }
  return res.status(401).json({ message: "Non autorisé" });
};
