import { StyleSheet } from 'react-native'

import normalize from 'react-native-normalize'

const cardHeight = normalize(120) 

const cardBorderRadius = 8

import { OPACITY_4, RED, BLACK, WHITE  } from 'utils/colors'

const styles = StyleSheet.create({  
  card:{
    flexDirection: 'row',
    height: cardHeight,
    marginHorizontal: normalize(15),
    backgroundColor: WHITE,
    marginBottom: normalize(15),
    borderRadius: normalize(cardBorderRadius),    
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1.41,
    elevation: 2,
  },
  infoContainer:{
    flex: 1,    
    marginHorizontal: normalize(10)    
  },
  cardTitle:{
    fontSize: normalize(16),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginTop: normalize(10),
    marginBottom: normalize(10)
  },
  cardDescription:{
    fontSize: normalize(12),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  cardImage:{
    backgroundColor: 'red',
    flex: 1,
    height: cardHeight,
    resizeMode: 'cover',
    borderTopRightRadius: normalize(cardBorderRadius),
    borderBottomRightRadius: normalize(cardBorderRadius)
  },
  imageBackgroud:{
    borderTopRightRadius: normalize(cardBorderRadius),
    borderBottomRightRadius: normalize(cardBorderRadius)
  },
  btnAction:{
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: RED,
    paddingVertical: normalize(6),
    borderBottomRightRadius: normalize(cardBorderRadius)
  },
  textAction: {
    fontSize: normalize(12),
    color: WHITE,
    fontFamily: 'Gotham-Book',
    textAlign: 'center'
  }
})

export default styles