import sjcl from 'sjcl';
import CONFIG from 'utils/config';

export const getRutFormat = value => {
  if (value != null && typeof value === 'string') {
    const onlyNumbersAndLetters = value.replace(/[^a-zA-Z0-9]/g, '');
    let valueAux = Number.parseInt(
      onlyNumbersAndLetters.substring(0, onlyNumbersAndLetters.length - 1),
    );

    if (isNaN(valueAux)) {
      return '';
    }

    let lastChar = onlyNumbersAndLetters[onlyNumbersAndLetters.length - 1];
    if (lastChar === 'k' || lastChar === 'K') {
      return `${valueAux}-${lastChar}`;
    } else if (isNaN(Number.parseInt(lastChar))) {
      valueAux = valueAux.toString();
      lastChar = valueAux[valueAux.length - 1];
      valueAux = valueAux.substring(0, valueAux.length - 1);
      return `${valueAux}-${lastChar}`;
    } else {
      return `${valueAux}-${lastChar}`;
    }
  }
  return '';
};

export const getHashRut = async rut => {
  const data = sjcl.hash.sha256.hash(CONFIG.SHA256KEY + rut.slice(0, -1));
  return sjcl.codec.hex.fromBits(data);
};
