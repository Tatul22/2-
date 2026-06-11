// BEGIN
const bubbleSort = (items) => {
  const result = [...items];

  for (let i = 0; i < result.length; i += 1) {
    for (let j = 0; j < result.length - 1 - i; j += 1) {
      if (result[j] > result[j + 1]) {
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }

  return result;
};

export default bubbleSort;
// END