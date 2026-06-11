// BEGIN
export const reverse = (items) => {
  for (let left = 0; left < items.length / 2; left += 1) {
    const right = items.length - 1 - left;
    const temp = items[left];
    items[left] = items[right];
    items[right] = temp;
  }
};
// END