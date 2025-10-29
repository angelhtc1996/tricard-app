import {request} from 'services/httpClient';

import CONFIG from 'utils/config';

export const getRegions = async () => {
  try {
    const url = CONFIG.WPAPI + '/region';
    return await request('GET', url, null, null);
  } catch (e) {
    throw e;
  }
};
