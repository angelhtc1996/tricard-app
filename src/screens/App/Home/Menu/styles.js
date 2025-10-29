import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, WHITE, GRAY_1, GRAY_2, OPACITY_5} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  scrollContent: {
    flex: 1,
  },
  content: {
    marginHorizontal: normalize(20),
    marginBottom: normalize(80),
  },
  header: {
    marginTop: normalize(50),
    borderBottomColor: OPACITY_5,
    borderBottomWidth: Platform.OS === 'ios' ? normalize(2) : normalize(3.5),
  },
  headerContent: {
    marginHorizontal: normalize(20),
    marginBottom: Platform.OS === 'ios' ? normalize(18) : normalize(22),
  },
  iconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  logo: {
    width: normalize(164),
    height: normalize(28),
    resizeMode: 'contain',
  },
  closeContainer: {
    padding: normalize(3),
  },
  closeIcon: {
    width: normalize(25),
    height: normalize(25),
    resizeMode: 'contain',
    padding: normalize(2),
  },
  userContainer: {
    marginTop: normalize(35),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userIcon: {
    width: normalize(26),
    height: normalize(26),
    resizeMode: 'contain',
    marginEnd: normalize(20),
  },
  editBtn: {
    padding: normalize(2),
  },
  editIcon: {
    width: normalize(24),
    height: normalize(24),
    resizeMode: 'contain',
    padding: normalize(8),
  },
  username: {
    flex: 1,
    fontSize: normalize(12),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
  },
  button: {
    marginHorizontal: normalize(15),
    flexDirection: 'row',
    position: 'absolute',
    bottom: normalize(24),
    left: 0,
  },
  logoutContainer: {
    flex: 1,
    height: normalize(50),
    flexDirection: 'row',
    backgroundColor: GRAY_1,
    paddingVertical: normalize(12),
    borderRadius: normalize(24),
    justifyContent: 'space-between',
    paddingHorizontal: normalize(20),
    marginTop: normalize(50),
    alignItems: 'center',
  },
  logoutIcon: {
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
  },
  textLogout: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(15),
    color: GRAY_2,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.01) : normalize(2),
  },
  cmfText: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(13),
    marginTop: normalize(15),
    textAlign: 'justify',
    color: GRAY_2,
  },
  cmfLink: {
    color: 'blue',
  },
});

export default styles;
