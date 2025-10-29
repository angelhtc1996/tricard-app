export const removeCurrencyFormat = (value) => {
  if(value != null && typeof(value) === 'string'){
    return value.replace(/[^\d\.]/g, '').replace(/\./g, '')    
  }
  return ''
}