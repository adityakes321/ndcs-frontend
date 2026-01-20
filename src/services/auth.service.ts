import { ApiService } from './api';
import { User, Tenant } from '../contexts/AuthContext';
import { axiosInstance } from '../lib/axios';

interface LoginResponse {
    success: boolean;
    message: string;
    data?: {
        user: User;
        accessToken: string;
        refreshToken: string;
    };
    requires2FA?: boolean;
    tempToken?: string;
}

interface RegisterData {
    name: string;
    email: string;
    mobile: string;
    password: string;
    tenant?: Tenant;
}

class AuthService extends ApiService {
    constructor() {
        super('/auth');
    }

    async login(email: string, password: string, captchaToken?: string): Promise<LoginResponse> {
        return this.post<LoginResponse>('/login', { email, password, captchaToken });
    }

    async register(data: RegisterData) {
        return this.post('/register', data);
    }

    async logout() {
        return this.post('/logout');
    }

    async getCurrentUser() {
        return this.get<{ success: boolean; data: { user: User } }>('/me');
    }

    async verify2FA(code: string) {
        return this.post('/verify-2fa', { code });
    }

    async refresh() {
        return this.post('/refresh');
    }

    async switchTenant(tenant: Tenant) {
        return this.post('/switch-tenant', { tenant });
    }

    // Bypass the interceptor for this specific check to avoid loops
    async checkAuth() {
        try {
            const response = await axiosInstance.get('/auth/me');
            return response.data;
        } catch (error) {
            return null;
        }
    }
}

export const authService = new AuthService();
