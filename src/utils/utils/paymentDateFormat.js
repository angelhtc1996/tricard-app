import moment from 'moment'

export const paymentDateFormat = () => {  
  return moment().format('YYYY-MM-DD')
}