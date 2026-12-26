import { Platform, NoCodePlatform } from '../types';

const DB_NAME = 'ChimeraHostHubCache';
const DB_VERSION = 1;
const PLATFORMS_STORE = 'platforms';
const METRIC_CACHE_STORE = 'metrics';

// Fallback memory cache if storage fails
const memoryCache: Record<string, any> = {};

// Open IndexedDB Connection
const openDB = (): Promise<IDBDatabase | null> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }

    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        resolve(null);
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onupgradeneeded = (event) => {
        const db = request.result;
        if (!db.objectStoreNames.contains(PLATFORMS_STORE)) {
          db.createObjectStore(PLATFORMS_STORE);
        }
        if (!db.objectStoreNames.contains(METRIC_CACHE_STORE)) {
          db.createObjectStore(METRIC_CACHE_STORE);
        }
      };
    } catch (e) {
      console.error('IndexedDB is not supported or blocked:', e);
      resolve(null);
    }
  });
};

/**
 * IDB helper functions for key-value transactions
 */
const idbGet = async (storeName: string, key: string): Promise<any> => {
  const db = await openDB();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(key);

      request.onsuccess = () => {
        resolve(request.result || null);
      };

      request.onerror = () => {
        resolve(null);
      };
    } catch (e) {
      resolve(null);
    } finally {
      db.close();
    }
  });
};

const idbSet = async (storeName: string, key: string, value: any): Promise<boolean> => {
  const db = await openDB();
  if (!db) return false;

  return new Promise((resolve) => {
    try {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(value, key);

      request.onsuccess = () => {
        resolve(true);
      };

      request.onerror = () => {
        resolve(false);
      };
    } catch (e) {
      resolve(false);
    } finally {
      db.close();
    }
  });
};

/**
 * Offline Cache Manager
 */
