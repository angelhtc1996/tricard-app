import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE } from 'utils/colors'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,      
  },   
  searchBar:{
    marginTop: normalize(10),
    marginBottom: normalize(10),
    marginHorizontal: normalize(10), 
  },  
  periodContainer:{    
    marginBottom: normalize(15),
    marginHorizontal: normalize(10), 
  }
  
})

export default styles