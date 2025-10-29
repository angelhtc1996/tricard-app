import moment from 'moment';

export const generateServipagPaymentToken = () => {
  const randomText = Math.round(
    Math.pow(36, 10 + 1) - Math.random() * Math.pow(36, 10),
  )
    .toString(36)
    .slice(1);
  return `${randomText}`.toUpperCase();
};

export const getIdentificationCode = rut => {
  return `${rut.substring(0, 4)}${moment().format('YYYYMMDDHHmmss')}`;
};

export const getInvoiceNumber = rut => {
  return `${rut.substring(0, rut.length - 1)}${moment().format(
    'YYMMDDHHmmss',
  )}`;
};
