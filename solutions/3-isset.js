// BEGIN
export const get = (items, index, defaultValue = null) => {
  if (index < 0 || index >= items.length) {
    return defaultValue;
  }

  return items[index];
};
// END