import { StyleSheet, Platform } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK, GRAY_2, GRAY_0, GRAY_11, RED, WHITE, OPACITY_4  } from 'utils/colors'

const styles = StyleSheet.create({
  container:{
    
  },
  closeIcon:{
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
    marginTop: normalize(50),
    marginStart: normalize(20),
    marginBottom: normalize(20)
  },  
  scrollContent:{
    flex: 1,
  },
  tabContainer:{
    flexDirection: 'row',
    marginHorizontal: normalize(20),    
    marginVertical: normalize(15)
  },
  tab: {
    flex: 1,
    padding: normalize(5),
    alignItems: 'center',
    borderBottomWidth: Platform.OS === 'ios' ? normalize(3) : normalize(2.7)
  },
  tabInactive:{
    borderBottomColor: GRAY_0
  },
  tabActive:{
    borderBottomColor: RED 
  },
  tabTextActive:{
    color: RED,
  },
  tabTextInactive:{
    color: GRAY_0
  },
  tabText:{
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(6) 
  },
  tabContent: {
    marginHorizontal: normalize(20),
    marginBottom: normalize(40)
  },
  title:{
    fontSize: normalize(25),
    color: GRAY_11,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(15),
    textAlign: 'center' 
  },
  subheading:{
    fontSize: normalize(16),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(10) 
  },
  summary:{
    fontSize: normalize(14),
    color: GRAY_2,
    fontFamily: 'Gotham-Book', 
    marginBottom: normalize(10) 
  },
  sectionContainer: {
    marginTop: normalize(10),
    padding: normalize(10),
    backgroundColor: WHITE,
    marginBottom: normalize(15),
    borderRadius: normalize(5),    
    borderColor: OPACITY_4,
    borderWidth: Platform.OS === 'ios' ? normalize(1) : normalize(2),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1.41,
    elevation: 2,
  },
  selectorContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomColor: GRAY_0,
    borderBottomWidth: Platform.OS === 'ios' ? normalize(1): normalize(3),
    marginBottom: normalize(10)
  },  
  iconDrop:{
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain'
  },
  button:{
    marginHorizontal: normalize(15),
    flexDirection: 'row',
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? normalize(20) : normalize(25),
    left: 0,
  }
})

export default styles