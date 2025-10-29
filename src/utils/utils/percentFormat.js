export const percentFormat = num => {
  if (num !== null && typeof num === 'number') {
    return `${num.toString().replace('.', ',')}%`;
  }
  return '%';
};
