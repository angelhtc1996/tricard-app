import moment from 'moment';
export const orderArrayByDate = (array, property) => {
  return array.sort(
    (a, b) => moment.utc(b[property]) - moment.utc(a[property]),
  );
};
