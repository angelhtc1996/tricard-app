import { StyleSheet, Platform } from 'react-native'

import normalize from 'react-native-normalize'

import { OPACITY_5 } from 'utils/colors'

const styles = StyleSheet.create({
  divider:{
    width: '100%',
    height: Platform.OS === 'ios' ? normalize(1) : normalize(2.9),
    backgroundColor: OPACITY_5
  },
})

export default styles