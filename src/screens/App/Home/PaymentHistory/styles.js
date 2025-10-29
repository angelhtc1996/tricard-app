import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { WHITE } from 'utils/colors'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,  
    paddingTop: normalize(50)  
  },   
  headerRight:{
    flexDirection: 'row',
    justifyContent: 'space-between'    
  },  
  searchBar:{
    marginBottom: normalize(15),
    marginHorizontal: normalize(10), 
  },
  itemsContainer:{
    flex: 1,  
    marginTop: normalize(20),
  }, 
})

export default styles