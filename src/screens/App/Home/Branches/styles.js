import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, WHITE_2, WHITE, GRAY_4, OPACITY_4} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE_2,
  },
  headerRight: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(17),
    color: BLACK,
    marginVertical: normalize(15),
  },
  label: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(11),
    color: BLACK,
    marginBottom: normalize(5),
  },
  selectorContainer: {
    marginBottom: normalize(10),
    marginHorizontal: normalize(10),
  },
  mapContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  mapContainerInfo: {
    position: 'absolute',
    bottom: normalize(150),
    flex: 1,
    flexDirection: 'row',
    marginHorizontal: normalize(12),
    backgroundColor: WHITE,
    borderColor: GRAY_4,
    padding: normalize(20),
    borderWidth: 1,
    borderRadius: normalize(8),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1.41,
    elevation: 2,
    borderBottomWidth: normalize(0.8),
  },
  infoText: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(14),
    color: BLACK,
  },
  alignRight: {
    textAlign: 'right',
  },
});

export default styles;
