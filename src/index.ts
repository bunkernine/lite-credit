import { CreditLiteCore } from "./core/main";
import { CreditLiteOptions } from "./core/types";

let instance: CreditLiteCore | null = null;

export default function creditLite(options?: CreditLiteOptions) {
  if (!instance) {
    instance = new CreditLiteCore(options);
  }
  return instance;
}

// Optional types export
export type { CreditLiteOptions } from "./core/types";
export { CreditAccount } from "./core/account";
