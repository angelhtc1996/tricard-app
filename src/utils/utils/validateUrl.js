export const isURL = (url) => {  
  const exp = /^(ftp|http|https):\/\/[^ "]+$/
  return exp.test(url)
}