import bcrypt from "bcryptjs";
import { db } from "../db";
import { admins } from "@shared/schema";
import { eq } from "drizzle-orm";

async function createAdmin() {
  const username = "infotech2025";
  const password = "infotech2025";

  try {
    // Check if admin already exists
    const existingAdmin = await db.select().from(admins).where(eq(admins.username, username));
    
    if (existingAdmin.length > 0) {
      console.log("Admin already exists. Updating password...");
      
      const passwordHash = await bcrypt.hash(password, 10);
      await db.update(admins)
        .set({ passwordHash })
        .where(eq(admins.username, username));
      
      console.log("Password updated successfully!");
    } else {
      console.log("Creating new admin...");
      
      const passwordHash = await bcrypt.hash(password, 10);
      await db.insert(admins).values({
        username,
        passwordHash,
      });
      
      console.log("Admin created successfully!");
    }
    
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
}

createAdmin();
