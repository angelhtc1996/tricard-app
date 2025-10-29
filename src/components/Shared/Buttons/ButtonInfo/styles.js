import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { RED } from 'utils/colors'

const styles = StyleSheet.create({
  container:{
    flexDirection: 'row',
    alignItems: 'center'
  },
  ml:{
    marginLeft: normalize(5)
  },
  infoIcon:{
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain'
  },
  textInfo:{
    fontSize: normalize(10),
    color: RED,
    fontFamily: 'Gotham-Book'
  },
})

export default styles

