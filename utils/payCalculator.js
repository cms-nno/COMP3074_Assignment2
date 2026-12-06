export const REGULAR_HOURS = 40;
export const OVERTIME_MULTIPLIER = 1.5;

/**
 * Calculates pay according to the assignment rules.
 * taxRate is a decimal here (e.g. 0.13 for 13%).
 */
export function calculatePay(hours, hourlyRate, taxRate) {
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS) {
    // 40 hours or fewer: no overtime
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    // Over 40: first 40 at the normal rate, the rest at 1.5x
    pay = REGULAR_HOURS * hourlyRate;
    overtimePay = (hours - REGULAR_HOURS) * hourlyRate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate; // assignment spec: tax = pay x tax_rate

  return { pay, overtimePay, totalPay, tax };
}

/**
 * Converts text from a TextInput into a number.
 * Returns NaN (Not a Number) if the text is empty or invalid.
 */
export function parseNumber(text) {
  if (text.trim() === '') return NaN; // Number('') would wrongly give 0
  return Number(text);                // Number('12abc') gives NaN, which is what we want
}