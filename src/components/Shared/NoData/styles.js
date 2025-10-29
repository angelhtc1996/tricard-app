import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK } from 'utils/colors'

const styles = StyleSheet.create({
  container:{    
    marginTop: normalize(100), 
    marginHorizontal: normalize(20)   
  },  
  text:{
    fontFamily: 'Gotham-Book',
    fontSize: normalize(25),
    color: BLACK,
    textAlign: 'center',        
  }
})

export default styles