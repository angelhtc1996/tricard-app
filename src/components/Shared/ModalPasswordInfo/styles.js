import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK, GRAY_0, OPACITY_9  } from 'utils/colors'

const styles = StyleSheet.create({
  container:{
    
  },
  modalContainer: {
    flex: 1,
    backgroundColor: OPACITY_9,
    justifyContent: 'center',    
  },
  modalBody: {        
    borderRadius: normalize(8),
    height: 'auto',
    backgroundColor: 'white',
    width: '90%', 
    alignSelf: 'center',    
  },
  content:{
    marginHorizontal: normalize(12),
    paddingBottom: normalize(15)
  },
  header:{
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  closeContainer:{
    padding: normalize(5)
  },
  closeIcon:{
    width: normalize(25),
    height: normalize(25),    
    resizeMode: 'contain',
    marginTop: normalize(5),                
  },
  title:{
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium', 
    marginTop: normalize(20),
    marginBottom: normalize(8)    
  },
  mb:{
    marginBottom: normalize(10)
  },
  summary:{
    fontSize: normalize(14),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(10),    
  },
  list:{
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book'    
  }
})

export default styles