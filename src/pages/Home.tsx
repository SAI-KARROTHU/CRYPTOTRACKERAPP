import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import coinGeckoAPI from '../services/api';
import SearchInput from '../components/SearchInput';
import PriceChange from '../components/PriceChange';
import Sparkline from '../components/Sparkline';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatPrice, formatMarketCap, formatVolume } from '../utils/format';
import type { Coin } from '../types/coin';
import type { SortConfig, SortField, ViewMode, WatchlistItem } from '../types';

export default function Home() {
  const [page, setPage] = useState(1);
  const [perPage] = useState(50);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'market_cap_rank',
    order: 'asc',
  });
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [watchlist, setWatchlist] = useLocalStorage<WatchlistItem[]>('watchlist', []);

  const { data: coins, isLoading, error } = useQuery({
    queryKey: ['coins', page, perPage],
    queryFn: () => coinGeckoAPI.getMarketData(page, perPage),
    staleTime: 30000,
    refetchInterval: 60000,
  });

  const isInWatchlist = (coinId: string) => {
    return watchlist.some((item) => item.coinId === coinId);
  };

  const toggleWatchlist = (coinId: string) => {
    if (isInWatchlist(coinId)) {
      setWatchlist(watchlist.filter((item) => item.coinId !== coinId));
    } else {
      setWatchlist([...watchlist, { coinId, addedAt: Date.now() }]);
    }
  };

  const handleSort = (field: SortField) => {
    setSortConfig((prev) => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  const filteredAndSortedCoins = () => {
    if (!coins) return [];
    
    let filtered = [...coins];
    
    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (coin) =>
          coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[sortConfig.field] ?? 0;
      const bValue = b[sortConfig.field] ?? 0;
      
      if (sortConfig.order === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    
    return filtered;
  };

  const displayedCoins = filteredAndSortedCoins();

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 dark:text-red-400 text-lg font-medium">
          Error loading market data
        </div>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Please try again later or check your internet connection.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-3xl font-bold mb-4 md:mb-0">Cryptocurrency Market</h1>
        
        <div className="flex items-center space-x-4">
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 rounded-md p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
              aria-label="List view"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
              aria-label="Grid view"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <SearchInput
          onSearch={setSearchQuery}
          placeholder="Search by name or symbol..."
          className="max-w-md"
        />
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(10)].map((_, i) => (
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
      ) : viewMode === 'list' ? (
        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4">#</th>
                <th className="text-left py-3 px-4">Coin</th>
                <th className="text-right py-3 px-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" onClick={() => handleSort('current_price')}>
                  Price {sortConfig.field === 'current_price' && (sortConfig.order === 'asc' ? '↑' : '↓')}
                </th>
                <th className="text-right py-3 px-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" onClick={() => handleSort('price_change_percentage_24h')}>
                  24h % {sortConfig.field === 'price_change_percentage_24h' && (sortConfig.order === 'asc' ? '↑' : '↓')}
                </th>
                <th className="text-right py-3 px-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" onClick={() => handleSort('market_cap')}>
                  Market Cap {sortConfig.field === 'market_cap' && (sortConfig.order === 'asc' ? '↑' : '↓')}
                </th>
                <th className="text-right py-3 px-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" onClick={() => handleSort('total_volume')}>
                  Volume (24h) {sortConfig.field === 'total_volume' && (sortConfig.order === 'asc' ? '↑' : '↓')}
                </th>
                <th className="text-center py-3 px-4">Last 7 Days</th>
                <th className="text-center py-3 px-4">Watchlist</th>
              </tr>
            </thead>
            <tbody>
              {displayedCoins.map((coin) => (
                <tr key={coin.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{coin.market_cap_rank}</td>
                  <td className="py-4 px-4">
                    <Link to={`/coin/${coin.id}`} className="flex items-center space-x-3 group">
                      <img src={coin.image} alt={coin.name} className="w-8 h-8" />
                      <div>
                        <div className="font-medium group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {coin.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 uppercase">{coin.symbol}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="py-4 px-4 text-right font-medium">{formatPrice(coin.current_price)}</td>
                  <td className="py-4 px-4 text-right">
                    <PriceChange change={coin.price_change_percentage_24h} />
                  </td>
                  <td className="py-4 px-4 text-right">{formatMarketCap(coin.market_cap)}</td>
                  <td className="py-4 px-4 text-right">{formatVolume(coin.total_volume)}</td>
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
                      onClick={() => toggleWatchlist(coin.id)}
                      className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                      aria-label={isInWatchlist(coin.id) ? 'Remove from watchlist' : 'Add to watchlist'}
                    >
                      {isInWatchlist(coin.id) ? (
                        <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedCoins.map((coin) => (
            <div key={coin.id} className="card hover:shadow-lg transition-shadow">
              <Link to={`/coin/${coin.id}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img src={coin.image} alt={coin.name} className="w-10 h-10" />
                    <div>
                      <div className="font-medium">{coin.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 uppercase">{coin.symbol}</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWatchlist(coin.id);
                    }}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                    aria-label={isInWatchlist(coin.id) ? 'Remove from watchlist' : 'Add to watchlist'}
                  >
                    {isInWatchlist(coin.id) ? (
                      <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    )}
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold">{formatPrice(coin.current_price)}</div>
                  <PriceChange change={coin.price_change_percentage_24h} />
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Market Cap</span>
                      <span className="font-medium">{formatMarketCap(coin.market_cap)}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-gray-600 dark:text-gray-400">Volume (24h)</span>
                      <span className="font-medium">{formatVolume(coin.total_volume)}</span>
                    </div>
                  </div>
                  {coin.sparkline_in_7d?.price && (
                    <Sparkline
                      data={coin.sparkline_in_7d.price}
                      change={coin.price_change_percentage_24h}
                    />
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!searchQuery && (
        <div className="flex justify-center items-center space-x-4 mt-8">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-gray-600 dark:text-gray-400">
            Page {page}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!coins || coins.length < perPage}
            className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
