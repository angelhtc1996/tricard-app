export const getCrediCardNumberFormat = value => {
  if (value) {
    let newval = '';
    const val = value.replace(/\s/g, '');
    for (let i = 0; i < val.length; i++) {
      if (i % 4 == 0 && i > 0) {
        newval = newval.concat('  ');
      }
      newval = newval.concat(val[i]);
    }
    return newval;
  }
  return '';
};
