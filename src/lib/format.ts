const pkrFormatter = new Intl.NumberFormat("en-PK", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats a PKR amount as displayed on theleatherpoint.pk (e.g. "Rs 3,597.00").
 */
export function formatPKR(amount: number): string {
  if (!Number.isFinite(amount)) {
    return "Rs 0.00";
  }
  return `Rs ${pkrFormatter.format(amount)}`;
}