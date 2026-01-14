import { CreditAccount } from "./account";
import { MemoryAdapter } from "../adapters/memory/adapter";
import { CreditLiteOptions } from "./types";

export class CreditLiteCore {
  private adapter: any;

  constructor(options?: CreditLiteOptions) {
    this.adapter = new MemoryAdapter();
    // TODO: switch adapter based on options.adapter
  }

  /** Get CreditAccount for a specific user */
  to(userId: string) {
    return new CreditAccount(userId, this.adapter);
  }
}
