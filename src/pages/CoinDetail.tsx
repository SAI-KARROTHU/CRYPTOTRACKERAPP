import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import coinGeckoAPI from '../services/api';
import PriceChange from '../components/PriceChange';
import AlertModal from '../components/AlertModal';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAlerts } from '../hooks/useAlerts';
import { formatPrice, formatMarketCap, formatSupply } from '../utils/format';
import type { ChartRange } from '../types/coin';
import type { WatchlistItem } from '../types';
import toast from 'react-hot-toast';

const CHART_RANGES: { value: ChartRange; label: string; days: number | 'max' }[] = [
  { value: '24h', label: '24H', days: 1 },
  { value: '7d', label: '7D', days: 7 },
  { value: '30d', label: '30D', days: 30 },
  { value: '90d', label: '90D', days: 90 },
  { value: '1y', label: '1Y', days: 365 },
  { value: 'max', label: 'MAX', days: 'max' },
];

export default function CoinDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedRange, setSelectedRange] = useState<ChartRange>('7d');
  const [watchlist, setWatchlist] = useLocalStorage<WatchlistItem[]>('watchlist', []);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const { addAlert } = useAlerts();

  const { data: coinDetail, isLoading: loadingDetail, error: detailError } = useQuery({
    queryKey: ['coin-detail', id],
    queryFn: () => coinGeckoAPI.getCoinDetail(id!),
    enabled: !!id,
    staleTime: 60000,
    retry: 2,
  });

  const selectedDays = CHART_RANGES.find((r) => r.value === selectedRange)?.days ?? 7;

  const { data: chartData, isLoading: loadingChart } = useQuery({
    queryKey: ['coin-chart', id, selectedDays],
    queryFn: () => coinGeckoAPI.getMarketChart(id!, selectedDays),
    enabled: !!id,
    staleTime: 60000,
  });

  const isInWatchlist = watchlist.some((item) => item.coinId === id);

  const toggleWatchlist = () => {
    if (isInWatchlist) {
      setWatchlist(watchlist.filter((item) => item.coinId !== id));
      toast.success('Removed from watchlist');
    } else {
      setWatchlist([...watchlist, { coinId: id!, addedAt: Date.now() }]);
      toast.success('Added to watchlist');
    }
  };

  const handleAddAlert = (type: 'above' | 'below', targetPrice: number) => {
    if (!coinDetail) return;
    addAlert({
      coinId: id!,
      coinName: coinDetail.name,
      coinSymbol: coinDetail.symbol,
      type,
      targetPrice,
      currentPrice: coinDetail.market_data.current_price.usd,
    });
  };

  const formattedChartData = chartData?.prices.map(([timestamp, price]) => ({
    timestamp,
    date: new Date(timestamp).toLocaleDateString(),
    price,
    volume: chartData.total_volumes.find(([t]) => t === timestamp)?.[1] ?? 0,
  })) ?? [];

  const priceChange = coinDetail?.market_data.price_change_percentage_24h ?? 0;

  if (loadingDetail) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading coin details...</p>
        </div>
      </div>
    );
  }

  if (detailError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-md mx-4">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Coin Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The cryptocurrency you're looking for doesn't exist or couldn't be loaded.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/')}
              className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Back to Market</span>
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              Coin ID: <span className="font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">{id}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!coinDetail) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-md mx-4">
          <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-yellow-600 dark:text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Data Available</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Unable to retrieve data for this cryptocurrency. Please try again later.
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Market</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:underline">
        <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Market
      </Link>

      {/* Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
          <div className="flex items-start space-x-4 mb-4 md:mb-0">
            <img src={coinDetail.image.large} alt={coinDetail.name} className="w-16 h-16" />
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-3xl font-bold">{coinDetail.name}</h1>
                <span className="text-lg text-gray-500 dark:text-gray-400 uppercase">
                  {coinDetail.symbol}
                </span>
                <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm">
                  Rank #{coinDetail.market_cap_rank}
                </span>
              </div>
              <div className="mt-3">
                <div className="text-4xl font-bold">
                  {formatPrice(coinDetail.market_data.current_price.usd)}
                </div>
                <div className="mt-1">
                  <PriceChange change={priceChange} className="text-lg" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAlertModal(true)}
              className="btn btn-secondary flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span>Set Alert</span>
            </button>
            <button
              onClick={toggleWatchlist}
              className={`btn ${
                isInWatchlist ? 'btn-primary' : 'btn-secondary'
              } flex items-center space-x-2`}
            >
              {isInWatchlist ? (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>In Watchlist</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                  <span>Add to Watchlist</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Market Cap</div>
            <div className="text-lg font-semibold mt-1">
              {formatMarketCap(coinDetail.market_data.market_cap.usd)}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">24h Volume</div>
            <div className="text-lg font-semibold mt-1">
              {formatMarketCap(coinDetail.market_data.total_volume.usd)}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Circulating Supply</div>
            <div className="text-lg font-semibold mt-1">
              {formatSupply(coinDetail.market_data.circulating_supply)} {coinDetail.symbol.toUpperCase()}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Max Supply</div>
            <div className="text-lg font-semibold mt-1">
              {formatSupply(coinDetail.market_data.max_supply)} {coinDetail.symbol.toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      {/* Price Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Price Chart</h2>
          <div className="flex items-center space-x-2">
            {CHART_RANGES.map((range) => (
              <button
                key={range.value}
                onClick={() => setSelectedRange(range.value)}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  selectedRange === range.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {loadingChart ? (
          <div className="h-96 flex items-center justify-center">
            <div className="text-gray-600 dark:text-gray-400">Loading chart...</div>
          </div>
        ) : formattedChartData.length > 0 ? (
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formattedChartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={priceChange >= 0 ? '#10b981' : '#ef4444'} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={priceChange >= 0 ? '#10b981' : '#ef4444'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => {
                    const date = new Date(value);
                    return selectedDays === 1
                      ? date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                      : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                  }}
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `$${value.toLocaleString()}`}
                  domain={['auto', 'auto']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Price']}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={priceChange >= 0 ? '#10b981' : '#ef4444'}
                  strokeWidth={2}
                  fill="url(#colorPrice)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-96 flex items-center justify-center">
            <div className="text-gray-600 dark:text-gray-400">No chart data available</div>
          </div>
        )}
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Price Stats */}
        <div className="card">
          <h3 className="text-lg font-bold mb-4">Price Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">24h High</span>
              <span className="font-medium">{formatPrice(coinDetail.market_data.high_24h.usd)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">24h Low</span>
              <span className="font-medium">{formatPrice(coinDetail.market_data.low_24h.usd)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">All-Time High</span>
              <span className="font-medium">{formatPrice(coinDetail.market_data.ath.usd)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">All-Time Low</span>
              <span className="font-medium">{formatPrice(coinDetail.market_data.atl.usd)}</span>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="card">
          <h3 className="text-lg font-bold mb-4">Links</h3>
          <div className="space-y-3">
            {coinDetail.links.homepage[0] && (
              <a
                href={coinDetail.links.homepage[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-primary-600 dark:text-primary-400 hover:underline"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                Official Website
              </a>
            )}
            {coinDetail.links.blockchain_site.filter(Boolean).slice(0, 2).map((link, idx) => (
              <a
                key={idx}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-primary-600 dark:text-primary-400 hover:underline"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                Explorer {idx + 1}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      {coinDetail.description.en && (
        <div className="card">
          <h3 className="text-lg font-bold mb-4">About {coinDetail.name}</h3>
          <div
            className="prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: coinDetail.description.en.split('. ').slice(0, 3).join('. ') + '.' }}
          />
        </div>
      )}

      {/* Alert Modal */}
      {coinDetail && (
        <AlertModal
          isOpen={showAlertModal}
          onClose={() => setShowAlertModal(false)}
          onSubmit={handleAddAlert}
          coinName={coinDetail.name}
          currentPrice={coinDetail.market_data.current_price.usd}
        />
      )}
    </div>
  );
}
