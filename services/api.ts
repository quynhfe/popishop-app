// API Configuration
// Khi có backend thật, chỉ cần đổi BASE_URL và bỏ mock service
export const API_BASE_URL = "http://localhost:3000";

// Centralized fetch wrapper (sẽ dùng khi có backend thật)
export async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = await getStoredToken();

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: "Request failed" }));
        throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
}

// Helper to get stored token
async function getStoredToken(): Promise<string | null> {
    try {
        const AsyncStorage = (await import("@react-native-async-storage/async-storage")).default;
        return await AsyncStorage.getItem("auth_token");
    } catch {
        return null;
    }
}
