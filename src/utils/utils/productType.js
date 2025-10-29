import CONFIG from 'utils/config';

export const isCredit = code => {
  return code !== null && CONFIG.CODES_CREDIT.includes(code);
};

export const isPrepaid = code => {
  return code !== null && CONFIG.CODES_PREPAID.includes(code);
};
