export const getElementsFormArray = (array, pInitial, pEnd) => {
  if(Array.isArray(array) && array.length > 0){
    return array.slice(pInitial, pEnd)
  }
  return []
}