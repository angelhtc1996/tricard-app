import {requestblob} from 'services/httpClient';

export const downloadFileAsBlob = async fileUrl => {
  try {
    const downloadPromise = new Promise(async (resolve, reject) => {
      try {
        const response = await requestblob('GET', fileUrl, null);
        const reader = new FileReader();
        reader.readAsDataURL(response.data);
        reader.onload = () => {
          const data = reader.result;
          const base64 = data.split(',')[1];
          resolve(base64);
        };

        reader.onerror = () => {
          reject();
        };
      } catch (e) {
        reject(e);
      }
    });
    return await downloadPromise;
  } catch (e) {
    throw e;
  }
};
