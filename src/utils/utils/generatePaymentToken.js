import moment from 'moment';

export const generatePaymentToken = (identificationNumber = '') => {
  const pref = 'TRI';
  const subdate = moment().format('YYYYMMDDHHmmss');
  const id = identificationNumber.padStart(9, '0');
  return `${pref}${id}${subdate}`.toUpperCase();
};
