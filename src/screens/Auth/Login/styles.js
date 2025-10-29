import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE, OPACITY_10 } from 'utils/colors'

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: OPACITY_10,    
  },  
  backgroundVideo:{
    position: 'absolute',
    top: 0,
    left: 0,
    alignItems: 'stretch',
    bottom: 0,
    right: 0
  },
  content:{
    marginHorizontal: normalize(15),
    marginTop: normalize(60),    
  },
  logo:{
    width: normalize(182),
    height: normalize(30),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: normalize(40)
  },
  title:{
    fontSize: normalize(36),    
    color: WHITE,
    fontFamily: 'Gotham-Medium'
  },
  summary: {
    fontSize: normalize(16),    
    color: WHITE,
    fontFamily: 'Gotham-Book',
    marginTop: normalize(5)
  },
  greeting:{
    fontSize: normalize(20),    
    color: WHITE,
    fontFamily: 'Gotham-Medium',
    textAlign: 'center',
    marginTop: normalize(20)
  },
  formContent:{    
    marginBottom: normalize(30),    
  },
  errorContainer:{
    marginVertical: normalize(15)
  },
  label:{
    fontSize: normalize(14),    
    color: WHITE,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(8),    
  },
  rutInput:{
    marginBottom: normalize(20)
  },
  recoverContainer:{
    alignItems: 'center',
    marginTop: normalize(30),    
  },
  clearContainer:{
    alignItems: 'center',
    marginTop: normalize(15),
    marginBottom: normalize(25),
  },
  version:{
    fontSize: normalize(11),    
    color: WHITE,
    fontFamily: 'Gotham-Medium',
    textAlign: 'center',
    marginTop: normalize(60)
  },
  actionContainer:{
    marginTop: normalize(50),
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  actionHandler:{
    alignItems: 'center'
  },
  actionIcon: {
    width: normalize(40),
    height: normalize(40),
    resizeMode: 'contain'
  },
  actionText:{
    fontSize: normalize(12),    
    color: WHITE,
    fontFamily: 'Gotham-Medium',
    textAlign: 'center',
    marginTop: normalize(8)
  }
})

export default styles