import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK, RED_2 } from 'utils/colors'

const styles = StyleSheet.create({
  container: {
    backgroundColor: RED_2,
    paddingHorizontal: normalize(15),
    paddingVertical: normalize(20),
    marginHorizontal: normalize(15)
  },  
  img:{
    width: normalize(30),
    height: normalize(30),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: normalize(10)
  },
  text:{
    fontFamily: 'Gotham-Book',
    fontSize: normalize(18),
    color: BLACK,
    textAlign: 'center'
  }
})

export default styles