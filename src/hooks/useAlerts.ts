import { useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocalStorage } from './useLocalStorage';
import { usePolling } from './usePolling';
import coinGeckoAPI from '../services/api';
import toast from 'react-hot-toast';
import type { Alert } from '../types';

export function useAlerts() {
  const [alerts, setAlerts] = useLocalStorage<Alert[]>('alerts', []);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const addAlert = useCallback((alert: Omit<Alert, 'id' | 'createdAt' | 'isActive'>) => {
    const newAlert: Alert = {
      ...alert,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
      isActive: true,
    };
    setAlerts((prev) => [...prev, newAlert]);
    toast.success(`Alert set for ${alert.coinName} at ${alert.type} $${alert.targetPrice}`);
    return newAlert.id;
  }, [setAlerts]);

  const removeAlert = useCallback((alertId: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
    toast.success('Alert removed');
  }, [setAlerts]);

  const clearAlerts = useCallback(() => {
    setAlerts([]);
    toast.success('All alerts cleared');
  }, [setAlerts]);

  // Get active coin IDs that have alerts
  const activeAlertCoinIds = [...new Set(alerts.filter(a => a.isActive).map(a => a.coinId))];

  // Fetch current prices for coins with active alerts
  const { data: coins } = useQuery({
    queryKey: ['alert-coins', activeAlertCoinIds],
    queryFn: () => {
      if (activeAlertCoinIds.length === 0) return [];
      return coinGeckoAPI.getCoinsByIds(activeAlertCoinIds);
    },
    enabled: activeAlertCoinIds.length > 0,
    refetchInterval: 15000, // Check every 15 seconds
  });

  // Check alerts
  const checkAlerts = useCallback(() => {
    if (!coins || coins.length === 0) return;

    alerts.forEach((alert) => {
      if (!alert.isActive) return;

      const coin = coins.find((c) => c.id === alert.coinId);
      if (!coin) return;

      const currentPrice = coin.current_price;
      let triggered = false;

      if (alert.type === 'above' && currentPrice >= alert.targetPrice) {
        triggered = true;
      } else if (alert.type === 'below' && currentPrice <= alert.targetPrice) {
        triggered = true;
      }

      if (triggered) {
        // Update alert status
        setAlerts((prev) =>
          prev.map((a) =>
            a.id === alert.id ? { ...a, isActive: false, triggeredAt: Date.now() } : a
          )
        );

        // Show notification
        const message = `${alert.coinSymbol.toUpperCase()} has ${alert.type === 'above' ? 'risen above' : 'dropped below'} $${alert.targetPrice.toLocaleString()} — current price: $${currentPrice.toLocaleString()}`;

        // Show toast
        toast.success(message, {
          duration: 8000,
          icon: '🔔',
        });

        // Show browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(`Price Alert: ${alert.coinName}`, {
            body: message,
            icon: coin.image,
            tag: alert.id,
          });
        }
      }
    });
  }, [coins, alerts, setAlerts]);

  // Poll for alert checks
  usePolling(checkAlerts, {
    interval: 15000, // Check every 15 seconds
    enabled: activeAlertCoinIds.length > 0,
  });

  return {
    alerts,
    activeAlerts: alerts.filter((a) => a.isActive),
    triggeredAlerts: alerts.filter((a) => !a.isActive && a.triggeredAt),
    addAlert,
    removeAlert,
    clearAlerts,
  };
}
