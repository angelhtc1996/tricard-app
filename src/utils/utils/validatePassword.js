export const validatePassword = async password => {
  if (password === undefined || password === null || password.length === 0) {
    return 2;
  } else if (password.length < 4) {
    return 3;
  } else if (password.length === 4) {
    return 1;
  }
  return 0;
};
