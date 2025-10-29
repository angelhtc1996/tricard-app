import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE } from 'utils/colors'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,  
    paddingTop: normalize(40) 
  },  
  content: {    
    marginHorizontal: normalize(15)
  },
  optionsContainer:{
    marginTop: normalize(20)
  }

})

export default styles