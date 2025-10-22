export interface Alert {
  id: string;
  coinId: string;
  coinName: string;
  coinSymbol: string;
  type: 'above' | 'below';
  targetPrice: number;
  currentPrice: number;
  createdAt: number;
  triggeredAt?: number;
  isActive: boolean;
}

export interface WatchlistItem {
  coinId: string;
  addedAt: number;
}

export type SortField = 'market_cap_rank' | 'current_price' | 'price_change_percentage_24h' | 'market_cap' | 'total_volume';
export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}

export type ViewMode = 'list' | 'grid';

export type Theme = 'light' | 'dark';
