import { BaseAdapter } from "../adapters/base";

export class CreditAccount {
  private userId: string;
  private adapter: BaseAdapter;

  constructor(userId: string, adapter: BaseAdapter) {
    this.userId = userId;
    this.adapter = adapter;
  }

  /**
   * Add credits to user account
   */
  async add(amount: number, reason?: string, ref?: string): Promise<boolean> {
    if (amount <= 0) return false;
    await this.adapter.append({
      userId: this.userId,
      amount,
      type: "add",
      reason,
      ref,
      timestamp: new Date(),
    });
    return true;
  }

  /**
   * Spend / consume credits
   */
  async use(amount: number, reason?: string, ref?: string): Promise<boolean> {
    const balance = await this.balance();
    if (balance < amount) return false;

    await this.adapter.append({
      userId: this.userId,
      amount: -amount,
      type: "spend",
      reason,
      ref,
      timestamp: new Date(),
    });

    return true;
  }

  /**
   * Get current balance
   */
  async balance(): Promise<number> {
    const ledger = await this.adapter.getLedger(this.userId);
    return ledger.reduce((sum, entry) => sum + entry.amount, 0);
  }
}