export const offlineCache = {
  /**
   * Check if client has internet connection
   */
  isOnline(): boolean {
    if (typeof navigator === 'undefined') return true;
    return navigator.onLine;
  },

  /**
   * Setup connectivity listeners
   */
  onConnectivityChange(callback: (isOnline: boolean) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    
    const handleOnline = () => callback(true);
    const handleOffline = () => callback(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Return unsubscriber function
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  },

  /**
   * Caches individual platform updates
   */
  async cachePlatformDetails(platform: Platform | NoCodePlatform): Promise<void> {
    const key = `platform_${platform.id}`;
    const dataToSave = {
      ...platform,
      _cachedAt: new Date().toISOString()
    };

    // Save to Memory
    memoryCache[key] = dataToSave;

    // Save to IndexedDB
    const idbSuccess = await idbSet(PLATFORMS_STORE, key, dataToSave);

    // Save to LocalStorage as a fallback / redundant copy
    try {
      localStorage.setItem(`chimera_cache_${key}`, JSON.stringify(dataToSave));
    } catch (e) {
      console.warn('LocalStorage limit exceeded or disabled, fallback to IDB and memory.', e);
    }
  },

  /**
   * Retrieves single cached platform details with fallback
   */
  async getCachedPlatformDetails<T extends Platform | NoCodePlatform>(id: string, defaultPlatform: T): Promise<T> {
    const key = `platform_${id}`;

    // 1. Try Memory cache first
    if (memoryCache[key]) {
      return { ...defaultPlatform, ...memoryCache[key] };
    }

    // 2. Try IndexedDB
    const idbData = await idbGet(PLATFORMS_STORE, key);
    if (idbData) {
      memoryCache[key] = idbData; // Warm memory cache
      return { ...defaultPlatform, ...idbData };
    }

    // 3. Try LocalStorage
    try {
      const lsData = localStorage.getItem(`chimera_cache_${key}`);
      if (lsData) {
        const parsed = JSON.parse(lsData);
        memoryCache[key] = parsed; // Warm memory cache
        return { ...defaultPlatform, ...parsed };
      }
    } catch (e) {
      // Ignored
    }

    return defaultPlatform;
  },

  /**
   * Caches a complete array of platforms (e.g. for bulk list load)
   */
  async cachePlatformsList(cacheKey: string, platforms: (Platform | NoCodePlatform)[]): Promise<void> {
    const dataToSave = {
      list: platforms,
      _cachedAt: new Date().toISOString()
    };

    memoryCache[cacheKey] = dataToSave;

    // Save list as a whole to IndexedDB
    await idbSet(PLATFORMS_STORE, cacheKey, dataToSave);

    // Also cache individual items for modularity
    await Promise.all(platforms.map(p => this.cachePlatformDetails(p)));

    // Save list to localStorage as fallback
    try {
      localStorage.setItem(`chimera_list_cache_${cacheKey}`, JSON.stringify(dataToSave));
      localStorage.setItem(`chimera_sync_time_${cacheKey}`, new Date().toLocaleTimeString());
    } catch (e) {
      console.warn('LocalStorage list cache failed', e);
    }
  },

  /**
   * Retrieves cached array list of platforms
   */
  async getCachedPlatformsList<T extends Platform | NoCodePlatform>(cacheKey: string, defaultList: T[]): Promise<T[]> {
    const validDefault = Array.isArray(defaultList) ? defaultList.filter(item => item && typeof item === 'object' && 'id' in item) : [];

    // 1. Memory
    if (memoryCache[cacheKey] && Array.isArray(memoryCache[cacheKey].list)) {
      const list = memoryCache[cacheKey].list as T[];
      const enriched = await this.enrichListWithIndividualCache(list);
      if (enriched && enriched.length > 0) return enriched;
    }

    // 2. IndexedDB
    const idbData = await idbGet(PLATFORMS_STORE, cacheKey);
    if (idbData && Array.isArray(idbData.list) && idbData.list.length > 0) {
      memoryCache[cacheKey] = idbData;
      const enriched = await this.enrichListWithIndividualCache(idbData.list as T[]);
      if (enriched && enriched.length > 0) return enriched;
    }

    // 3. LocalStorage
    try {
      const lsData = localStorage.getItem(`chimera_list_cache_${cacheKey}`);
      if (lsData) {
        const parsed = JSON.parse(lsData);
        if (parsed && Array.isArray(parsed.list) && parsed.list.length > 0) {
          memoryCache[cacheKey] = parsed;
          const enriched = await this.enrichListWithIndividualCache(parsed.list as T[]);
          if (enriched && enriched.length > 0) return enriched;
        }
      }
    } catch (e) {
      // Ignored
    }

    // Default: enrich static list with any individually cached items
    return this.enrichListWithIndividualCache(validDefault);
  },

  /**
   * Internal helper to ensure a list of platforms is enriched with any newer individual platform updates
   */
  async enrichListWithIndividualCache<T extends Platform | NoCodePlatform>(list: T[]): Promise<T[]> {
    if (!list || !Array.isArray(list)) return [];
    
    const validItems = list.filter((item): item is T => Boolean(item && typeof item === 'object' && 'id' in item && 'name' in item));

    const results = await Promise.all(
      validItems.map(async (item) => {
        try {
          const key = `platform_${item.id}`;
          
          // Quick check memory first
          if (memoryCache[key] && typeof memoryCache[key] === 'object' && memoryCache[key].name) {
            return { ...item, ...memoryCache[key] };
          }

          // Check IndexedDB
          const idbData = await idbGet(PLATFORMS_STORE, key);
          if (idbData && typeof idbData === 'object' && idbData.name) {
            memoryCache[key] = idbData;
            return { ...item, ...idbData };
          }

          // Check LocalStorage
          try {
            const lsData = localStorage.getItem(`chimera_cache_${key}`);
            if (lsData) {
              const parsed = JSON.parse(lsData);
              if (parsed && typeof parsed === 'object' && parsed.name) {
                memoryCache[key] = parsed;
                return { ...item, ...parsed };
              }
            }
          } catch (e) {
            // Ignored
          }

          return item;
        } catch (err) {
          return item;
        }
      })
    );

    return results.filter((item): item is T => Boolean(item && typeof item === 'object' && item.name));
  },

  /**
   * Get Last Successful Sync Time for a category
   */
  getSyncTime(cacheKey: string): string | null {
    try {
      return localStorage.getItem(`chimera_sync_time_${cacheKey}`) || null;
    } catch (e) {
      return null;
    }
  },

  /**
   * Set Last Successful Sync Time for a category
   */
  setSyncTime(cacheKey: string, timeStr: string): void {
    try {
      localStorage.setItem(`chimera_sync_time_${cacheKey}`, timeStr);
    } catch (e) {
      // Ignored
    }
  },

  /**
   * Resets the entire cached store
   */
  async clearAllCache(): Promise<void> {
    // Clear Memory
    for (const key in memoryCache) {
      delete memoryCache[key];
    }

    // Clear LocalStorage
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('chimera_cache_') || key.startsWith('chimera_list_cache_') || key.startsWith('chimera_sync_time_'))) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));
    } catch (e) {
      // Ignored
    }

    // Clear IndexedDB
    const db = await openDB();
    if (db) {
      try {
        const transaction = db.transaction([PLATFORMS_STORE, METRIC_CACHE_STORE], 'readwrite');
        transaction.objectStore(PLATFORMS_STORE).clear();
        transaction.objectStore(METRIC_CACHE_STORE).clear();
      } catch (e) {
        console.error('Failed to clear IndexedDB stores:', e);
      } finally {
        db.close();
      }
    }
  }
};
