// Multi-currency formatting. Base currency is MAD.
const RATES = { MAD: 1, EUR: 0.092, USD: 0.10, GBP: 0.079 };
const SYMBOLS = { MAD: 'MAD', EUR: '€', USD: '$', GBP: '£' };

export function getCurrency() {
  return localStorage.getItem('toyou_currency') || 'MAD';
}
export function setCurrency(c) {
  localStorage.setItem('toyou_currency', c);
}

// amountMAD: number in MAD -> formatted string in selected currency.
export function money(amountMAD, currency = getCurrency()) {
  const rate = RATES[currency] ?? 1;
  const val = amountMAD * rate;
  const sym = SYMBOLS[currency] || 'MAD';
  const formatted = val >= 100
    ? Math.round(val).toLocaleString()
    : val.toFixed(2);
  return currency === 'MAD' ? `${formatted} ${sym}` : `${sym}${formatted}`;
}

export const CURRENCIES = ['MAD', 'EUR', 'USD', 'GBP'];
