import {request} from 'services/httpClient';
import CONFIG from 'utils/config';

export const getBranches = async perPage => {
  try {
    let url = CONFIG.WPAPI + '/sucursales';
    if (perPage) {
      url += `?per_page=${perPage}`;
    }
    return await request('GET', url, null, null);
  } catch (e) {
    throw e;
  }
};
