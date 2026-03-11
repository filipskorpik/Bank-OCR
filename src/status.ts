import { isValidChecksum } from "./checksum";

export type AccountStatus = "OK" | "ILL" | "ERR";

/**
 * Determines account number status.
 * ILL = contains illegible digit (?)
 * ERR = invalid checksum
 * OK = valid
 */
export function getStatus(accountNumber: string): AccountStatus {
  if (accountNumber.includes("?")) {
    return "ILL";
  }
  if (!isValidChecksum(accountNumber)) {
    return "ERR";
  }
  return "OK";
}
