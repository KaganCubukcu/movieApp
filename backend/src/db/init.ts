import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pool from "../config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const initializeDatabase = async () => {
    try {
        const schemaPath = path.join(__dirname, "schema.sql");
        const sql = fs.readFileSync(schemaPath, "utf8");

        await pool.query(sql);
        console.log("✅ Database tables created successfully!");
    } catch (error) {
        console.error("❌ Error initializing database:", error);
    }
}

initializeDatabase();
