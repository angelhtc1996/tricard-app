import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  banners: {
    marginTop: normalize(11),
  },
  cardInfoContainer: {
    flex: 1,
    marginHorizontal: normalize(15),
    marginTop: normalize(10),
    marginBottom: normalize(20),
  },
  menuContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
});

export default styles;
