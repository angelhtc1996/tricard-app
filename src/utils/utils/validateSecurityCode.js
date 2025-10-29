export const validateSecurityCode = async code => {
  if (code === undefined || code === null || code.length === 0) {
    return 2;
  } else if (code.length > 3) {
    return 1;
  }
  return 0;
};
