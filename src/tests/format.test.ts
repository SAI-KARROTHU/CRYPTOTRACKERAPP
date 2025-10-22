import { describe, it, expect } from 'vitest';
import { formatPrice, formatMarketCap, formatPercentage, formatSupply } from '../utils/format';

describe('Formatting Utilities', () => {
  describe('formatPrice', () => {
    it('should format prices >= 1 with 2 decimals', () => {
      expect(formatPrice(1234.56)).toBe('$1,234.56');
      expect(formatPrice(100)).toBe('$100.00');
    });

    it('should format prices between 0.01 and 1 with 4 decimals', () => {
      expect(formatPrice(0.5678)).toBe('$0.5678');
      expect(formatPrice(0.01)).toBe('$0.0100');
    });

    it('should format prices < 0.01 with 6-8 decimals', () => {
      expect(formatPrice(0.00123456)).toContain('$0.00123456');
    });
  });

  describe('formatMarketCap', () => {
    it('should format trillions', () => {
      expect(formatMarketCap(1500000000000)).toBe('$1.50T');
    });

    it('should format billions', () => {
      expect(formatMarketCap(2500000000)).toBe('$2.50B');
    });

    it('should format millions', () => {
      expect(formatMarketCap(3500000)).toBe('$3.50M');
    });

    it('should format thousands', () => {
      expect(formatMarketCap(4500)).toBe('$4.50K');
    });
  });

  describe('formatPercentage', () => {
    it('should format positive changes with +', () => {
      expect(formatPercentage(5.25)).toBe('+5.25%');
    });

    it('should format negative changes', () => {
      expect(formatPercentage(-3.75)).toBe('-3.75%');
    });

    it('should format zero', () => {
      expect(formatPercentage(0)).toBe('+0.00%');
    });
  });

  describe('formatSupply', () => {
    it('should format null as N/A', () => {
      expect(formatSupply(null)).toBe('N/A');
    });

    it('should format billions', () => {
      expect(formatSupply(21000000000)).toBe('21.00B');
    });

    it('should format millions', () => {
      expect(formatSupply(18000000)).toBe('18.00M');
    });
  });
});
