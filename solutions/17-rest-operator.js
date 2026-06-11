// BEGIN
export const getMax = (items) => {
  if (items.length === 0) {
    return null;
  }

  const [first, ...rest] = items;
  let max = first;

  for (const item of rest) {
    if (item > max) {
      max = item;
    }
  }

  return max;
};
// END