import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

const styles = StyleSheet.create({
  btn:{
    padding: normalize(5)
  },
  check:{
    width: normalize(30),
    height: normalize(30),
    resizeMode: 'contain'
  },
  checkRound:{
    width: normalize(16),
    height: normalize(16),
    resizeMode: 'contain'
  }
})

export default styles