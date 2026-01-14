import creditLite from "../dist/esm/index.js";

async function main() {
  const credit = creditLite({
    adapter: "memory"
  });
  const userCredit = credit.to("user_1");

  await userCredit.add(100, "initial bonus", "ref001");
  console.log("Balance after add:", await userCredit.balance()); // 100

  const success = await userCredit.use(40, "purchase", "ref002");
  console.log("Used 40 credits?", success); // true
  console.log("Balance now:", await userCredit.balance()); // 60

  const fail = await userCredit.use(100, "overspend", "ref003");
  console.log("Try to spend 100 credits:", fail); // false
  console.log("Final balance:", await userCredit.balance()); // 60
}

main();
