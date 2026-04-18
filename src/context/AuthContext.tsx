import React, { createContext, useContext, useState, useEffect } from "react";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  loginMethod: "email" | "uae-pass" | "google" | "apple" | "biometric";
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  rememberMe: boolean;
  language: "en" | "ar";
  login: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  loginWithUAEPass: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  loginWithBiometric: () => Promise<void>;
  logout: () => void;
  setLanguage: (lang: "en" | "ar") => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [language, setLanguage] = useState<"en" | "ar">(
    () => (localStorage.getItem("language") as "en" | "ar") || "en"
  );

  // Check if user is remembered on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("savedUser");
    const savedRememberMe = localStorage.getItem("rememberMe") === "true";

    if (savedUser && savedRememberMe) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setRememberMe(true);
    }
  }, []);

  // Save language preference
  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const login = async (
    email: string,
    password: string,
    rememberMe: boolean
  ) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock validation
      if (!email || !password) {
        throw new Error("Email and password are required");
      }

      // Mock authentication (in production, this would call an API)
      const userData: AuthUser = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split("@")[0],
        loginMethod: "email",
      };

      setUser(userData);
      setRememberMe(rememberMe);

      if (rememberMe) {
        localStorage.setItem("savedUser", JSON.stringify(userData));
        localStorage.setItem("rememberMe", "true");
      } else {
        localStorage.removeItem("savedUser");
        localStorage.removeItem("rememberMe");
      }

      // Store session token (mock)
      localStorage.setItem("authToken", "mock-token-" + userData.id);
    } catch (error) {
      setUser(null);
      localStorage.removeItem("savedUser");
      localStorage.removeItem("rememberMe");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithUAEPass = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const userData: AuthUser = {
        id: Math.random().toString(36).substr(2, 9),
        email: "user@emirates.ae",
        name: "UAE Resident",
        loginMethod: "uae-pass",
      };

      setUser(userData);
      localStorage.setItem("authToken", "mock-token-" + userData.id);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const userData: AuthUser = {
        id: Math.random().toString(36).substr(2, 9),
        email: "user@gmail.com",
        name: "Google User",
        loginMethod: "google",
      };

      setUser(userData);
      localStorage.setItem("authToken", "mock-token-" + userData.id);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithApple = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const userData: AuthUser = {
        id: Math.random().toString(36).substr(2, 9),
        email: "user@icloud.com",
        name: "Apple User",
        loginMethod: "apple",
      };

      setUser(userData);
      localStorage.setItem("authToken", "mock-token-" + userData.id);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithBiometric = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const userData: AuthUser = {
        id: Math.random().toString(36).substr(2, 9),
        email: "biometric@pulscycle.ae",
        name: "Biometric User",
        loginMethod: "biometric",
      };

      setUser(userData);
      localStorage.setItem("authToken", "mock-token-" + userData.id);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setRememberMe(false);
    localStorage.removeItem("savedUser");
    localStorage.removeItem("rememberMe");
    localStorage.removeItem("authToken");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        rememberMe,
        language,
        login,
        loginWithUAEPass,
        loginWithGoogle,
        loginWithApple,
        loginWithBiometric,
        logout,
        setLanguage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
