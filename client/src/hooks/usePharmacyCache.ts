import { useState, useEffect } from 'react';
import { Pharmacy } from '../lib/types';

/**
 * Cache for pharmacy location data to avoid repeated geocoding
 */
interface PharmacyCacheEntry {
  pharmacy: Pharmacy;
  timestamp: number;
}

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
const CACHE_KEY = 'pharma_locations_cache';

export const usePharmacyCache = () => {
  const [cache, setCache] = useState<Map<string, PharmacyCacheEntry>>(new Map());

  // Load cache from localStorage on mount
  useEffect(() => {
    try {
      const savedCache = localStorage.getItem(CACHE_KEY);
      if (savedCache) {
        const parsed = JSON.parse(savedCache);
        const cacheMap = new Map<string, PharmacyCacheEntry>();
        
        // Filter out expired entries
        const now = Date.now();
        Object.entries(parsed).forEach(([key, value]: [string, any]) => {
          if (value.timestamp && (now - value.timestamp) < CACHE_DURATION) {
            cacheMap.set(key, value);
          }
        });
        
        setCache(cacheMap);
      }
    } catch (error) {
      console.error('Error loading pharmacy cache:', error);
    }
  }, []);

  // Save cache to localStorage whenever it changes
  const saveCache = (newCache: Map<string, PharmacyCacheEntry>) => {
    try {
      const cacheObject = Object.fromEntries(newCache);
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheObject));
    } catch (error) {
      console.error('Error saving pharmacy cache:', error);
    }
  };

  const getCachedPharmacy = (pharmacyId: string): Pharmacy | null => {
    const entry = cache.get(pharmacyId);
    if (!entry) return null;
    
    // Check if entry is still valid
    const now = Date.now();
    if ((now - entry.timestamp) > CACHE_DURATION) {
      // Remove expired entry
      const newCache = new Map(cache);
      newCache.delete(pharmacyId);
      setCache(newCache);
      saveCache(newCache);
      return null;
    }
    
    return entry.pharmacy;
  };

  const setCachedPharmacy = (pharmacy: Pharmacy) => {
    const newCache = new Map(cache);
    newCache.set(pharmacy.id, {
      pharmacy,
      timestamp: Date.now()
    });
    setCache(newCache);
    saveCache(newCache);
  };

  const clearCache = () => {
    setCache(new Map());
    localStorage.removeItem(CACHE_KEY);
  };

  const getCacheSize = () => cache.size;

  return {
    getCachedPharmacy,
    setCachedPharmacy,
    clearCache,
    getCacheSize
  };
};