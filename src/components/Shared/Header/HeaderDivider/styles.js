import { StyleSheet, Platform } from 'react-native'

import normalize from 'react-native-normalize'

import { GRAY_4 } from 'utils/colors'

const styles = StyleSheet.create({
  headerDivider:{
    width: '100%',
    height: Platform.OS === 'ios' ? normalize(1) : normalize(2.9),
    backgroundColor: GRAY_4,
    marginTop: Platform.OS === 'ios' ? normalize(5) : normalize(12)
  },
})

export default styles