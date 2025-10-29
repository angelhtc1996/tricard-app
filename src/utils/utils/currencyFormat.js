export const currencyFormat = num => {
  if (num != null && typeof num === 'number') {
    return '$' + num.toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
  }
  return '$0';
};
