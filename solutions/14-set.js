// BEGIN
const countUniqChars = (text) => {
  if (text === '') {
    return 0;
  }

  return new Set(text).size;
};

export default countUniqChars;
// END