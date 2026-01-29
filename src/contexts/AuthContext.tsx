import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { authService } from "@/services/auth.service";
import { tokenUtils } from "@/utils/token";

export type Role = "admin" | "content_manager" | "moderator" | "end_user";
export type Tenant = "central" | "state_delhi" | "state_maharashtra";

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: Role;
  tenant: Tenant;
  tenants: Tenant[];
  avatar?: string;
  has2FA: boolean;
  permissions: string[];
}

interface RegisterData {
  name: string;
  email: string;
  mobile: string;
  password: string;
  tenant?: Tenant;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, captchaToken?: string) => Promise<boolean>; // Returns true if 2FA needed
  logout: () => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  verify2FA: (code: string) => Promise<void>;
  switchTenant: (tenant: Tenant) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tempToken, setTempToken] = useState<string | null>(null);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const accessToken = tokenUtils.getAccessToken();
        if (accessToken) {
          const response = await authService.getCurrentUser();
          if (response && (response as any).success) {
            setUser((response as any).data.user);
          }
        }
      } catch (error) {
        console.error("Auth initialization failed:", error);
        tokenUtils.removeTokens();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string, captchaToken?: string) => {
    setIsLoading(true);
    tokenUtils.removeTokens(); // Clean up stale tokens
    try {
      const response = await authService.login(email, password, captchaToken);

      if (response.requires2FA && response.tempToken) {
        setTempToken(response.tempToken);
        // We don't set user yet, wait for 2FA
        return true;
      }

      if (response.success && response.data) {
        const { user, accessToken, refreshToken } = response.data;
        // Tokens are set in cookies by backend (httpOnly) usually, 
        // but if we received them in body we can set them for client access if needed
        // Assuming backend sets httpOnly cookies for security, we might not need to do anything with tokens here
        // UNLESS we are in a setup where we need to manually handle them.
        // My implementation returned them.

        // Manual token handling (if backend doesn't set httpOnly or we want dual)
        tokenUtils.setAccessToken(accessToken);
        tokenUtils.setRefreshToken(refreshToken);

        setUser(user);
        return false;
      }

      throw new Error(response.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const verify2FA = async (code: string) => {
    setIsLoading(true);
    try {
      // If we have a temp token, we might need to use it.
      // But verify2FA usually uses the user context or a temp session.
      // My backend verify-2fa expects authenticated user. 
      // If implemented as "login 2nd step", the endpoint might be different or require temp token.

      // Wait, my backend implementation of /verify-2fa requires 'authenticate' middleware.
      // That middleware checks access token.
      // So I should have used the tempToken as access token for this request?
      // Yes, I need to make sure the axios request uses the tempToken.

      if (tempToken) {
        tokenUtils.setAccessToken(tempToken);
      }

      const response = await authService.verify2FA(code);

      if ((response as any).success && (response as any).data) {
        const { user: userData, accessToken, refreshToken } = (response as any).data;

        tokenUtils.setAccessToken(accessToken);
        tokenUtils.setRefreshToken(refreshToken);
        setUser(userData);
        setTempToken(null);
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    tokenUtils.removeTokens(); // Clean up stale tokens
    try {
      const response = await authService.register(data);
      if ((response as any).success && (response as any).data) {
        const { user, accessToken, refreshToken } = (response as any).data;
        tokenUtils.setAccessToken(accessToken);
        tokenUtils.setRefreshToken(refreshToken);
        setUser(user);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      tokenUtils.removeTokens();
      setUser(null);
    }
  };

  const switchTenant = async (tenant: Tenant) => {
    setIsLoading(true);
    try {
      const response = await authService.switchTenant(tenant);
      if ((response as any).success && (response as any).data) {
        tokenUtils.setAccessToken((response as any).data.accessToken);
        // Update user object with new tenant
        if (user) {
          setUser({ ...user, tenant });
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        register,
        verify2FA,
        switchTenant,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
