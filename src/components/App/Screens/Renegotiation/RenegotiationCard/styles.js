import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {
  RED,
  BLACK,
  WHITE,
  GRAY_10,
  OPACITY_4,
  GRAY_0,
  GRAY_4,
} from 'utils/colors';

const styles = StyleSheet.create({
  card: {
    marginHorizontal: normalize(15),
    paddingHorizontal: normalize(15),
    backgroundColor: WHITE,
    marginBottom: normalize(15),
    borderRadius: normalize(8),
    borderColor: GRAY_4,
    borderWidth: Platform.OS === 'ios' ? normalize(1) : normalize(3),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1.41,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomColor: GRAY_10,
    borderBottomWidth: Platform.OS === 'ios' ? normalize(0.5) : normalize(3),
    paddingTop: normalize(5),
    alignItems: 'center',
  },
  detailOptions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btnDetail: {
    margin: normalize(6),
    marginLeft: normalize(14),
  },
  icon: {
    width: normalize(18),
    height: normalize(18),
    resizeMode: 'contain',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: normalize(20),
  },
  btnContainer: {
    marginBottom: normalize(15),
  },
  label: {
    fontSize: normalize(14),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
  },
  textmb: {
    marginBottom: normalize(8),
  },
  textCenter: {
    textAlign: 'center',
  },
  textRight: {
    textAlign: 'right',
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  headingAmount: {
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Medium',
  },
});

export default styles;
