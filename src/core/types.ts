/**
 * Options for initializing CreditLite
 */
export interface CreditLiteOptions {
  /**
   * Which adapter to use for storing credits
   * Currently supported: "memory"
   * Future: "sqlite", "prisma", "postgres", etc.
   */
  adapter?: "memory" | "sqlite" | "prisma" | "postgres";

  /**
   * Connection string or database URL
   * Example: "sqlite://./db.sqlite" or "postgresql://user:pass@localhost/db"
   */
  databaseUrl?: string;

  /**
   * Default reference prefix for credit transactions
   * Useful for generating transaction IDs automatically
   */
  defaultRefPrefix?: string;

  /**
   * Enable debug logs (optional)
   */
  debug?: boolean;
}
