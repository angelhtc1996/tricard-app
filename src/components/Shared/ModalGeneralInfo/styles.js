import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {OPACITY_9, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  container: {},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: OPACITY_9,
    justifyContent: 'center',
  },
  closeContainer: {
    padding: normalize(5),
  },
  modalBody: {
    borderRadius: normalize(8),
    height: 'auto',
    backgroundColor: 'white',
    width: '90%',
    alignSelf: 'center',
  },
  content: {
    marginHorizontal: normalize(12),
    paddingBottom: normalize(15),
  },
  closeIcon: {
    width: normalize(25),
    height: normalize(25),
    resizeMode: 'contain',
    marginTop: normalize(5),
  },
  scrollContent: {
    flex: 1,
  },
  title: {
    fontSize: normalize(15),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginTop: normalize(20),
    marginBottom: normalize(8),
    textAlign: 'center',
  },
});

export default styles;
