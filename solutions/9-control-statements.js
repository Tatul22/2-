// BEGIN
const getTotalAmount = (wallet, currency) => {
  let total = 0;

  for (const bill of wallet) {
    const billCurrency = bill.slice(0, 3);
    const billValue = Number(bill.slice(4));

    if (billCurrency === currency) {
      total += billValue;
    }
  }

  return total;
};

export default getTotalAmount;
// END