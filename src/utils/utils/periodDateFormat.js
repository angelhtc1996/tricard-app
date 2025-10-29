import moment from 'moment'

export const periodDateFormat = (value) => {
  if(value){
    return moment(value).format('YYYY-MM')
  }
  return ''
}