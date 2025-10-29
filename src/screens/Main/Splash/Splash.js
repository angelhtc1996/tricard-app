import React, {useEffect} from 'react';
import styles from './styles';

import {useReduxDispatch} from 'store';
import {View, StatusBar, Image} from 'react-native';

import {clearToken} from 'store/modules/auth';
import {clearAppIsLoading} from 'store/modules/app';
import {customerMigration} from 'store/modules/customer';

import {getDeviceIsRoot} from 'utils/utils/getDeviceIsRoot';

import Logo from 'assets/images/tricot-visa-512.webp';

import CONFIG from 'utils/config';
import {wait} from 'utils/utils/wait';

const SplashScreen = () => {
  const dispatch = useReduxDispatch();

  useEffect(() => {
    const hideSplash = async () => {
      dispatch(clearToken());
      dispatch(customerMigration());
      await getDeviceStatus();

      wait(CONFIG.SPLASHDURATION).then(() => {
        onEnd();
      });
    };
    hideSplash();
  }, []);

  const getDeviceStatus = async () => {
    try {
      return await getDeviceIsRoot();
    } catch (e) {
      console.error(e);
    }
  };

  const onEnd = () => {
    dispatch(clearAppIsLoading());
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <Image testID="logo" source={Logo} style={styles.logo} />
    </View>
  );
};

export default SplashScreen;
