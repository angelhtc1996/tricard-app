import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, RED, GRAY_0, WHITE_BACKGROUND} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE_BACKGROUND,
    paddingTop: normalize(50),
  },
  noOptionContainer: {
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: normalize(10),
  },
  labelContainer: {
    justifyContent: 'flex-start',
    marginTop: normalize(20),
  },
  stepperContainer: {
    marginTop: normalize(15),
    marginHorizontal: normalize(15),
  },
  content: {
    marginHorizontal: normalize(15),
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: normalize(14),
    marginHorizontal: normalize(16),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(20),
    textAlign: 'center',
  },
  textmb: {
    marginBottom: normalize(8),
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
  heading: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginVertical: normalize(10),
  },
  cardContainer: {
    marginTop: normalize(20),
  },
  button: {
    marginBottom: normalize(10),
    marginHorizontal: normalize(15),
  },
});

export default styles;
