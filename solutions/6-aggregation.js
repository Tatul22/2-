// BEGIN
export const calculateSum = (numbers) => {
  if (numbers.length === 0) {
    return 0;
  }

  let sum = 0;

  for (const number of numbers) {
    if (number % 3 === 0) {
      sum += number;
    }
  }

  return sum;
};
// END