export interface FormatUsdOptions {
  /** Minimum number of fractional digits to display. Defaults to `2`. */
  minimumFractionDigits?: number;
  /** Maximum number of fractional digits to display. Defaults to `2`. */
  maximumFractionDigits?: number;
}

/**
 * Formats a numeric dollar amount as a US Dollar currency string.
 */
export function formatUsd(
  amount: number,
  options: FormatUsdOptions = {},
): string {
  const { minimumFractionDigits = 2, maximumFractionDigits = 2 } = options;
  const safeMinimum = Math.min(minimumFractionDigits, maximumFractionDigits);
  const normalizedAmount =
    !Number.isFinite(amount) || amount === 0 ? 0 : amount;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: safeMinimum,
    maximumFractionDigits,
  }).format(normalizedAmount);
}
