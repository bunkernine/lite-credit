export interface LedgerEntry {
  userId: string;
  amount: number;
  type: "add" | "spend";
  reason?: string;
  ref?: string;
  timestamp: Date;
}

export abstract class BaseAdapter {
  abstract append(entry: LedgerEntry): Promise<void>;
  abstract getLedger(userId: string): Promise<LedgerEntry[]>;
}
