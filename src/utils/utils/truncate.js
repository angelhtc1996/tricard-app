export const truncate = (value, limit) => {
  if (value !== undefined && value !== null) {
    if (value.length > limit) {
      return value.substring(0, limit) + '...';
    } else {
      return value;
    }
  }
  return '';
};
