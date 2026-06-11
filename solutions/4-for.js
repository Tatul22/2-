// BEGIN
const addPrefix = (strings, prefix) => {
  const result = [];

  for (let i = 0; i < strings.length; i += 1) {
    result.push(`${prefix} ${strings[i]}`);
  }

  return result;
};

export default addPrefix;
// END