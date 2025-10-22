import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import coinGeckoAPI from '../services/api';
import { useLocalStorage } from '../hooks/useLocalStorage';
import PriceChange from '../components/PriceChange';
import Sparkline from '../components/Sparkline';
import { formatPrice, formatMarketCap, formatVolume } from '../utils/format';
import type { WatchlistItem } from '../types';
import toast from 'react-hot-toast';

export default function Watchlist() {
  const [watchlist, setWatchlist] = useLocalStorage<WatchlistItem[]>('watchlist', []);

  const { data: coins, isLoading, refetch } = useQuery({
    queryKey: ['watchlist-coins', watchlist.map(w => w.coinId)],
    queryFn: () => {
      const coinIds = watchlist.map(w => w.coinId);
      if (coinIds.length === 0) return [];
      return coinGeckoAPI.getCoinsByIds(coinIds);
    },
    enabled: watchlist.length > 0,
    staleTime: 30000,
    refetchInterval: 60000,
  });

  const removeFromWatchlist = (coinId: string) => {
    setWatchlist(watchlist.filter((item) => item.coinId !== coinId));
    toast.success('Removed from watchlist');
    refetch();
  };

  const clearWatchlist = () => {
    if (window.confirm('Are you sure you want to clear your entire watchlist?')) {
      setWatchlist([]);
      toast.success('Watchlist cleared');
    }
  };

  if (watchlist.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="w-24 h-24 mx-auto text-gray-400 dark:text-gray-600 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Your Watchlist is Empty
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Your watchlist is empty — add coins to keep an eye on their prices.
        </p>
        <Link to="/" className="btn btn-primary">
          Browse Cryptocurrencies
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">My Watchlist</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Tracking {watchlist.length} {watchlist.length === 1 ? 'coin' : 'coins'}
          </p>
        </div>
        {watchlist.length > 0 && (
          <button
            onClick={clearWatchlist}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Clear All</span>
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(watchlist.length)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4" />
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/6" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : coins && coins.length > 0 ? (
        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4">#</th>
                <th className="text-left py-3 px-4">Coin</th>
                <th className="text-right py-3 px-4">Price</th>
                <th className="text-right py-3 px-4">24h %</th>
                <th className="text-right py-3 px-4">Market Cap</th>
                <th className="text-right py-3 px-4">Volume (24h)</th>
                <th className="text-center py-3 px-4">Last 7 Days</th>
                <th className="text-center py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin) => (
                <tr
                  key={coin.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-400">
                    {coin.market_cap_rank}
                  </td>
                  <td className="py-4 px-4">
                    <Link to={`/coin/${coin.id}`} className="flex items-center space-x-3 group">
                      <img src={coin.image} alt={coin.name} className="w-8 h-8" />
                      <div>
                        <div className="font-medium group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {coin.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 uppercase">
                          {coin.symbol}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="py-4 px-4 text-right font-medium">
                    {formatPrice(coin.current_price)}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <PriceChange change={coin.price_change_percentage_24h} />
                  </td>
                  <td className="py-4 px-4 text-right">
                    {formatMarketCap(coin.market_cap)}
                  </td>
                  <td className="py-4 px-4 text-right">
                    {formatVolume(coin.total_volume)}
                  </td>
                  <td className="py-4 px-4">
                    {coin.sparkline_in_7d?.price && (
                      <Sparkline
                        data={coin.sparkline_in_7d.price}
                        change={coin.price_change_percentage_24h}
                        className="w-32 mx-auto"
                      />
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => removeFromWatchlist(coin.id)}
                      className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                      aria-label="Remove from watchlist"
                      title="Remove from watchlist"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            No coins in your watchlist.
          </p>
        </div>
      )}
    </div>
  );
}
