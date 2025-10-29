export const orderArrayByField = (array, property) => {
  return array.sort((a, b) => b[property] - a[property]);
};
