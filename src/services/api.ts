import axios, { AxiosInstance, AxiosError } from 'axios';
import type { Coin, CoinDetail, MarketChartData } from '../types/coin';

const BASE_URL = 'https://api.coingecko.com/api/v3';

class CoinGeckoAPI {
  private client: AxiosInstance;
  private requestQueue: Array<() => void> = [];
  private isProcessing = false;
  private readonly RATE_LIMIT_DELAY = 1500; // 1.5s between requests to respect free tier limits

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: {
        'Accept': 'application/json',
      },
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 429) {
          console.warn('Rate limit exceeded. Retrying after delay...');
          return new Promise((resolve) => {
            setTimeout(() => {
              resolve(this.client.request(error.config!));
            }, 5000);
          });
        }
        return Promise.reject(error);
      }
    );
  }

  private async rateLimitedRequest<T>(requestFn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.requestQueue.push(async () => {
        try {
          const result = await requestFn();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });

      if (!this.isProcessing) {
        this.processQueue();
      }
    });
  }

  private async processQueue(): Promise<void> {
    if (this.requestQueue.length === 0) {
      this.isProcessing = false;
      return;
    }

    this.isProcessing = true;
    const request = this.requestQueue.shift();
    
    if (request) {
      await request();
      await new Promise((resolve) => setTimeout(resolve, this.RATE_LIMIT_DELAY));
      this.processQueue();
    }
  }

  async getMarketData(
    page = 1,
    perPage = 50,
    currency = 'usd'
  ): Promise<Coin[]> {
    return this.rateLimitedRequest(async () => {
      const response = await this.client.get<Coin[]>('/coins/markets', {
        params: {
          vs_currency: currency,
          order: 'market_cap_desc',
          per_page: perPage,
          page,
          sparkline: true,
          price_change_percentage: '24h,7d',
        },
      });
      return response.data;
    });
  }

  async getCoinDetail(coinId: string): Promise<CoinDetail> {
    return this.rateLimitedRequest(async () => {
      const response = await this.client.get<CoinDetail>(`/coins/${coinId}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
          sparkline: false,
        },
      });
      return response.data;
    });
  }

  async getMarketChart(
    coinId: string,
    days: number | 'max',
    currency = 'usd'
  ): Promise<MarketChartData> {
    return this.rateLimitedRequest(async () => {
      const response = await this.client.get<MarketChartData>(
        `/coins/${coinId}/market_chart`,
        {
          params: {
            vs_currency: currency,
            days,
            interval: days === 1 ? 'hourly' : 'daily',
          },
        }
      );
      return response.data;
    });
  }

  async searchCoins(query: string): Promise<Coin[]> {
    if (!query.trim()) return [];
    
    return this.rateLimitedRequest(async () => {
      const response = await this.client.get<Coin[]>('/coins/markets', {
        params: {
          vs_currency: 'usd',
          ids: query.toLowerCase(),
          order: 'market_cap_desc',
          per_page: 10,
          sparkline: false,
        },
      });
      return response.data;
    });
  }

  async getCoinsByIds(ids: string[]): Promise<Coin[]> {
    if (ids.length === 0) return [];
    
    return this.rateLimitedRequest(async () => {
      const response = await this.client.get<Coin[]>('/coins/markets', {
        params: {
          vs_currency: 'usd',
          ids: ids.join(','),
          order: 'market_cap_desc',
          sparkline: true,
          price_change_percentage: '24h',
        },
      });
      return response.data;
    });
  }
}

export const coinGeckoAPI = new CoinGeckoAPI();
export default coinGeckoAPI;
