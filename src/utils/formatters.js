/**
 * Formats a numeric amount in Indian Rupees (INR).
 */
export function formatPrice(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a number with Indian grouping (e.g. 12,453).
 */
export function formatCount(count) {
  if (typeof count !== 'number' || Number.isNaN(count)) return '0';
  return new Intl.NumberFormat('en-IN').format(count);
}

/**
 * Calculates discount percentage between original and current price.
 */
export function calculateDiscount(originalPrice, price) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Formats a delivery date offset (days from today) into a readable label.
 */
export function formatDeliveryDate(daysFromNow = 2) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

/**
 * Formats an ISO timestamp into a readable order date.
 */
export function formatOrderDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Masks a credit/debit card number to show only the last 4 digits.
 */
export function maskCardNumber(number = '') {
  const digits = String(number).replace(/\D/g, '');
  if (digits.length < 4) return '••••';
  return `•••• •••• •••• ${digits.slice(-4)}`;
}

/**
 * Generates a realistic Amazon-style order ID (e.g. 402-8391042-7741293).
 */
export function generateOrderId() {
  const part = (len) =>
    Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join('');
  return `${part(3)}-${part(7)}-${part(7)}`;
}
