import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { OPACITY_0 } from 'utils/colors'

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: OPACITY_0,
    justifyContent: 'center',
    paddingRight: normalize(26),
    paddingLeft: normalize(26),
  },
  animation:{
    width: normalize(80),
    height: normalize(80),
    alignSelf: 'center'
  },
})

export default styles