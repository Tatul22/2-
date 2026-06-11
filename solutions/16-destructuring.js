const getDistance = ([x1, y1], [x2, y2]) => {
  const xs = x2 - x1;
  const ys = y2 - y1;

  return Math.sqrt(xs ** 2 + ys ** 2);
};

// BEGIN
export const getTheNearestLocation = (locations, point) => {
  if (locations.length === 0) {
    return null;
  }

  let nearestLocation = null;
  let nearestDistance = null;

  for (const [name, coords] of locations) {
    const distance = getDistance(coords, point);

    if (nearestDistance === null || distance < nearestDistance) {
      nearestDistance = distance;
      nearestLocation = [name, coords];
    }
  }

  return nearestLocation;
};

// END
