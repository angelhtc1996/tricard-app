import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE_2 } from 'utils/colors'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE_2,      
  },
  content:{
    marginTop: normalize(20)
  }
  
})

export default styles