import moment from 'moment';

export const generateBpmToken = () => {
  const pref = 'AVANEFEAPP';
  const randomText = Math.round(
    Math.pow(36, 8 + 1) - Math.random() * Math.pow(36, 8),
  )
    .toString(36)
    .slice(1);
  const subdate = moment().format('YYYYDDMM');
  const randomNum = parseInt((Math.random() * 9 + 1) * Math.pow(10, 9 - 1), 10);
  return `${pref}${randomText}${subdate}${randomNum}`.toUpperCase();
};
