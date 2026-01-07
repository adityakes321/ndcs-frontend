import { axiosInstance } from '../lib/axios';

export class ApiService {
    protected endpoint: string;

    constructor(endpoint: string) {
        this.endpoint = endpoint;
    }

    protected async get<T>(path = '', params = {}) {
        const response = await axiosInstance.get<T>(`${this.endpoint}${path}`, { params });
        return response.data;
    }

    protected async post<T>(path = '', data = {}) {
        const response = await axiosInstance.post<T>(`${this.endpoint}${path}`, data);
        return response.data;
    }

    protected async put<T>(path = '', data = {}) {
        const response = await axiosInstance.put<T>(`${this.endpoint}${path}`, data);
        return response.data;
    }

    protected async patch<T>(path = '', data = {}) {
        const response = await axiosInstance.patch<T>(`${this.endpoint}${path}`, data);
        return response.data;
    }

    protected async delete<T>(path = '') {
        const response = await axiosInstance.delete<T>(`${this.endpoint}${path}`);
        return response.data;
    }
}
