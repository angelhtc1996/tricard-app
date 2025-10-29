import moment from 'moment';

export const movementDateForm = value => {
  if (value) {
    return moment(value).format('DD-MM-YYYY') + ' ' + value.split(' ')[1];
  }
  return '';
};
