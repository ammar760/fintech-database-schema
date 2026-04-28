/**
 * Transaction Status Enum
 * Defines the possible states of a transaction throughout its lifecycle
 */
export enum TransactionStatus {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
  REVERSED = "REVERSED",
}

/**
 * Terminal Type Enum
 * Represents the classification of gateway terminals
 */
export enum TerminalType {
  PHYSICAL_ATM = "PHYSICAL_ATM",
  POS_TERMINAL = "POS_TERMINAL",
  ONLINE_CHECKOUT = "ONLINE_CHECKOUT",
  MOBILE_APP = "MOBILE_APP",
  API_ENDPOINT = "API_ENDPOINT",
}

/**
 * Currency Code Enum
 * Supports ISO 4217 currency codes for global payment routing
 */
export enum CurrencyCode {
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
  JPY = "JPY",
  CAD = "CAD",
  AUD = "AUD",
  CHF = "CHF",
  CNY = "CNY",
}
