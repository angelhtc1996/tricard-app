import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { RED, BLACK, OPACITY_9  } from 'utils/colors'

const listPointSize = 8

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
    marginHorizontal: normalize(10)
  },
  closeContainer:{
    padding: normalize(5)
  },
  closeIcon:{
    width: normalize(20),
    height: normalize(20),
    alignSelf: 'flex-end',
    resizeMode: 'contain',
    marginTop: normalize(5),                
  },
  title:{
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center'
  },
  infoContainer:{    
    marginTop: normalize(15)
  },  
  textms:{
    marginLeft: normalize(10)
  },
  summary:{
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  headingAmount:{
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Book',
    lineHeight: normalize(22)    
  },
  ul:{
    marginTop: normalize(30)
  },
  listRow:{
    flexDirection: 'row',
    alignItems: 'center',    
    marginBottom: normalize(8)
  },
  listPoint:{
    width: normalize(listPointSize),
    height: normalize(listPointSize),
    backgroundColor: BLACK,
    borderRadius: normalize((listPointSize / 2)),        
  },
  phoneContainer:{    
    marginTop: normalize(10),
    marginBottom: normalize(30)
  },
  phoneAction:{
    padding: normalize(5)
  }   
})

export default styles