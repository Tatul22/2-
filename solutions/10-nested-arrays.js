// BEGIN
const getSuperSeriesWinner = (games) => {
  let canadaWins = 0;
  let ussrWins = 0;

  for (const [canada, ussr] of games) {
    if (canada > ussr) {
      canadaWins += 1;
    } else if (ussr > canada) {
      ussrWins += 1;
    }
  }

  if (canadaWins === ussrWins) {
    return null;
  }

  return canadaWins > ussrWins ? 'canada' : 'ussr';
};

export default getSuperSeriesWinner;
// END