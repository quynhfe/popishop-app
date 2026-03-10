import AsyncStorage from "@react-native-async-storage/async-storage";
import { findUserByEmail, insertUser } from "./database";

// ============================================================
// Auth Service — Sử dụng SQLite cho user data
// AsyncStorage chỉ dùng cho token/session management
// ============================================================

const STORAGE_KEYS = {
    TOKEN: "auth_token",
    CURRENT_USER: "current_user",
} as const;

export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
}

interface AuthResponse {
    token: string;
    user: User;
}

// ─── Auth Functions ──────────────────────────────────────────

/**
 * Login: Kiểm tra email & password trong SQLite
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
    if (!email || !password) {
        throw new Error("Vui lòng nhập email và mật khẩu");
    }

    const user = findUserByEmail(email);

    if (!user) {
        throw new Error("Email chưa được đăng ký");
    }

    if (user.password !== password) {
        throw new Error("Mật khẩu không đúng");
    }

    // Generate mock token
    const token = `token-${user.id}-${Date.now()}`;
    const safeUser = stripPassword(user);

    // Save session
    await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));

    return { token, user: safeUser };
}

/**
 * Register: Tạo user mới trong SQLite
 */
export async function register(
    name: string,
    email: string,
    password: string
): Promise<AuthResponse> {
    // Validation
    if (!name || !email || !password) {
        throw new Error("Vui lòng điền đầy đủ thông tin");
    }

    if (!email.includes("@")) {
        throw new Error("Email không hợp lệ");
    }

    if (password.length < 6) {
        throw new Error("Mật khẩu phải có ít nhất 6 ký tự");
    }

    // Check duplicate email
    const existing = findUserByEmail(email);
    if (existing) {
        throw new Error("Email đã được đăng ký");
    }

    // Insert into SQLite
    const newUser = insertUser(name, email, password);

    // Generate token & auto-login
    const token = `token-${newUser.id}-${Date.now()}`;
    const safeUser = stripPassword(newUser);

    await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));

    return { token, user: safeUser };
}

/**
 * Lấy token đã lưu
 */
export async function getToken(): Promise<string | null> {
    return AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
}

/**
 * Lấy user hiện tại
 */
export async function getCurrentUser(): Promise<User | null> {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
}

/**
 * Đăng xuất — xóa token & user session
 */
export async function logout(): Promise<void> {
    await AsyncStorage.multiRemove([STORAGE_KEYS.TOKEN, STORAGE_KEYS.CURRENT_USER]);
}

// ─── Helper ──────────────────────────────────────────────────

function stripPassword(user: { id: number; name: string; email: string; password: string; role: string; created_at: string }): User {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
}
