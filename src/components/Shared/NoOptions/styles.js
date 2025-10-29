import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK, RED_2 } from 'utils/colors'

const styles = StyleSheet.create({
  container:{          
    backgroundColor: RED_2,
    marginHorizontal: normalize(15),
    paddingVertical:  normalize(15)
  },  
  image:{
    width: normalize(40),
    height: normalize(40),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: normalize(15)
  },
  text:{
    fontFamily: 'Gotham-Book',
    fontSize: normalize(16),
    color: BLACK,
    textAlign: 'center',
    marginHorizontal: normalize(20)    
  }
})

export default styles