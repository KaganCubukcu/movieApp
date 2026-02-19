import pool from "../config/db.js";

export const createUser = async (username: string, email: string, passwordHash: string) => {
    const query = `
    INSERT INTO users (username, email, password)
    VALUES ($1, $2, $3)
    RETURNING id, username, email;
    `;
    const values = [username, email, passwordHash];

    const results = await pool.query(query, values);
    return results.rows[0];
}

export const getUserByEmail = async (email: string) => {
    const query = "SELECT * FROM users WHERE email = $1 AND deleted_at IS NULL LIMIT 1;";
    const res = await pool.query(query, [email]);
    return res.rows[0];
}