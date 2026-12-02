/**
 * Pure fine calculator. Returns 0 if returned on or before due date.
 * Otherwise returns (daysLate * ratePerDay), rounded to 2 decimals.
 */
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  const diffMs = returnDate.getTime() - dueDate.getTime();
  if (diffMs <= 0) return 0;
  const daysLate = Math.ceil(diffMs / MS_PER_DAY);
  return Math.round(daysLate * ratePerDay * 100) / 100;
}