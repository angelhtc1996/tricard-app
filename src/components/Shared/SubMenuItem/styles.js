import {Platform, StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, GRAY_4, WHITE, OPACITY_4} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(15),
    marginHorizontal: normalize(15),
    paddingTop: normalize(15),
    paddingHorizontal: normalize(8),
  },
  mainContainer: {
    marginHorizontal: normalize(15),
    marginBottom: normalize(15),
    backgroundColor: WHITE,
    borderColor: GRAY_4,
    borderWidth: Platform.OS === 'ios' ? normalize(1) : normalize(3),
    borderRadius: normalize(8),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1.41,
    elevation: 5,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconImage: {
    width: normalize(25),
    height: normalize(25),
    resizeMode: 'contain',
  },
  text: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(17),
    color: BLACK,
    marginStart: normalize(10),
  },
  icon: {
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
  },
  description: {
    fontFamily: 'Gotham-Book',
    color: BLACK,
    fontSize: normalize(14),
    textAlign: 'justify',
  },
  descriptionContainer: {
    paddingTop: normalize(10),
    marginHorizontal: normalize(20),
    marginBottom: normalize(15),
    borderColor: GRAY_4,
    borderTopWidth: Platform.OS === 'ios' ? normalize(1) : normalize(3),
  },
});

export default styles;
