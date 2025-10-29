import { StyleSheet, Platform,  } from 'react-native'

import normalize from 'react-native-normalize'

import { RED, OPACITY_8, WHITE, GRAY_9 } from 'utils/colors'

const stepperSize = 30

const styles = StyleSheet.create({  
  itemContainer:{    
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center', 
  },
  stepperContainer:{
    width: normalize(stepperSize),
    height: normalize(stepperSize),
    borderRadius: normalize(stepperSize) / 2,    
    justifyContent: 'center'
  },
  active:{
    backgroundColor: RED
  },
  disabled:{
    backgroundColor: OPACITY_8
  },
  text:{
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(18),
    color: WHITE,
    textAlign: 'center'
  },
  divider:{        
    flex: 1,
    height: Platform.OS === 'ios' ? normalize(2): normalize(3),
    backgroundColor: GRAY_9,
    marginHorizontal: normalize(10)
  }
})

export default styles