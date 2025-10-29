import {StyleSheet, Platform} from 'react-native';
import normalize from 'react-native-normalize';
import {GRAY, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  itemContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: normalize(15),
    borderBottomColor: GRAY,
    borderBottomWidth: Platform.OS === 'ios' ? normalize(0.6) : normalize(3),
  },
  borderTop: {
    borderTopColor: GRAY,
    borderTopWidth: Platform.OS === 'ios' ? normalize(0.6) : normalize(3),
  },
  date: {
    flex: 1.3,
    borderEndColor: GRAY,
    borderEndWidth: Platform.OS === 'ios' ? normalize(0.5) : normalize(3),
    paddingVertical: normalize(8),
    color: BLACK,
  },
  day: {
    fontSize: normalize(15),
    textAlign: 'center',
    fontFamily: 'Gotham-Bold',
    color: BLACK,
  },
  month: {
    fontSize: normalize(15),
    textAlign: 'center',
    fontFamily: 'Gotham-Book',
    color: BLACK,
  },
  description: {
    flex: 4,
    fontFamily: 'Gotham-Book',
    fontSize: normalize(15),
    textAlignVertical: 'center',
    alignSelf: 'center',
    marginStart: normalize(15),
    color: BLACK,
  },
  amount: {
    flex: 2.1,
    fontFamily: 'Gotham-Bold',
    fontSize: normalize(15),
    textAlignVertical: 'center',
    alignSelf: 'center',
    textAlign: 'right',
    color: BLACK,
  },
});

export default styles;
