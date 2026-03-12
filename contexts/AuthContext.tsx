import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import * as authService from "../services/authService";
import type { User } from "../services/authService";

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<User>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load saved auth state on app start
    useEffect(() => {
        (async () => {
            try {
                const [savedToken, savedUser] = await Promise.all([
                    authService.getToken(),
                    authService.getCurrentUser(),
                ]);
                if (savedToken && savedUser) {
                    setToken(savedToken);
                    setUser(savedUser);
                }
            } catch (error) {
                console.error("Failed to load auth state:", error);
            } finally {
                setIsLoading(false);
            }
        })();
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const result = await authService.login(email, password);
        setToken(result.token);
        setUser(result.user);
        return result.user;
    }, []);

    const register = useCallback(
        async (name: string, email: string, password: string) => {
            const result = await authService.register(name, email, password);
            setToken(result.token);
            setUser(result.user);
        },
        []
    );

    const logout = useCallback(async () => {
        await authService.logout();
        setToken(null);
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isLoading,
                isAuthenticated: !!token && !!user,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
