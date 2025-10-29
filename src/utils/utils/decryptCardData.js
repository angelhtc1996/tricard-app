import {RSA} from 'react-native-rsa-native';
import CONFIG from 'utils/config';

export const decryptCardData = async data => {
  return RSA.decrypt(data, CONFIG.PRIVATEKEYDECRYPT)
    .then(decrypted => {
      return decrypted;
    })
    .catch(error => {
      return error;
    });
};
