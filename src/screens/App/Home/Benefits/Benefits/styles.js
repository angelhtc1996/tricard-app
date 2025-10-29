import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE_1 } from 'utils/colors'

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: WHITE_1
  },
  headerRight:{
    flexDirection: 'row',
    justifyContent: 'space-between'    
  },  
  selectorContainer:{
    marginHorizontal: normalize(15),
    marginVertical: normalize(10)
  }  
  
})

export default styles