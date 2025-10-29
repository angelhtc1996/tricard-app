import { StyleSheet, Platform } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE, BLACK, GRAY_0, RED  } from 'utils/colors'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,      
  },
  img: {
    width: normalize(50),
    height: normalize(50),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: normalize(20)
  },
  title: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(18),
    color: BLACK,
    textAlign: 'center', 
    marginTop: normalize(10),    
  },
  summary: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    color: GRAY_0,
    textAlign: 'center', 
    marginTop: normalize(10),    
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
  },
  inputContainer:{
    marginTop: normalize(50),
    marginHorizontal: normalize(15)
  },
  button: {    
    position: 'absolute',    
    marginHorizontal: normalize(15),    
    bottom: Platform.OS === 'ios' ? normalize(20) : normalize(10),
    left: 0,
    right: 0
  } 
  
})

export default styles