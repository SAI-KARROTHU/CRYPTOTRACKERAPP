import axios, { AxiosInstance } from 'axios';
import type { User, LoginData, RegisterData, AuthResponse } from '../types/auth';
import type { WatchlistItem, Alert } from '../types';

// Backend API base URL - Update this with your actual backend URL
const BACKEND_URL = (import.meta as any).env?.VITE_BACKEND_URL || 'http://localhost:5000/api';

console.log('🔧 Backend API URL:', BACKEND_URL);

class BackendAPI {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: BACKEND_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // ==================== Authentication ====================

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', {
      name: data.name,
      username: data.username,
      email: data.email,
      password: data.password,
      phone: data.phone,
      country: data.country,
    });
    return response.data;
  }

  async login(data: LoginData): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout');
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.client.get<User>('/auth/me');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.client.put<User>('/auth/profile', data);
    return response.data;
  }

  // ==================== Watchlist ====================

  async getWatchlist(): Promise<WatchlistItem[]> {
    const response = await this.client.get<WatchlistItem[]>('/watchlist');
    return response.data;
  }

  async addToWatchlist(coinId: string): Promise<WatchlistItem> {
    const response = await this.client.post<WatchlistItem>('/watchlist', { coinId });
    return response.data;
  }

  async removeFromWatchlist(coinId: string): Promise<void> {
    await this.client.delete(`/watchlist/${coinId}`);
  }

  async syncWatchlist(items: WatchlistItem[]): Promise<WatchlistItem[]> {
    const response = await this.client.post<WatchlistItem[]>('/watchlist/sync', { items });
    return response.data;
  }

  // ==================== Alerts ====================

  async getAlerts(): Promise<Alert[]> {
    const response = await this.client.get<Alert[]>('/alerts');
    return response.data;
  }

  async createAlert(alert: Omit<Alert, 'id' | 'createdAt'>): Promise<Alert> {
    const response = await this.client.post<Alert>('/alerts', alert);
    return response.data;
  }

  async deleteAlert(alertId: string): Promise<void> {
    await this.client.delete(`/alerts/${alertId}`);
  }

  async updateAlert(alertId: string, data: Partial<Alert>): Promise<Alert> {
    const response = await this.client.put<Alert>(`/alerts/${alertId}`, data);
    return response.data;
  }
}

export const backendAPI = new BackendAPI();
export default backendAPI;
