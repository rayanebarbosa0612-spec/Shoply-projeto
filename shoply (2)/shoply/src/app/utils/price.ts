/** Aplica um desconto percentual a um preço, arredondando para centavos. */
export function applyDiscount(price: number, percent: number): number {
  const p = Math.min(Math.max(percent || 0, 0), 100);
  return Math.round(price * (1 - p / 100) * 100) / 100;
}
