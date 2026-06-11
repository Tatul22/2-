// BEGIN
const getSameParity = (numbers) => {
  if (numbers.length === 0) {
    return [];
  }

  const firstParity = Math.abs(numbers[0]) % 2;
  const result = [];

  for (const number of numbers) {
    if (Math.abs(number) % 2 === firstParity) {
      result.push(number);
    }
  }

  return result;
};

export default getSameParity;
// END