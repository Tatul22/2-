const _ = require('lodash');

// BEGIN
const getSameCount = (first, second) => {
  const uniqueFirst = _.uniq(first);
  const uniqueSecond = _.uniq(second);
  let count = 0;

  for (let i = 0; i < uniqueFirst.length; i += 1) {
    for (let j = 0; j < uniqueSecond.length; j += 1) {
      if (uniqueFirst[i] === uniqueSecond[j]) {
        count += 1;
        break;
      }
    }
  }

  return count;
};

export default getSameCount;
// END