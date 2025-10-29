import {request} from 'services/httpClient';

import CONFIG from 'utils/config';

export const getInsurance = async () => {
  try {
    const url = CONFIG.WPAPI + '/seguros';
    return await request('GET', url, null, null);
  } catch (e) {
    throw e;
  }
};
