import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type Role = "admin" | "content_manager" | "moderator" | "end_user";
export type Tenant = "central" | "state_delhi" | "state_maharashtra";

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: Role;
  tenant: Tenant;
  tenants: Tenant[]; // For users with multi-tenant access
  avatar?: string;
  has2FA: boolean;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
  verify2FA: (code: string) => Promise<void>;
  switchTenant: (tenant: Tenant) => void;
}

interface RegisterData {
  name: string;
  email: string;
  mobile: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demo
const MOCK_USERS: Record<string, User> = {
  "admin@gov.in": {
    id: "1",
    name: "Rajesh Kumar",
    email: "admin@gov.in",
    mobile: "+91 98765 43210",
    role: "admin",
    tenant: "central",
    tenants: ["central", "state_delhi"],
    has2FA: true,
    permissions: ["*"],
  },
  "content@gov.in": {
    id: "2",
    name: "Priya Sharma",
    email: "content@gov.in",
    mobile: "+91 98765 43211",
    role: "content_manager",
    tenant: "central",
    tenants: ["central"],
    has2FA: false,
    permissions: ["content.read", "content.write", "content.publish"],
  },
  "user@gov.in": {
    id: "3",
    name: "Amit Patel",
    email: "user@gov.in",
    mobile: "+91 98765 43212",
    role: "end_user",
    tenant: "central",
    tenants: ["central"],
    has2FA: false,
    permissions: ["content.read"],
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("gov-portal-user");
    return stored ? JSON.parse(stored) : null;
  });

  const [pendingUser, setPendingUser] = useState<User | null>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem("gov-portal-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("gov-portal-user");
    }
  }, [user]);

  const login = async (email: string, password: string,) => {
    // Mock login - check if user exists
    const mockUser = MOCK_USERS[email];
    if (mockUser && password === "password") {
      if (mockUser.has2FA) {
        setPendingUser(mockUser);
        throw new Error("2FA_REQUIRED");
      }
      setUser(mockUser);
    } else {
      throw new Error("Invalid credentials");
    }
  };

  const verify2FA = async (code: string) => {
    if (pendingUser && code === "123456") {
      setUser(pendingUser);
      setPendingUser(null);
    } else {
      throw new Error("Invalid 2FA code");
    }
  };

  const register = async (data: RegisterData) => {
    // Mock registration
    const newUser: User = {
      id: String(Date.now()),
      name: data.name,
      email: data.email,
      mobile: data.mobile,
      role: "end_user",
      tenant: "central",
      tenants: ["central"],
      has2FA: false,
      permissions: ["content.read"],
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
    setPendingUser(null);
  };

  const switchTenant = (tenant: Tenant) => {
    if (user && user.tenants.includes(tenant)) {
      setUser({ ...user, tenant });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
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
