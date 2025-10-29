import { StyleSheet, Platform } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE, GRAY, GRAY_0, BLACK } from 'utils/colors'

const styles = StyleSheet.create({  
  btn:{
    backgroundColor: WHITE,  
    borderColor: GRAY_0,
    borderRadius: normalize(6),
    borderWidth: 0.5,        
    marginBottom: normalize(10),
    paddingVertical: normalize(4),        
  },
  button:{
    flexDirection: 'row',    
    justifyContent: 'center',
    alignItems: 'center',          
  },
  buttonRight:{
    flexDirection: 'row',        
    alignItems: 'center',        
  },
  text:{
    flex: 1,    
    paddingVertical: Platform.OS === 'ios' ? normalize(10) : normalize(5),    
    paddingLeft: normalize(8),        
    color: BLACK,      
    fontSize: normalize(14),    
    textAlign: 'left',
    fontFamily: 'Gotham-Book'     
  },
  icon:{
    width: normalize(15),
    height: normalize(15),
    resizeMode: 'contain',    
  },
  iconRight:{
    position: 'absolute',
    right: 0,
    marginEnd: normalize(12)
  },
  modalContainer: {
    flex: 1,
    backgroundColor: GRAY,
    justifyContent: 'center',
    paddingRight: normalize(26),
    paddingLeft: normalize(26),
  },
  modalBody: {    
    borderTopStartRadius: normalize(20),
    borderTopEndRadius: normalize(20),
    height: normalize(200),
    backgroundColor: WHITE,
    width: '100%',    
    justifyContent: 'center',
  }  
})

export default styles