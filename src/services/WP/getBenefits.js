import {request} from 'services/httpClient';

import {validateArray} from 'utils/utils/validateArray';

import CONFIG from 'utils/config';

export const getBenefits = async (perPage, benefitId) => {
  try {
    let url = CONFIG.WPAPI + '/benefits';
    if (perPage) {
      url += `?per_page=${perPage}`;
    }

    if (benefitId) {
      url += `/${benefitId}`;
    }

    const response = await request('GET', url, null, null);

    if (validateArray(response)) {
      const cat = ['Todas'];
      response.map(items => {
        cat.push(items.benefit_name);
      });
      let categories = [...new Set(cat)];
      return {categories, response};
    }
    return null;
  } catch (e) {
    throw e;
  }
};
