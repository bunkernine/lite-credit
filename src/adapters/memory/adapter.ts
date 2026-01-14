import { BaseAdapter, LedgerEntry } from "../base";

export class MemoryAdapter extends BaseAdapter {
  private ledger: Record<string, LedgerEntry[]> = {};

  async append(entry: LedgerEntry) {
    if (!this.ledger[entry.userId]) this.ledger[entry.userId] = [];
    this.ledger[entry.userId].push(entry);
  }

  async getLedger(userId: string) {
    return this.ledger[userId] || [];
  }
}
