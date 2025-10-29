import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

import { BLACK } from 'utils/colors'

const styles = StyleSheet.create({  
  menuItem:{
    flexDirection: 'row',
    alignItems: 'center',    
    paddingBottom: normalize(10),
  },
  menuPadding0:{
    paddingTop: normalize(10),
  },
  menuPadding1:{
    paddingTop: normalize(27),
  },
  menuIcon:{
    width: normalize(26),
    height: normalize(26),
    resizeMode: 'contain'
  },
  menuName:{
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginStart: normalize(21)
  },  
})

export default styles