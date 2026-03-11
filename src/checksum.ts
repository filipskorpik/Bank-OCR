/**
 * Validates account number checksum.
 * Formula: (d1 + 2*d2 + 3*d3 + ... + 9*d9) mod 11 = 0
 * where d1 = rightmost digit, d9 = leftmost digit.
 */
export function isValidChecksum(accountNumber: string): boolean {
  if (accountNumber.length !== 9 || /[^0-9]/.test(accountNumber)) {
    return false;
  }
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const digit = parseInt(accountNumber[8 - i], 10);
    sum += (i + 1) * digit;
  }
  return sum % 11 === 0;
}
