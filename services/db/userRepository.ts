import { getDatabase } from "./index";

// ─── User Interface ────────────────────────────────────────────

export interface DBUser {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
    created_at: string;
}

// ─── User Queries ─────────────────────────────────────────────

export function findUserByEmail(email: string): DBUser | null {
    const database = getDatabase();
    const result = database.getFirstSync<DBUser>(
        "SELECT * FROM users WHERE LOWER(email) = LOWER(?)",
        [email]
    );
    return result ?? null;
}

export function insertUser(name: string, email: string, password: string): DBUser {
    const database = getDatabase();
    const result = database.runSync(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email.toLowerCase(), password]
    );
    return {
        id: result.lastInsertRowId,
        name,
        email: email.toLowerCase(),
        password,
        role: "user",
        created_at: new Date().toISOString(),
    };
}
