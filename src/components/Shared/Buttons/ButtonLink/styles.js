import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK, WHITE } from 'utils/colors'

const styles = StyleSheet.create({
  btn:{
    padding: normalize(12),    
    borderRadius: normalize(8),    
    marginStart: normalize(5),
    marginEnd: normalize(5),     
  },
  primary:{
    color: BLACK,    
    fontSize: normalize(14), 
    fontFamily: 'Gotham-Medium' 
  },
  secondary:{
    color: WHITE,    
    fontSize: normalize(14), 
    fontFamily: 'Gotham-Medium' 
  },
})

export default styles