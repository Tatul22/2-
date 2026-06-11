// BEGIN
export const swap = (collection) => {
  if (collection.length < 2) {
    return collection;
  }

  const lastIndex = collection.length - 1;
  const temp = collection[0];
  collection[0] = collection[lastIndex];
  collection[lastIndex] = temp;

  return collection;
};
// END