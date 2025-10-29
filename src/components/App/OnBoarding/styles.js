import {StyleSheet, Dimensions} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE} from 'utils/colors';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: WHITE,
  },
  slide: {
    width,
    justifyContent: 'center',
  },
  controlsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: WHITE,
  },
  actionBtn: {
    flex: 1,
    marginHorizontal: normalize(20),
    marginBottom: normalize(70),
    justifyContent: 'flex-end',
  },
  pagination: {
    marginBottom: normalize(0),
  },
  itemPagination: {
    width: normalize(10),
    height: normalize(10),
  },
  slideContainer: {
    marginTop: normalize(0),
  },
  slideImage: {
    width: '85%',
    resizeMode: 'contain',
    alignContent: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});

export default styles;
