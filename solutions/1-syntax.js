// BEGIN (write your solution here)
const weekendVariants = {
  long: ['saturday', 'sunday'],
  short: ['sat', 'sun'],
};

const getWeekends = (format = 'long') => weekendVariants[format] || weekendVariants.long;

export { getWeekends };
// END
