import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK, GRAY_0, OPACITY_5, OPACITY_9  } from 'utils/colors'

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
  header:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(10),
    marginBottom: normalize(10),
    paddingBottom: normalize(5),
    borderBottomColor: OPACITY_5,
    borderBottomWidth: normalize(1)
  },
  title:{
    fontSize: normalize(18),
    fontFamily: 'Gotham-Book',
    color: BLACK,
  },
  tableContainer:{    
    marginTop: normalize(10),
    marginBottom: normalize(25)
  },  
  tableRow:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(15),
    alignItems: 'center'
  },
  amount:{
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: BLACK,
  },
  subheader:{
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: GRAY_0,
  },
  subh2:{
    fontSize: normalize(10),
    fontFamily: 'Gotham-Book',
    color: GRAY_0,
  }
})

export default styles