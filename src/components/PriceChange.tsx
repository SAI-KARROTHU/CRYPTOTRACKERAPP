import { formatPercentage } from '../utils/format';

interface PriceChangeProps {
  change: number;
  className?: string;
}

export default function PriceChange({ change, className = '' }: PriceChangeProps) {
  const isPositive = change >= 0;
  
  return (
    <span
      className={`flex items-center font-medium ${
        isPositive ? 'price-up' : 'price-down'
      } ${className}`}
    >
      {isPositive ? (
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      ) : (
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      )}
      {formatPercentage(Math.abs(change))}
    </span>
  );
}
