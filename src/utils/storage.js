const STORAGE_PREFIX = 'amazon_clone_';

/**
 * Safely reads and parses a JSON value from localStorage.
 * Returns fallback if missing, corrupted, or storage is unavailable.
 */
export function getStorageItem(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Safely serializes and writes a value to localStorage.
 */
export function setStorageItem(key, value) {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Removes a prefixed key from localStorage.
 */
export function removeStorageItem(key) {
  try {
    window.localStorage.removeItem(STORAGE_PREFIX + key);
    return true;
  } catch {
    return false;
  }
}

export const STORAGE_KEYS = {
  CART: 'cart',
  SAVED_FOR_LATER: 'saved_for_later',
  WISHLIST: 'wishlist',
  ORDERS: 'orders',
  USER: 'user',
  ADDRESSES: 'addresses',
  LOCATION: 'delivery_location',
  RECENT_SEARCHES: 'recent_searches',
  RECENTLY_VIEWED: 'recently_viewed',
  REVIEWS: 'custom_reviews',
};
