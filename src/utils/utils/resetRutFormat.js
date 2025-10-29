export const resetRutFormat = value => {
  if (value != null) {
    return value.replace(/\-/g, '');
  }
  return value;
};
