import moment from 'moment';

export const generateRequestToken = pref => {
  const datetime = moment().format('YYYYMMDDHHmmssSSS');
  return `${pref}${datetime}`.toUpperCase();
};
