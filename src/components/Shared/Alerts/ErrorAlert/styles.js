import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { RED, RED_1 } from 'utils/colors'

const styles = StyleSheet.create({
  hidden:{
    backgroundColor: 'transparent',    
  },
  show:{
    backgroundColor: RED_1
  },
  container:{    
    borderRadius: normalize(2),    
  },
  text:{
    fontSize: normalize(12),
    fontFamily: 'Gotham-Book',
    color: RED,
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(10)
  }
})

export default styles