// BEGIN
const makeCensored = (sentence, stopWords) => {
  if (sentence === '') {
    return '';
  }

  return sentence
    .split(' ')
    .map((word) => (stopWords.includes(word) ? '$#%!' : word))
    .join(' ');
};

export default makeCensored;
// END