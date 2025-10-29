import {StyleSheet, Dimensions, Platform} from 'react-native';
import normalize from 'react-native-normalize';
import {BLACK, WHITE, GRAY_4} from 'utils/colors';

const {width, height} = Dimensions.get('window');

const bannerHeight = 100;
const containerHeight = bannerHeight + 22;
const bannerBorder = 8;

const styles = StyleSheet.create({
  container: {
    height: normalize(containerHeight),
  },
  slide: {
    height: height * 0.31,
    width: width - normalize(20),
    marginHorizontal: normalize(10),
  },
  wrapper: {},
  card: {
    flexDirection: 'row',
    height: normalize(bannerHeight),
    backgroundColor: WHITE,
    borderRadius: normalize(bannerBorder),
    borderColor: GRAY_4,
    borderWidth: 1,
    shadowColor: BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  bannerInfo: {
    padding: normalize(10),
    flex: 1,
  },
  bannerTitle: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(5),
    letterSpacing: Platform.OS === 'ios' ? normalize(0.11) : null,
  },
  bannerSummary: {
    fontSize: normalize(12),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  bannerImage: {
    flex: 1.2,
    width: '100%',
    height: normalize(bannerHeight),
    resizeMode: 'cover',
    borderBottomRightRadius: normalize(bannerBorder),
    borderTopRightRadius: normalize(bannerBorder),
  },
  pagination: {},
  itemPagination: {
    width: normalize(8),
    height: normalize(8),
    marginTop: normalize(12),
  },
});

export default styles;
