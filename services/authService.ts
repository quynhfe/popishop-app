import AsyncStorage from '@react-native-async-storage/async-storage';
import { findUserByEmail, insertUser } from './database';

// ============================================================
// Auth Service — Using SQLite for user data
// AsyncStorage for session and Remember Me management
// ============================================================

const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  CURRENT_USER: 'current_user',
  REMEMBER_ME: 'remember_me_status',
  SAVED_EMAIL: 'saved_email',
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
 * Login: Check email & password in SQLite
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  if (!email || !password) {
    throw new Error('Please enter both email and password');
  }

  const user = findUserByEmail(email);

  if (!user) {
    throw new Error('Email not registered');
  }

  if (user.password !== password) {
    throw new Error('Invalid password');
  }

  const token = `token-${user.id}-${Date.now()}`;
  const safeUser = stripPassword(user);

  await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
  await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));

  return { token, user: safeUser };
}

/**
 * Register: Create new user in SQLite
 */
export async function register(
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  // 1. Validation for empty fields
  if (!name || !email || !password) {
    throw new Error('Please fill in all fields');
  }

  // 2. Correct email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Invalid email format. Please use a valid email address.');
  }

  // 3. Password length validation (Optional but recommended)
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters long');
  }

  // 4. Check for duplicate email in SQLite
  const existing = findUserByEmail(email);
  if (existing) {
    throw new Error('This email is already registered');
  }

  // 5. Insert new user into SQLite
  const newUser = insertUser(name, email, password);

  // 6. Generate session token
  const token = `token-${newUser.id}-${Date.now()}`;
  const safeUser = stripPassword(newUser);

  // 7. Save session for auto-login
  await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
  await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));

  return { token, user: safeUser };
}

/**
 * Remember Me Logic
 */
export async function setRememberMeStatus(email: string, status: boolean) {
  await AsyncStorage.setItem(STORAGE_KEYS.REMEMBER_ME, JSON.stringify(status));
  if (status) {
    await AsyncStorage.setItem(STORAGE_KEYS.SAVED_EMAIL, email);
  } else {
    await AsyncStorage.removeItem(STORAGE_KEYS.SAVED_EMAIL);
  }
}

export async function getRememberedInfo() {
  const statusStr = await AsyncStorage.getItem(STORAGE_KEYS.REMEMBER_ME);
  const email = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_EMAIL);
  const isRemembered = statusStr ? JSON.parse(statusStr) : false;

  return {
    email: isRemembered ? email || '' : '',
    status: isRemembered,
  };
}

/**
 * Session Helpers
 */
export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export async function logout(): Promise<void> {
  await AsyncStorage.multiRemove([STORAGE_KEYS.TOKEN, STORAGE_KEYS.CURRENT_USER]);
}

// ─── Helper ──────────────────────────────────────────────────

function stripPassword(user: {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
  created_at: string;
}): User {
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
