import { StyleSheet, Platform } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK } from 'utils/colors'

const styles = StyleSheet.create({
  title:{
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    letterSpacing: Platform.OS === 'ios' ? normalize(0.11) : normalize(2)
  }
})

export default styles