export const validateArray = (array) => {
  return array !== undefined && array !== null && Array.isArray(array) && array.length > 0
}